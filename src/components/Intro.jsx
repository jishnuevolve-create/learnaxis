import { useEffect, useState } from 'react';
import { AxisX } from './ui/Logo';

const KEY = 'la-intro-seen';

/** Returns true when the brand intro should play (first visit in this tab). */
export function shouldPlayIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** Short branded curtain: the orange "x" appears, then the panel lifts away. */
export default function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable */
    }
    const t = window.setTimeout(() => setDone(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  if (done) return null;
  return (
    <div aria-hidden="true" className="intro fixed inset-0 z-[100] grid place-items-center bg-brand-700">
      <div className="intro-mark flex items-center gap-4">
        <AxisX className="h-14 w-14 text-accent-500" />
        <span className="font-display text-3xl font-medium tracking-[-0.03em] text-white">Learn Axis</span>
      </div>
    </div>
  );
}
