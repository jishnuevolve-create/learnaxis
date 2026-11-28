import Lenis from 'lenis';

let lenis = null;
const HEADER_OFFSET = -88;

/**
 * Starts inertia-based smooth scrolling (Lenis) and routes every in-page
 * "#anchor" link through it. Skipped for visitors who prefer reduced motion.
 */
export function initSmoothScroll() {
  // Always open at the top (or at a linked #section) instead of a restored mid-page position.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && !lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  const onClick = (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target);
    history.replaceState(null, '', `#${id}`);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

/** Scrolls the page to an absolute Y position. */
export function scrollToY(y, { immediate = false } = {}) {
  if (lenis) lenis.scrollTo(y, { duration: 1.3, immediate });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}

/** Scrolls to an element (or id), accounting for the floating header. */
export function scrollToTarget(target, { offset = HEADER_OFFSET, center = false } = {}) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;
  const extra = center ? -(window.innerHeight - el.offsetHeight) / 2 - HEADER_OFFSET : 0;
  if (lenis) {
    lenis.scrollTo(el, { offset: offset + extra, duration: 1.3 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset + extra;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
