import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import { careers } from '../data/content';

/**
 * Editorial list of career settings. On mouse devices a photo card follows the
 * cursor over the hovered row; on touch screens each row shows its photo inline.
 */
export default function CareerSection() {
  const sectionRef = useRef(null);
  const floatRef = useRef(null);
  const [active, setActive] = useState(-1);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let frame = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const onMove = (e) => {
    const r = sectionRef.current.getBoundingClientRect();
    target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="career-title"
      className="section-y relative overflow-hidden"
      onPointerMove={onMove}
      onPointerLeave={() => setActive(-1)}
    >
      {/* cursor-follow image (desktop) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[300px] w-[240px] overflow-hidden rounded-[22px] shadow-lift lg:block"
        style={{ opacity: active >= 0 ? 1 : 0, transition: 'opacity .35s ease' }}
      >
        {careers.map((c, i) => (
          <img
            key={c.title}
            src={c.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500"
            style={{ opacity: active === i ? 1 : 0, transform: active === i ? 'scale(1)' : 'scale(1.12)' }}
          />
        ))}
      </div>

      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal variant="up">
            <p className="kicker">Career Pathways</p>
            <h2 id="career-title" className="section-title mt-5">
              Your healthcare career starts with the right <span className="accent-serif text-accent-600">skills.</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="max-w-md text-[17px] leading-relaxed text-ink-soft lg:ml-auto">
              Develop the knowledge and practical skills to explore opportunities across different healthcare
              environments.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-ink/15 lg:mt-20">
          {careers.map((c, i) => (
            <Reveal
              as="li"
              variant="up"
              delay={i * 80}
              key={c.title}
              onPointerEnter={() => setActive(i)}
              className="group relative border-b border-ink/15"
            >
              <a
                href="#courses"
                className="flex items-center gap-5 py-6 sm:gap-8 sm:py-8 lg:py-10"
                onFocus={() => setActive(i)}
                onBlur={() => setActive(-1)}
              >
                <span className="hidden w-8 font-display text-sm font-medium text-accent-600 sm:inline">{String(i + 1).padStart(2, '0')}</span>
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-2xl object-cover sm:h-20 sm:w-20 lg:hidden"
                />
                <span className="flex-1">
                  <span className="block font-display text-[1.6rem] font-medium leading-tight tracking-[-0.035em] transition-[transform,color] duration-500 group-hover:translate-x-3 group-hover:text-brand-700 sm:text-[2.4rem] lg:text-[3.4rem]">
                    {c.title}
                  </span>
                  <span className="mt-1 block text-[15px] text-ink-soft lg:hidden">{c.text}</span>
                </span>
                <span className="hidden max-w-[16rem] text-right text-[15px] text-ink-soft lg:block">{c.text}</span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-accent-600 group-hover:bg-accent-600 group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-[13px] text-ink-soft">
          Career outcomes depend on individual effort, eligibility and employer requirements.
        </p>
      </div>
    </section>
  );
}
