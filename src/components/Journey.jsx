import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import { journey } from '../data/content';

/** Five-step path with a progress line that fills as you scroll. */
export default function Journey() {
  const listRef = useRef(null);
  const fillRef = useRef(null);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = listRef.current;
      if (!list) return;
      const r = list.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
      const items = [...list.querySelectorAll('[data-step]')];
      let idx = -1;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < line) idx = i;
      });
      setReached(idx);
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
  }, []);

  return (
    <section aria-labelledby="journey-title" className="section-y bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal variant="up" className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker">Getting Started</p>
          <h2 id="journey-title" className="section-title mt-5">
            Your path from enquiry to <span className="accent-serif text-accent-600">classroom.</span>
          </h2>
          <p className="section-lead max-w-md">
            Starting your healthcare career is simple. Here is how it works with Learn Axis Institute.
          </p>
          <a
            href="#contact"
            className="group mt-9 inline-flex h-14 items-center gap-3 rounded-full bg-brand-700 pl-7 pr-2 font-display font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Start with an enquiry
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-[-45deg]">
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
          </a>
        </Reveal>

        <ol ref={listRef} className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-line" />
          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute bottom-6 left-[27px] top-6 w-px origin-top scale-y-0 bg-accent-500"
          />
          {journey.map((step, i) => {
            const on = i <= reached;
            return (
              <li key={step.title} data-step className="relative flex gap-7 pb-14 last:pb-0">
                <span
                  className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    on ? 'border-accent-500 bg-accent-600 text-white shadow-[0_0_0_8px_rgba(232,118,58,0.12)]' : 'border-line bg-white text-ink-soft'
                  }`}
                >
                  <step.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className={`pt-2 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-45'}`}>
                  <p className="font-display text-sm font-medium text-accent-600">Step {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1 text-[1.75rem] font-medium leading-tight">{step.title}</h3>
                  <p className="mt-2 max-w-md text-[16px] leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
