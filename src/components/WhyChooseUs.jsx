import Reveal from './ui/Reveal';
import CountUp from './ui/CountUp';
import ParallaxImage from './ui/ParallaxImage';
import { whyChooseUs } from '../data/content';
import { courses } from '../data/courses';

/** Bento grid: mixed-size tiles with photos, colour blocks and a live count. */
export default function WhyChooseUs() {
  const [programs, skills, career, options, industry, student] = whyChooseUs;
  const tile = 'relative overflow-hidden rounded-[28px] p-7';

  const Icon = ({ item, className }) => <item.icon className={className} strokeWidth={1.5} aria-hidden="true" />;

  return (
    <section id="why-learn-axis" aria-labelledby="why-title" className="section-y">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal variant="up">
            <p className="kicker">Why Learn Axis</p>
            <h2 id="why-title" className="section-title mt-5">
              Why start your healthcare journey with <span className="accent-serif text-accent-600">Learn Axis?</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="max-w-md text-[17px] leading-relaxed text-ink-soft lg:ml-auto">
              A focused, practical and student-first approach to healthcare education, built to help you take a
              confident first step.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(200px,auto)] sm:auto-rows-[minmax(240px,auto)] gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {/* A: large photo tile */}
          <Reveal variant="zoom" className="group relative min-h-[420px] overflow-hidden rounded-[28px] sm:col-span-2 lg:row-span-2">
            <div className="absolute inset-0">
              <ParallaxImage
                src="images/bento-lecture.webp"
                alt="Lecturer teaching a classroom of students"
                width="1000"
                height="700"
                aspect="h-full"
                speed={-0.05}
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <Icon item={programs} className="h-8 w-8 text-accent-400" />
              <h3 className="mt-5 text-[2rem] font-medium leading-tight !text-white">{programs.title}</h3>
              <p className="mt-2 max-w-sm text-white/75">{programs.text}</p>
            </div>
          </Reveal>

          {/* B: teal */}
          <Reveal variant="up" delay={80} className={`${tile} flex flex-col justify-between bg-brand-700 text-white`}>
            <Icon item={skills} className="h-8 w-8 text-accent-400" />
            <div>
              <h3 className="text-xl font-semibold !text-white">{skills.title}</h3>
              <p className="mt-2 text-white/70">{skills.text}</p>
            </div>
          </Reveal>

          {/* C: orange */}
          <Reveal variant="up" delay={160} className={`${tile} flex flex-col justify-between bg-accent-600 text-white`}>
            <Icon item={career} className="h-8 w-8 text-white" />
            <div>
              <h3 className="text-xl font-semibold !text-white">{career.title}</h3>
              <p className="mt-2 text-white/85">{career.text}</p>
            </div>
          </Reveal>

          {/* D: count */}
          <Reveal variant="up" delay={80} className={`${tile} flex flex-col justify-between border border-line bg-white`}>
            <div className="flex items-start justify-between">
              <span className="font-display text-[5.5rem] font-medium leading-[0.85] tracking-[-0.06em] text-brand-700">
                <CountUp to={courses.length} />
              </span>
              <Icon item={options} className="h-7 w-7 text-accent-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{options.title}</h3>
              <p className="mt-2 text-ink-soft">{options.text}</p>
            </div>
          </Reveal>

          {/* F: student */}
          <Reveal variant="up" delay={160} className={`${tile} flex flex-col justify-between border border-line bg-white`}>
            <Icon item={student} className="h-8 w-8 text-brand-700" />
            <div>
              <h3 className="text-xl font-semibold">{student.title}</h3>
              <p className="mt-2 text-ink-soft">{student.text}</p>
            </div>
          </Reveal>

          {/* E: wide banner */}
          <Reveal variant="up" className="grid overflow-hidden rounded-[28px] bg-brand-950 text-white sm:col-span-2 md:grid-cols-2 lg:col-span-4">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <Icon item={industry} className="h-8 w-8 text-accent-400" />
              <h3 className="mt-6 text-[2rem] font-medium leading-tight !text-white">{industry.title}</h3>
              <p className="mt-3 max-w-md text-white/70">{industry.text}</p>
            </div>
            <ParallaxImage
              src="images/hero-training-alt.webp"
              alt="Healthcare trainees observing a clinical procedure"
              width="1200"
              height="900"
              aspect="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[300px]"
              speed={-0.06}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
