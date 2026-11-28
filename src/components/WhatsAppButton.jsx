import { useEffect, useState } from 'react';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/** Floating WhatsApp button, kept clear of mobile browser bars via safe-area insets. */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Learn Axis Institute on WhatsApp"
      style={{
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 20px)',
        right: 'calc(env(safe-area-inset-right, 0px) + 20px)',
      }}
      className={`fixed z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-[opacity,transform,background-color] duration-300 hover:bg-whatsapp-dark ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
