import { useState } from 'react';
import { ArrowRight, ArrowDown, ChevronDown } from 'lucide-react';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { courses } from '../data/courses';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { showCourse } from './CourseShowcase';
import useParallax from '../hooks/useParallax';
import useMagnetic from '../hooks/useMagnetic';

/** Glass card: pick a program and jump straight to it. */
function ProgramFinder({ delay }) {
  const [index, setIndex] = useState(0);
  return (
    <form
      role="search"
      aria-label="Find a program"
      onSubmit={(e) => {
        e.preventDefault();
        showCourse(courses[index].id);
      }}
      className="rise w-full rounded-[26px] border border-white/20 bg-white/10 p-5 text-white backdrop-blur-2xl sm:p-6"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/60">Find your program</p>
      <label htmlFor="hero-course" className="sr-only">
        Choose a course
      </label>
      <div className="relative mt-3">
        <select
          id="hero-course"
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="h-14 w-full cursor-pointer appearance-none rounded-2xl border border-white/20 bg-white/95 pl-4 pr-11 font-display text-[16px] font-medium text-ink focus:outline-none focus:ring-4 focus:ring-accent-500/40"
        >
          {courses.map((c, i) => (
            <option key={c.id} value={i}>
              {c.title}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
      </div>
      <button
        type="submit"
        className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-accent-600 font-display text-[16px] font-semibold text-white transition-colors hover:bg-accent-700"
      >
        View program <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>
      <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-sm text-white/70">
        <span>{courses.length} professional programs</span>
        <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="-my-2.5 inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white hover:text-accent-200">
          <WhatsAppIcon className="h-4 w-4" /> Ask us
        </a>
      </div>
    </form>
  );
}

export default function Hero({ startDelay = 0 }) {
  const imageRef = useParallax(0.25, { fromTop: true });
  const ctaRef = useMagnetic(0.2);
  const d = (ms) => ({ animationDelay: `${startDelay + ms}ms` });

  return (
    <section id="home" aria-labelledby="hero-title" className="p-2.5 sm:p-4">
      <div className="relative isolate flex min-h-[calc(100svh-20px)] overflow-hidden rounded-[28px] bg-brand-950 sm:min-h-[calc(100svh-32px)] sm:rounded-[40px]">
        {/* Background photo with slow zoom + parallax */}
        <div ref={imageRef} className="absolute inset-0 -z-20">
          {/* Portrait crop for phones, wide crop for larger screens */}
          <picture>
            <source media="(max-width: 767px)" srcSet="images/hero-training-mobile.webp" />
            <img
              src="images/hero-training.webp"
              alt="Healthcare trainees in white coats gathered around a patient during practical training"
              width="1800"
              height="1100"
              fetchpriority="high"
              className="kenburns h-full w-full object-cover object-[50%_35%]"
            />
          </picture>
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/55 to-brand-950/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/80 via-brand-950/20 to-transparent" />

        <div className="container-x flex flex-col justify-end pb-6 pt-28 sm:pb-10 sm:pt-32 lg:pb-12">
          <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <p className="kicker kicker-light rise" style={d(100)}>
                Professional Healthcare Training
              </p>
              <h1 id="hero-title" className="display-xl mt-5 text-[2.55rem] text-white min-[400px]:text-[2.9rem] sm:mt-6 sm:text-[4.6rem] lg:text-[6.2rem]">
                <span className="line-mask">
                  <span style={d(150)}>Build your future</span>
                </span>
                <span className="line-mask">
                  <span style={d(280)}>
                    in <span className="accent-serif text-accent-400">healthcare.</span>
                  </span>
                </span>
              </h1>
              <p className="rise mt-7 max-w-xl text-[17px] leading-relaxed text-white/75 sm:text-lg" style={d(500)}>
                Learn practical healthcare skills, gain industry-ready knowledge, and prepare for exciting career
                opportunities in hospitals, clinics, and diagnostic laboratories.
              </p>
              <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={d(620)}>
                <a
                  ref={ctaRef}
                  href="#courses"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white pl-7 pr-2 font-display text-[16px] font-semibold text-brand-900"
                >
                  Explore Our Courses
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-600 text-white transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-7 font-display text-[16px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
                </a>
              </div>
            </div>

            <ProgramFinder delay={startDelay + 760} />
          </div>

          <div className="rise mt-10 hidden items-center justify-between border-t border-white/15 pt-6 text-sm text-white/60 sm:flex" style={d(900)}>
            <a href="#about" className="inline-flex items-center gap-3 hover:text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25">
                <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
              </span>
              Scroll to explore
            </a>
            <p>Hospitals · Clinics · Diagnostic Laboratories</p>
          </div>
        </div>
      </div>
    </section>
  );
}
