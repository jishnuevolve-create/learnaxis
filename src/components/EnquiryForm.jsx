import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send, ChevronDown, RotateCcw } from 'lucide-react';
import Button from './ui/Button';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { courseTitles } from '../data/courses';
import { validateEnquiry } from '../utils/validation';
import { submitEnquiry } from '../utils/submitEnquiry';
import { buildWhatsAppUrl, formEnquiryMessage } from '../utils/whatsapp';

const CONTACT_METHODS = ['WhatsApp', 'Phone Call'];

const initialValues = {
  fullName: '',
  phone: '',
  email: '',
  course: '',
  contactMethod: 'WhatsApp',
  message: '',
  company: '', // honeypot: real visitors never see or fill this
};

function Field({ id, label, required, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-ink">
        <span>
          {label} {required && <span className="text-brand-600" aria-hidden="true">*</span>}
        </span>
        {optional && <span className="text-xs font-normal text-ink-soft">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({ preselectedCourse }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const submittingRef = useRef(false);
  const successRef = useRef(null);

  // A course card's "request details" button pre-fills the course.
  useEffect(() => {
    if (preselectedCourse?.title) {
      setValues((v) => ({ ...v, course: preselectedCourse.title }));
      setErrors((e) => ({ ...e, course: undefined }));
    }
  }, [preselectedCourse]);

  // The success card is shorter than the form: keep it in view.
  useEffect(() => {
    if (status === 'success') {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      successRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  const set = (name) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const fieldProps = (name) => ({
    id: `enq-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `enq-${name}-error` : undefined,
    className: `field ${errors[name] ? 'field-error' : ''}`,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || status === 'success') return; // prevent duplicate submissions

    const found = validateEnquiry(values, courseTitles);
    setErrors(found);
    const invalid = Object.keys(found);
    if (invalid.length) {
      // Error keys follow the on-screen field order, so focus the first one.
      document.getElementById(`enq-${invalid[0]}`)?.focus();
      return;
    }

    // Silently drop bot submissions caught by the honeypot.
    if (values.company) return;

    submittingRef.current = true;
    setStatus('submitting');
    setServerError('');
    try {
      const { company, ...payload } = values;
      await submitEnquiry({
        ...payload,
        fullName: payload.fullName.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        message: payload.message.trim(),
        submittedAt: new Date().toISOString(),
        page: window.location.href,
      });
      setStatus('success');
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    formEnquiryMessage({ ...values, course: values.course || '' })
  );

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className="flex flex-col items-center px-2 py-10 text-center outline-none">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-bold">Thank you, {values.fullName.split(' ')[0]}!</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-ink-soft">
          Your enquiry about <strong className="text-ink">{values.course}</strong> has been received. Our
          team will contact you by {values.contactMethod === 'WhatsApp' ? 'WhatsApp' : 'phone'} on{' '}
          <strong className="text-ink">{values.phone}</strong>.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={whatsappHref} variant="whatsapp" className="w-full sm:w-auto">
            <WhatsAppIcon className="h-5 w-5" /> Also message on WhatsApp
          </Button>
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => {
              setValues(initialValues);
              setErrors({});
              setStatus('idle');
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> New enquiry
          </Button>
        </div>
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby="enq-required-note" className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="enq-fullName" label="Full Name" required error={errors.fullName}>
          <input type="text" autoComplete="name" placeholder="Your full name" maxLength={80} required {...fieldProps('fullName')} />
        </Field>
        <Field id="enq-phone" label="Phone Number" required error={errors.phone}>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. +91 98765 43210" maxLength={20} required {...fieldProps('phone')} />
        </Field>
      </div>

      <Field id="enq-email" label="Email Address" optional error={errors.email}>
        <input type="email" autoComplete="email" placeholder="you@example.com" maxLength={120} {...fieldProps('email')} />
      </Field>

      <Field id="enq-course" label="Interested Course" required error={errors.course}>
        <div className="relative">
          <select required {...fieldProps('course')} className={`${fieldProps('course').className} appearance-none pr-11 ${values.course ? '' : 'text-ink-soft/80'}`}>
            <option value="" disabled>
              Select a course
            </option>
            {courseTitles.map((title) => (
              <option key={title} value={title} className="text-ink">
                {title}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
        </div>
      </Field>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold text-ink">Preferred Contact Method</legend>
        <div className="grid grid-cols-2 gap-3">
          {CONTACT_METHODS.map((method) => {
            const checked = values.contactMethod === method;
            return (
              <label
                key={method}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-[15px] font-medium transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-100 ${
                  checked ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-line bg-white text-ink-soft hover:border-brand-200'
                }`}
              >
                <input
                  type="radio"
                  name="contactMethod"
                  value={method}
                  checked={checked}
                  onChange={set('contactMethod')}
                  className="sr-only"
                />
                <span className={`h-4 w-4 rounded-full border-2 ${checked ? 'border-brand-600 bg-brand-600 shadow-[inset_0_0_0_2px_white]' : 'border-line'}`} aria-hidden="true" />
                {method}
              </label>
            );
          })}
        </div>
      </fieldset>

      <Field id="enq-message" label="Message" optional error={errors.message}>
        <textarea rows={4} placeholder="Tell us anything you would like to know" maxLength={1000} {...fieldProps('message')} className={`${fieldProps('message').className} resize-y`} />
      </Field>

      {/* Honeypot (hidden from people and screen readers) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="enq-company">Company</label>
        <input id="enq-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set('company')} />
      </div>

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your enquiry was not sent.</p>
            <p className="mt-1">{serverError}</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-whatsapp-dark hover:underline">
              <WhatsAppIcon className="h-4 w-4" /> Send these details on WhatsApp instead
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <Button type="submit" size="lg" disabled={submitting} aria-busy={submitting} className="w-full sm:flex-1">
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Submitting…
            </>
          ) : (
            <>
              Submit Enquiry <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <Button href={whatsappHref} variant="whatsapp" size="lg" className="w-full sm:w-auto">
          <WhatsAppIcon className="h-5 w-5" /> Send via WhatsApp
        </Button>
      </div>
      <p id="enq-required-note" className="text-xs text-ink-soft">
        Fields marked <span className="text-brand-600">*</span> are required. We use your details only to
        respond to your enquiry.
      </p>
    </form>
  );
}
