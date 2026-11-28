import { useEffect, useState } from 'react';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Floating WhatsApp button. Appears after the hero, and steps aside over the
 * enquiry form and footer (which have their own WhatsApp buttons) so it never
 * covers form fields or links on small screens.
 */
export default function WhatsAppButton() {
  const [pastHero, setPastHero] = useState(false);
  const [overlapping, setOverlapping] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = [document.getElementById('contact'), document.querySelector('footer')].filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return undefined;
    const inView = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
        setOverlapping(inView.size > 0);
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !overlapping;

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Learn Axis Institute on WhatsApp"
      tabIndex={visible ? 0 : -1}
      style={{
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 18px)',
        right: 'calc(env(safe-area-inset-right, 0px) + 18px)',
      }}
      className={`fixed z-40 grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-[opacity,transform,background-color] duration-300 hover:bg-whatsapp-dark sm:h-14 sm:w-14 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
