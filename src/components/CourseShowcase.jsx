import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import WhatsAppIcon from './ui/WhatsAppIcon';
import Reveal from './ui/Reveal';
import { courses } from '../data/courses';
import { buildWhatsAppUrl, courseEnquiryMessage } from '../utils/whatsapp';
import { scrollToY } from '../utils/smoothScroll';

const pad = (n) => String(n).padStart(2, '0');

/** Bring a course card into view from anywhere on the page (hero finder, etc.). */
export function showCourse(id) {
  window.dispatchEvent(new CustomEvent('show-course', { detail: id }));
}

function flash(el) {
  el.classList.remove('flash');
  void el.offsetWidth; // restart animation
  el.classList.add('flash');
}

// Card size: fills the space left under the heading, capped so it never gets oversized.
const CARD = 'h-full max-h-[540px] w-[78vw] max-w-[340px] shrink-0 sm:w-[340px] lg:w-[400px] lg:max-w-none';

function CourseSlide({ course, index, onRequestDetails }) {
  return (
    <article
      id={`course-${course.id}`}
      data-course={course.id}
      className={`group relative overflow-hidden rounded-[26px] bg-brand-800 ${CARD}`}
    >
      <img
        src={course.image}
        alt={course.imageAlt}
        width="900"
        height="1100"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/35 to-brand-950/0" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur sm:text-[12px]">
          {course.category}
        </span>
        <span className="font-display text-sm font-medium text-white/70">
          {pad(index + 1)}/{pad(courses.length)}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
        <h3 className="font-display text-[1.6rem] font-medium leading-[1.05] tracking-[-0.03em] !text-white sm:text-[1.75rem]">
          {course.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-relaxed text-white/75 sm:text-[15px] lg:line-clamp-none lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:max-h-32 lg:group-hover:opacity-100 lg:group-focus-within:max-h-32 lg:group-focus-within:opacity-100">
          {course.description}
        </p>
        <div className="mt-4 flex items-center gap-2 sm:mt-5">
          <a
            href={buildWhatsAppUrl(courseEnquiryMessage(course.title))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${course.title} on WhatsApp`}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 text-[15px] font-semibold text-brand-900 transition-colors hover:bg-accent-50"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp-dark" /> Enquire Now
          </a>
          <button
            type="button"
            onClick={() => onRequestDetails(course.title)}
            aria-label={`Request ${course.title} details using the enquiry form`}
            title="Request details by form"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
          >
            <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * Pinned horizontal showcase (all screen sizes): the section is as tall as the
 * horizontal travel, so scrolling down slides the cards sideways.
 */
export default function CourseShowcase({ onRequestDetails }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const [height, setHeight] = useState(null);
  const [current, setCurrent] = useState(1);
  const distanceRef = useRef(0);

  useLayoutEffect(() => {
    let lastW = 0;
    let lastH = 0;
    const measure = (force) => {
      const track = trackRef.current;
      if (!track) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Ignore small height-only changes (mobile browser bars showing/hiding) to avoid jumps.
      if (!force && w === lastW && Math.abs(h - lastH) < 160) return;
      lastW = w;
      lastH = h;
      const distance = Math.max(0, track.scrollWidth - w);
      distanceRef.current = distance;
      setHeight(distance + h);
    };
    measure(true);
    const ro = new ResizeObserver(() => measure(true));
    ro.observe(trackRef.current);
    const onResize = () => measure(false);
    window.addEventListener('resize', onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const distance = distanceRef.current;
      const top = section.getBoundingClientRect().top;
      const progress = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
      track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.04, progress)})`;
      setCurrent(Math.min(courses.length, Math.max(1, Math.round(progress * (courses.length - 1)) + 1)));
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
  }, [height]);

  // "show-course" requests from the hero finder and elsewhere.
  useEffect(() => {
    const onShow = (e) => {
      const card = trackRef.current?.querySelector(`[data-course="${e.detail}"]`);
      const section = sectionRef.current;
      if (!card || !section) return;
      const distance = distanceRef.current;
      const want = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
      const progress = distance ? Math.min(1, Math.max(0, want / distance)) : 0;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      scrollToY(sectionTop + progress * distance + 1);
      window.setTimeout(() => flash(card), 1000);
    };
    window.addEventListener('show-course', onShow);
    return () => window.removeEventListener('show-course', onShow);
  }, []);

  return (
    <section
      id="courses"
      ref={sectionRef}
      aria-labelledby="courses-title"
      className="relative bg-brand-950 text-white"
      style={height ? { height } : undefined}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pb-6 pt-8 sm:pb-8 sm:pt-12 lg:justify-center lg:py-10">
        <div className="container-x flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <Reveal variant="up" className="max-w-2xl">
            <p className="kicker kicker-light">Our Programs</p>
            <h2
              id="courses-title"
              className="section-title mt-3 !text-[2rem] !text-white sm:mt-5 sm:!text-[2.8rem] lg:!text-[3.4rem]"
            >
              Explore our professional <span className="accent-serif text-accent-400">healthcare</span> courses
            </h2>
            <p className="section-lead hidden !text-white/65 sm:block">
              Choose a learning path that matches your career ambitions and take your first step towards the
              healthcare industry.
            </p>
          </Reveal>
          <div className="flex items-center gap-4 lg:gap-5 lg:pb-2">
            <span
              className="font-display text-[1.9rem] font-medium leading-none tracking-[-0.04em] sm:text-[2.6rem]"
              aria-live="polite"
            >
              {pad(current)}
              <span className="text-white/35">/{pad(courses.length)}</span>
            </span>
            <div className="h-px flex-1 bg-white/15 sm:w-48 sm:flex-none">
              <div ref={barRef} className="h-full origin-left scale-x-[0.04] bg-accent-500 transition-transform duration-150" />
            </div>
            <span className="text-xs text-white/45 lg:hidden">Scroll</span>
          </div>
        </div>

        {/* Track fills the remaining height; cards stretch to it (capped). */}
        <div className="mt-5 flex min-h-0 flex-1 items-center sm:mt-8 lg:mt-10 lg:max-h-[540px] lg:flex-none lg:basis-[min(540px,calc(100vh-360px))]">
          <div
            ref={trackRef}
            className="flex h-full gap-3 px-5 will-change-transform sm:gap-5 sm:px-8 lg:gap-6 lg:pl-[max(40px,calc((100vw-1280px)/2+40px))] lg:pr-[10vw]"
          >
            {courses.map((course, i) => (
              <CourseSlide key={course.id} course={course} index={i} onRequestDetails={onRequestDetails} />
            ))}

            {/* Closing card */}
            <div className={`flex flex-col justify-between rounded-[26px] bg-accent-600 p-6 sm:p-7 ${CARD}`}>
              <p className="kicker kicker-light !text-white/80">Not sure yet?</p>
              <div>
                <p className="font-display text-[1.75rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[2rem]">
                  Talk to us and find the program that fits you.
                </p>
                <p className="mt-4 text-white/85">Ask about fees, duration and eligibility. Our team will guide you.</p>
                <a
                  href="#contact"
                  className="group mt-6 inline-flex h-12 items-center gap-3 rounded-full bg-white pl-6 pr-1.5 font-semibold text-brand-900"
                >
                  Talk to an advisor
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-800 text-white transition-transform group-hover:rotate-[-45deg]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
