import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProgramTicker from './components/ProgramTicker';
import About from './components/About';
import CourseShowcase from './components/CourseShowcase';
import WhyChooseUs from './components/WhyChooseUs';
import Journey from './components/Journey';
import CareerSection from './components/CareerSection';
import FAQ from './components/FAQ';
import EnquirySection from './components/EnquirySection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollProgress from './components/ui/ScrollProgress';
import Intro, { shouldPlayIntro } from './components/Intro';
import { initSmoothScroll, scrollToTarget } from './utils/smoothScroll';

export default function App() {
  // Decide once, on first render, whether the brand intro plays.
  const [playIntro] = useState(shouldPlayIntro);

  // Lets a course card pre-select its course in the enquiry form.
  const [preselectedCourse, setPreselectedCourse] = useState(null);

  useEffect(() => initSmoothScroll(), []);

  const requestCourseDetails = useCallback((title) => {
    setPreselectedCourse({ title });
    scrollToTarget('contact');
    window.setTimeout(() => document.getElementById('enq-fullName')?.focus({ preventScroll: true }), 1400);
  }, []);

  return (
    <>
      {playIntro && <Intro />}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-card"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero startDelay={playIntro ? 1300 : 0} />
        <ProgramTicker />
        <About />
        <CourseShowcase onRequestDetails={requestCourseDetails} />
        <WhyChooseUs />
        <Journey />
        <CareerSection />
        <FAQ />
        <EnquirySection preselectedCourse={preselectedCourse} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
