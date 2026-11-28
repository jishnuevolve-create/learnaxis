import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './ui/Logo';
import Button from './ui/Button';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { navLinks } from '../data/content';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import useActiveSection from '../hooks/useActiveSection';

const sectionIds = navLinks.map((l) => l.id);

/** Floating, rounded "pill" header that tightens up once the page scrolls. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const active = useActiveSection(sectionIds);

  // Tighten after scrolling; hide while scrolling down, reappear on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Stay out of the way while the full-screen course showcase is pinned.
      const pinned = document.getElementById('courses')?.getBoundingClientRect();
      const inShowcase = pinned && pinned.top <= 0 && pinned.bottom >= window.innerHeight;
      if (inShowcase) {
        setHidden(true);
        last = y;
      } else if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 500);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:px-5 sm:pt-5 ${
          hidden && !open ? '-translate-y-[130%]' : 'translate-y-0'
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto rounded-[34px] border transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
            scrolled || open
              ? 'max-w-[1120px] border-line/80 bg-white/85 shadow-[0_18px_40px_-20px_rgba(1,42,47,0.35)] backdrop-blur-xl'
              : 'max-w-[1200px] border-line bg-white shadow-soft'
          }`}
        >
          <nav
            className={`flex items-center justify-between gap-4 pl-5 pr-2.5 transition-[height] duration-500 sm:pl-7 ${
              scrolled ? 'h-[62px]' : 'h-[70px]'
            }`}
            aria-label="Main"
          >
            <Logo />

            <ul className="hidden items-center gap-1 rounded-full bg-paper p-1 lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block rounded-full px-4 py-2 text-[14.5px] font-medium transition-colors duration-300 ${
                        isActive ? 'bg-brand-700 text-white' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-whatsapp-dark transition hover:border-whatsapp"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <Button href="#contact" variant="accent" size="sm" className="hidden !h-11 sm:inline-flex">
                Enquire Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="grid h-11 w-11 place-items-center rounded-full bg-brand-700 text-white lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          <div
            id="mobile-menu"
            className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
              open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="min-h-0">
              <div className="px-5 pb-5 sm:px-7">
                <ul className="divide-y divide-line border-y border-line">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        tabIndex={open ? 0 : -1}
                        className={`flex items-center justify-between py-4 font-display text-lg font-medium ${
                          active === link.id ? 'text-brand-700' : 'text-ink'
                        }`}
                      >
                        {link.label}
                        <ArrowRight className={`h-4 w-4 ${active === link.id ? 'text-accent-500' : 'text-ink/30'}`} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Button href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="w-full">
                    Enquire Now
                  </Button>
                  <Button href={buildWhatsAppUrl()} variant="whatsapp" tabIndex={open ? 0 : -1} className="w-full">
                    <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
