/**
 * Course catalogue. Edit, add or remove entries here and the course showcase,
 * hero finder, enquiry-form dropdown, footer links and FAQ update automatically.
 * (If you rename a course, also update the $COURSES list in public/enquiry.php.)
 *
 * Fields:
 *  id          – unique, URL-safe identifier
 *  title       – course name (also used in WhatsApp messages)
 *  category    – short label
 *  description – one or two sentences
 *  image       – portrait photo in /public/images (about 900×1100)
 *  imageAlt    – accessible description of the image
 */
export const courses = [
  {
    id: 'paramedical',
    title: 'Paramedical Courses',
    category: 'Paramedical',
    description:
      'Build essential healthcare knowledge and develop skills for professional opportunities in the paramedical sector.',
    image: 'images/course-paramedical.webp',
    imageAlt: 'Smiling healthcare professional in blue scrubs with a stethoscope',
  },
  {
    id: 'hospital-administration',
    title: 'Hospital Administration',
    category: 'Management',
    description:
      'Learn about hospital operations, administration, and the essential responsibilities involved in healthcare management.',
    image: 'images/course-hospital-administration.webp',
    imageAlt: 'Smiling hospital staff member working at a computer desk',
  },
  {
    id: 'drug-technician',
    title: 'Drug Technician',
    category: 'Pharmacy',
    description:
      'Develop knowledge and skills related to pharmaceutical support and drug-handling responsibilities.',
    image: 'images/course-drug-technician.webp',
    imageAlt: 'Pharmaceutical technician in a hairnet, mask and gloves handling materials',
  },
  {
    id: 'nursing-assistant-gda',
    title: 'Nursing Assistant + GDA',
    category: 'Patient Care',
    description:
      'Learn essential patient-care support skills and develop the knowledge required for nursing assistant and General Duty Assistant roles.',
    image: 'images/course-nursing-assistant-gda.webp',
    imageAlt: 'Smiling healthcare worker in blue scrubs and a cap at a hospital desk',
  },
  {
    id: 'lab-technician',
    title: 'Lab Technician',
    category: 'Diagnostics',
    description:
      'Explore laboratory procedures, diagnostic support, and essential skills required in healthcare laboratory environments.',
    image: 'images/course-lab-technician.webp',
    imageAlt: 'Laboratory professional looking through a microscope',
  },
  {
    id: 'phlebotomy-technician',
    title: 'Phlebotomy Technician',
    category: 'Clinical Skills',
    description:
      'Learn about blood collection procedures and essential skills associated with phlebotomy practice.',
    image: 'images/course-phlebotomy.webp',
    imageAlt: 'Gloved healthcare worker drawing a blood sample from a patient’s arm',
  },
  {
    id: 'hr',
    title: 'HR Course',
    category: 'Human Resources',
    description:
      'Learn the fundamentals of human resource management, including recruitment, employee relations, and workplace administration.',
    image: 'images/course-hr.webp',
    imageAlt: 'Colleagues in a team meeting around a table in a modern office',
  },
];

export const courseTitles = courses.map((c) => c.title);
