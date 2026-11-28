import { useEffect, useRef } from 'react';

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport.
 * Text stays fully readable for screen readers and with reduced motion.
 */
export default function ScrollText({ text, className = '' }) {
  const ref = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const spans = [...el.querySelectorAll('[data-w]')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => (s.style.opacity = 1));
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const n = spans.length;
      spans.forEach((s, i) => {
        const local = Math.min(1, Math.max(0, progress * n * 1.1 - i));
        s.style.opacity = (0.16 + local * 0.84).toFixed(3);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} data-w className="transition-opacity duration-150" style={{ opacity: 0.16 }}>
            {w}{' '}
          </span>
        ))}
      </span>
    </p>
  );
}
