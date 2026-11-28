import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import WhatsAppIcon from './ui/WhatsAppIcon';
import Reveal from './ui/Reveal';
import { courses } from '../data/courses';
import { buildWhatsAppUrl, courseEnquiryMessage } from '../utils/whatsapp';
import { scrollToTarget, scrollToY } from '../utils/smoothScroll';

const pad = (n) => String(n).padStart(2, '0');
const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

/** Bring a course card into view from anywhere on the page (hero finder, etc.). */
export function showCourse(id) {
  window.dispatchEvent(new CustomEvent('show-course', { detail: id }));
}

function flash(el) {
  el.classList.remove('flash');
  void el.offsetWidth; // restart animation
  el.classList.add('flash');
}

function CourseSlide({ course, index, onRequestDetails }) {
  return (
    <article
      id={`course-${course.id}`}
      data-course={course.id}
      className="group relative h-[460px] w-[82vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-[28px] bg-brand-800 sm:h-[500px] lg:h-[min(520px,calc(100vh-380px))] lg:w-[400px] lg:max-w-none"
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
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-brand-950/0" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
          {course.category}
        </span>
        <span className="font-display text-sm font-medium text-white/70">
          {pad(index + 1)}/{pad(courses.length)}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-display text-[1.75rem] font-medium leading-[1.05] tracking-[-0.03em] !text-white">{course.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/75 lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:max-h-32 lg:group-hover:opacity-100 lg:group-focus-within:max-h-32 lg:group-focus-within:opacity-100">
          {course.description}
        </p>
        <div className="mt-5 flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(courseEnquiryMessage(course.title))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${course.title} on WhatsApp`}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-brand-900 transition-colors hover:bg-accent-50"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp-dark" /> Enquire Now
          </a>
          <button
            type="button"
            onClick={() => onRequestDetails(course.title)}
            aria-label={`Request ${course.title} details using the enquiry form`}
            title="Request details by form"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
          >
            <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CourseShowcase({ onRequestDetails }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const [height, setHeight] = useState(null);
  const [current, setCurrent] = useState(1);
  const metrics = useRef({ distance: 0, scrollable: 0 });

  // Desktop: the section is as tall as the horizontal travel, so vertical scroll drives the track.
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      if (!isDesktop()) {
        setHeight(null);
        track.style.transform = '';
        return;
      }
      const distance = Math.max(0, track.scrollWidth - window.innerWidth);
      metrics.current = { distance, scrollable: distance };
      setHeight(distance + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      let progress;
      if (isDesktop()) {
        const { distance } = metrics.current;
        const top = section.getBoundingClientRect().top;
        progress = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
        track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px,0,0)`;
      } else {
        const max = track.scrollWidth - track.clientWidth;
        progress = max > 0 ? track.scrollLeft / max : 0;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.04, progress)})`;
      setCurrent(Math.min(courses.length, Math.max(1, Math.round(progress * (courses.length - 1)) + 1)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const track = trackRef.current;
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      track.removeEventListener('scroll', onScroll);
    };
  }, [height]);

  // "show-course" requests from the hero finder and elsewhere.
  useEffect(() => {
    const onShow = (e) => {
      const card = trackRef.current?.querySelector(`[data-course="${e.detail}"]`);
      const section = sectionRef.current;
      if (!card || !section) return;
      if (isDesktop()) {
        const { distance } = metrics.current;
        const want = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
        const progress = distance ? Math.min(1, Math.max(0, want / distance)) : 0;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        scrollToY(sectionTop + progress * distance);
      } else {
        scrollToTarget(section);
        trackRef.current.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' });
      }
      window.setTimeout(() => flash(card), 900);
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
      <div className="py-20 sm:py-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
        <div className="container-x flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal variant="up" className="max-w-2xl">
            <p className="kicker kicker-light">Our Programs</p>
            <h2 id="courses-title" className="section-title mt-5 !text-white lg:!text-[3.4rem]">
              Explore our professional <span className="accent-serif text-accent-400">healthcare</span> courses
            </h2>
            <p className="section-lead !text-white/65">
              Choose a learning path that matches your career ambitions and take your first step towards the
              healthcare industry.
            </p>
          </Reveal>
          <div className="flex items-center gap-5 lg:pb-2">
            <span className="font-display text-[2.6rem] font-medium leading-none tracking-[-0.04em]" aria-live="polite">
              {pad(current)}
              <span className="text-white/35">/{pad(courses.length)}</span>
            </span>
            <div className="h-px w-32 bg-white/15 sm:w-48">
              <div ref={barRef} className="h-full origin-left scale-x-[0.04] bg-accent-500 transition-transform duration-150" />
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:gap-6 sm:px-8 lg:mt-10 lg:snap-none lg:overflow-visible lg:pl-[max(40px,calc((100vw-1280px)/2+40px))] lg:pr-[10vw] lg:will-change-transform"
        >
          {courses.map((course, i) => (
            <CourseSlide key={course.id} course={course} index={i} onRequestDetails={onRequestDetails} />
          ))}

          {/* Closing card */}
          <div className="flex h-[460px] w-[82vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-[28px] bg-accent-600 p-7 sm:h-[500px] lg:h-[min(520px,calc(100vh-380px))] lg:w-[400px] lg:max-w-none">
            <p className="kicker kicker-light !text-white/80">Not sure yet?</p>
            <div>
              <p className="font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.03em]">
                Talk to us and find the program that fits you.
              </p>
              <p className="mt-4 text-white/85">Ask about fees, duration and eligibility. Our team will guide you.</p>
              <a
                href="#contact"
                className="group mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-white pl-6 pr-1.5 font-semibold text-brand-900"
              >
                Talk to an advisor
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-800 text-white transition-transform group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <p className="container-x mt-6 flex items-center gap-2 text-sm text-white/45 lg:hidden">
          Swipe to see all programs <ArrowUpRight className="h-4 w-4 rotate-45" aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
