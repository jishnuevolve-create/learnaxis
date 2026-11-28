import {
  GraduationCap,
  Hand,
  Target,
  Layers,
  Microscope,
  UserRoundCheck,
  Compass,
  MessagesSquare,
  ClipboardCheck,
  BookOpenCheck,
  Building2,
} from 'lucide-react';
import { courses } from './courses';
import { siteConfig } from '../config/siteConfig';

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'courses', label: 'Courses' },
  { id: 'why-learn-axis', label: 'Why Learn Axis' },
  { id: 'contact', label: 'Contact' },
];

/** Large scroll-revealed statement in the About section. */
export const aboutStatement =
  'Learn Axis Institute offers professional healthcare training programs designed to help students develop essential knowledge and practical skills, preparing them for opportunities in hospitals, clinics, laboratories and other healthcare settings.';

export const aboutPoints = [
  { title: 'Professional healthcare training', text: 'Structured programs focused on the healthcare sector.' },
  { title: 'Practical, skill-focused learning', text: 'Training built around the skills used every day in care settings.' },
  { title: 'Career-oriented programs', text: 'Courses designed with your professional goals in mind.' },
];

/** Bento grid: "Why Learn Axis". */
export const whyChooseUs = [
  { icon: GraduationCap, title: 'Professional Course Programs', text: 'Healthcare-focused learning opportunities.' },
  { icon: Hand, title: 'Practical Skill Development', text: 'Focus on developing skills relevant to healthcare environments.' },
  { icon: Target, title: 'Career-Oriented Learning', text: 'Programs designed around professional development.' },
  { icon: Layers, title: 'Multiple Course Options', text: 'Different learning paths across healthcare specialisations.' },
  { icon: Microscope, title: 'Industry-Relevant Knowledge', text: 'Develop knowledge applicable to hospitals, clinics, and laboratories.' },
  { icon: UserRoundCheck, title: 'Student-Focused Approach', text: "A learning experience designed around students' professional goals." },
];

/** "How to get started" journey. */
export const journey = [
  { icon: Compass, title: 'Explore programs', text: 'Browse our healthcare courses and find the path that interests you most.' },
  { icon: MessagesSquare, title: 'Talk to our team', text: 'Enquire on WhatsApp or through the form. We share fees, duration and eligibility for your course.' },
  { icon: ClipboardCheck, title: 'Enrol', text: 'Complete your admission with step-by-step guidance from our team.' },
  { icon: BookOpenCheck, title: 'Learn and practise', text: 'Build knowledge and hands-on skills through focused, practical training.' },
  { icon: Building2, title: 'Step into healthcare', text: 'Prepare to explore opportunities in hospitals, clinics and laboratories.' },
];

export const careers = [
  {
    title: 'Hospitals',
    text: 'Patient care, wards and hospital operations.',
    image: 'images/career-hospitals.webp',
    imageAlt: 'Healthcare trainees observing a procedure around a patient bed',
  },
  {
    title: 'Clinics',
    text: 'Front-line care in outpatient settings.',
    image: 'images/career-clinics.webp',
    imageAlt: 'Doctor speaking with a patient in a clinic',
  },
  {
    title: 'Diagnostic Laboratories',
    text: 'Sample handling and diagnostic support.',
    image: 'images/career-diagnostic-labs.webp',
    imageAlt: 'Two laboratory professionals working with test tubes',
  },
  {
    title: 'Healthcare Support Services',
    text: 'Essential roles that keep care running.',
    image: 'images/career-support-services.webp',
    imageAlt: 'Healthcare workers in scrubs and masks in a hospital',
  },
];

const courseList = courses.map((c) => c.title).join(', ');

export const faqs = [
  {
    q: 'What courses are available at Learn Axis Institute?',
    a: `Learn Axis Institute currently offers ${courses.length} professional training programs: ${courseList}. Each program focuses on a different area, so you can choose the path that matches your interests.`,
  },
  {
    q: 'What is Paramedical training?',
    a: 'Paramedical training covers the knowledge and practical skills used by healthcare professionals who support doctors and nurses in diagnosis, treatment and patient care. Our Paramedical Courses introduce you to these essential areas of work in the healthcare sector.',
  },
  {
    q: 'Who can enrol in healthcare courses?',
    a: 'Our programs are designed for learners who want to build a career in healthcare. Eligibility can differ from course to course, so please contact our team for the exact requirements of the program you are interested in.',
  },
  {
    q: 'What will I learn in Hospital Administration?',
    a: 'Hospital Administration focuses on how healthcare facilities operate: hospital operations, administrative processes and the key responsibilities involved in healthcare management. Contact us for the detailed course outline.',
  },
  {
    q: 'What is included in Nursing Assistant + GDA training?',
    a: 'This program focuses on essential patient-care support skills and the knowledge needed for Nursing Assistant and General Duty Assistant (GDA) roles. Our team can share the complete syllabus when you enquire.',
  },
  {
    q: 'How can I enquire about course fees and duration?',
    a: 'Fees, duration and batch timings are shared directly by our admissions team. Send us an enquiry through the form on this page or message us on WhatsApp, and we will share the latest details for your chosen course.',
  },
  {
    q: 'How can I contact Learn Axis Institute?',
    a: `You can reach us on WhatsApp, call us on ${siteConfig.contact.phoneDisplay}, email ${siteConfig.contact.email}, or fill in the enquiry form on this page and our team will get back to you.`,
  },
];
