import { ArrowRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import ScrollText from './ui/ScrollText';
import ParallaxImage from './ui/ParallaxImage';
import { aboutStatement, aboutPoints } from '../data/content';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y !pt-10 sm:!pt-14">
      <div className="container-x">
        <Reveal variant="up">
          <h2 id="about-title" className="kicker">About Learn Axis</h2>
        </Reveal>
        <ScrollText
          text={aboutStatement}
          className="mt-8 max-w-[1100px] font-display text-[1.9rem] font-medium leading-[1.18] tracking-[-0.035em] text-ink sm:text-[2.6rem] lg:text-[3.4rem]"
        />

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <Reveal variant="clip" className="relative overflow-hidden rounded-[28px] lg:col-span-7">
            <ParallaxImage
              src="images/about-classroom.webp"
              alt="Students attentively attending a class in an Indian classroom"
              width="1200"
              height="1400"
              aspect="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[560px]"
              speed={-0.08}
            />
            <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-ink backdrop-blur">
              Learn today. Build a career in healthcare.
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:gap-8">
            <Reveal variant="clip" delay={120} className="overflow-hidden rounded-[28px]">
              <ParallaxImage
                src="images/about-practical.webp"
                alt="Healthcare trainees learning hands-on around a patient"
                width="1000"
                height="800"
                aspect="aspect-[5/3]"
                speed={-0.06}
              />
            </Reveal>

            <ul className="divide-y divide-line border-y border-line">
              {aboutPoints.map((p, i) => (
                <Reveal as="li" variant="up" delay={i * 100} key={p.title} className="flex gap-5 py-5">
                  <span className="font-display text-sm font-medium text-accent-600">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-1 text-[15px] text-ink-soft">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal variant="up" delay={200}>
              <a
                href="#courses"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-brand-700 pl-7 pr-2 font-display font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Explore Our Programs
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
