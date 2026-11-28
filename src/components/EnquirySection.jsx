import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import EnquiryForm from './EnquiryForm';
import Reveal from './ui/Reveal';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { AxisX } from './ui/Logo';
import { siteConfig, isPlaceholder } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function ContactRow({ icon: Icon, label, value, href, external }) {
  const inner = (
    <>
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-white/50">{label}</span>
        <span className="mt-1 block break-words text-[16px] text-white">{value}</span>
      </span>
    </>
  );
  const cls = 'flex gap-4 py-5';
  return href ? (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} transition-opacity hover:opacity-80`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function EnquirySection({ preselectedCourse }) {
  const { contact } = siteConfig;
  const telHref = isPlaceholder(contact.phoneDial) ? undefined : `tel:+${contact.phoneDial.replace(/\D/g, '')}`;
  const mailHref = isPlaceholder(contact.email) ? undefined : `mailto:${contact.email}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="p-2.5 sm:p-4">
      <div className="relative overflow-hidden rounded-[28px] bg-brand-800 sm:rounded-[40px]">
        <AxisX className="pointer-events-none absolute -left-32 -top-32 h-[520px] w-[520px] text-white/[0.04]" />
        <div className="container-x relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-28">
          {/* Left: information */}
          <Reveal variant="up" className="text-white">
            <p className="kicker kicker-light">Admissions Enquiry</p>
            <h2 id="contact-title" className="section-title mt-5 !text-white">
              Take the first step towards your <span className="accent-serif text-accent-400">healthcare career.</span>
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/70">
              Interested in one of our programs? Connect with Learn Axis Institute and get more information about
              your preferred course.
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 flex items-center gap-4 rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/15 transition-colors hover:bg-white/[0.13]"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold">Chat with us on WhatsApp</span>
                <span className="block text-sm text-white/60">The quickest way to get course details</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <div className="relative mt-6 divide-y divide-white/10 border-t border-white/10">
              <ContactRow icon={Phone} label="Call us" value={contact.phoneDisplay} href={telHref} />
              <ContactRow icon={Mail} label="Email" value={contact.email} href={mailHref} />
              <ContactRow icon={MapPin} label="Visit us" value={contact.address} href={contact.mapUrl || undefined} external />
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal variant="up" delay={120} className="rounded-[28px] bg-white p-6 shadow-lift sm:p-10">
            <h3 className="text-[1.75rem] font-medium">Request course information</h3>
            <p className="mb-7 mt-2 text-[15px] text-ink-soft">Fill in your details and our team will get in touch.</p>
            <EnquiryForm preselectedCourse={preselectedCourse} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
