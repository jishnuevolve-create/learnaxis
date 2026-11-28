import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, ArrowUp, ArrowRight } from 'lucide-react';
import Logo, { AxisX } from './ui/Logo';
import Reveal from './ui/Reveal';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { siteConfig, isPlaceholder } from '../config/siteConfig';
import { navLinks } from '../data/content';
import { courses } from '../data/courses';
import { buildWhatsAppUrl, courseEnquiryMessage } from '../utils/whatsapp';
import useMagnetic from '../hooks/useMagnetic';

const socialIcons = { facebook: Facebook, instagram: Instagram, youtube: Youtube, linkedin: Linkedin };

function FooterHeading({ children }) {
  return <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] !text-white/45">{children}</h3>;
}

export default function Footer() {
  const { contact, whatsapp, social } = siteConfig;
  const socials = Object.entries(social).filter(([, url]) => url);
  const linkClass = 'text-[15px] text-white/75 transition-colors hover:text-accent-400';
  const ctaRef = useMagnetic(0.2);

  const contactItems = [
    { icon: Phone, value: contact.phoneDisplay, href: isPlaceholder(contact.phoneDial) ? null : `tel:+${contact.phoneDial.replace(/\D/g, '')}`, label: 'Phone' },
    { icon: WhatsAppIcon, value: whatsapp.displayNumber, href: buildWhatsAppUrl(), label: 'WhatsApp' },
    { icon: Mail, value: contact.email, href: isPlaceholder(contact.email) ? null : `mailto:${contact.email}`, label: 'Email' },
    { icon: MapPin, value: contact.address, href: contact.mapUrl || null, label: 'Address' },
  ];

  return (
    <footer className="p-2.5 pt-0 sm:p-4 sm:pt-0">
      <div className="relative overflow-hidden rounded-[28px] bg-brand-950 text-white sm:rounded-[40px]">
        {/* Final call to action */}
        <div className="container-x border-b border-white/10 py-20 sm:py-24 lg:py-28">
          <Reveal variant="up" className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <h2 className="section-title !text-white lg:!text-[4.4rem]">
              Ready to take the first step towards your <span className="accent-serif text-accent-400">healthcare career?</span>
            </h2>
            <div>
              <p className="text-[17px] leading-relaxed text-white/65">
                Explore our healthcare training programs and connect with Learn Axis Institute to find the right
                learning path for your future.
              </p>
              <div className="mt-8 flex flex-col gap-3 whitespace-nowrap sm:flex-row lg:flex-col">
                <a
                  ref={ctaRef}
                  href="#contact"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent-600 pl-7 pr-2 font-display font-semibold text-white"
                >
                  Enquire Now
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 font-display font-semibold transition-colors hover:bg-white/10"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Links */}
        <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs leading-relaxed text-white/60">{siteConfig.description}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map(([key, url]) => {
                  const Icon = socialIcons[key];
                  return (
                    <li key={key}>
                      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={key} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent-400 hover:text-accent-400">
                        {Icon && <Icon className="h-[18px] w-[18px]" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <nav aria-label="Quick links">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className={linkClass}>
                    {link.id === 'why-learn-axis' ? 'Why Choose Us' : link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our courses">
            <FooterHeading>Our Courses</FooterHeading>
            <ul className="mt-5 space-y-3">
              {courses.map((course) => (
                <li key={course.id}>
                  <a href={buildWhatsAppUrl(courseEnquiryMessage(course.title))} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {course.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <FooterHeading>Contact</FooterHeading>
            <address className="mt-5 space-y-4 not-italic">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-400" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="sr-only">{label}: </span>
                    {href ? (
                      <a href={href} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="break-words text-[15px] text-white/75 hover:text-white">
                        {value}
                      </a>
                    ) : (
                      <span className="break-words text-[15px] text-white/75">{value}</span>
                    )}
                  </span>
                </div>
              ))}
            </address>
          </div>
        </div>

        {/* Giant wordmark */}
        <div aria-hidden="true" className="container-x select-none overflow-hidden">
          <p className="flex items-baseline justify-center font-display text-[20.5vw] font-medium leading-[0.78] tracking-[-0.06em] text-white/[0.07] lg:text-[17rem]">
            Learna
            <AxisX className="mx-[0.01em] h-[0.55em] w-[0.55em] text-accent-500/70" />
            is
          </p>
        </div>

        <div className="border-t border-white/10">
          <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center text-sm text-white/50 sm:flex-row sm:text-left">
            <p>© {siteConfig.copyrightYear} {siteConfig.name}. All Rights Reserved.</p>
            <a href="#home" className="inline-flex min-h-[44px] items-center gap-1.5 px-2 transition-colors hover:text-white">
              Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
