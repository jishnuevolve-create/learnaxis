import { AxisX } from './ui/Logo';
import { courses } from '../data/courses';

/** Infinite, large-type ticker of program names. */
export default function ProgramTicker() {
  const items = [...courses, ...courses];
  return (
    <div className="marquee overflow-hidden py-10 sm:py-14" aria-label="Programs offered">
      <ul className="marquee-track flex w-max items-center">
        {items.map((c, i) => {
          const dup = i >= courses.length;
          return (
            <li key={`${c.id}-${i}`} aria-hidden={dup ? 'true' : undefined} className="flex items-center">
              <a
                href="#courses"
                tabIndex={dup ? -1 : 0}
                className={`whitespace-nowrap px-6 font-display text-[2.4rem] font-medium tracking-[-0.04em] transition-colors sm:px-10 sm:text-[3.6rem] ${
                  i % 2 ? 'text-transparent [-webkit-text-stroke:1.2px_#01474F] hover:text-brand-700' : 'text-brand-700 hover:text-accent-600'
                }`}
              >
                {c.title}
              </a>
              <AxisX className="h-7 w-7 shrink-0 text-accent-500 sm:h-9 sm:w-9" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
