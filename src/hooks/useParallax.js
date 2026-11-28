import { useEffect, useRef } from 'react';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Moves an element vertically as the page scrolls.
 *  speed  – positive moves slower than the page (drifts down), negative faster.
 *  fromTop – measure from the top of the page (for hero layers) instead of
 *            from the element's distance to the viewport centre.
 * Writes transforms directly (no React re-renders) inside requestAnimationFrame.
 */
export default function useParallax(speed = 0.1, { fromTop = false, rotate = 0 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      let progress;
      if (fromTop) {
        progress = window.scrollY;
        if (progress > window.innerHeight * 1.5) return; // off-screen, skip work
      } else {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        progress = r.top + r.height / 2 - window.innerHeight / 2;
        progress = -progress;
      }
      const y = progress * speed;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)${rotate ? ` rotate(${(progress * rotate).toFixed(2)}deg)` : ''}`;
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
  }, [speed, fromTop, rotate]);

  return ref;
}
