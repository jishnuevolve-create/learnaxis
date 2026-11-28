import { siteConfig, isPlaceholder } from '../config/siteConfig';

/**
 * Builds an official WhatsApp click-to-chat URL (https://wa.me/<number>?text=...).
 * The message is URL-encoded so line breaks and symbols survive.
 */
export function buildWhatsAppUrl(message = siteConfig.whatsapp.defaultMessage) {
  const number = String(siteConfig.whatsapp.number).replace(/\D/g, '');
  const text = encodeURIComponent(message);
  // Without a configured number wa.me still opens WhatsApp and lets the
  // visitor pick a contact, so links never break during setup.
  return number && !isPlaceholder(siteConfig.whatsapp.number)
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function courseEnquiryMessage(courseTitle) {
  // Avoid "HR Course course" when the title already ends with "course(s)".
  const name = /courses?$/i.test(courseTitle.trim()) ? courseTitle : `${courseTitle} course`;
  return `Hello ${siteConfig.name}, I am interested in the ${name}. Please share the course details.`;
}

/** Message built from the enquiry form values. */
export function formEnquiryMessage({ fullName, phone, email, course, contactMethod, message }) {
  const lines = [
    `Hello ${siteConfig.name}, I would like to enquire about a course.`,
    '',
    fullName && `Name: ${fullName}`,
    course && `Interested course: ${course}`,
    phone && `Phone: ${phone}`,
    email && `Email: ${email}`,
    contactMethod && `Preferred contact: ${contactMethod}`,
    message && `Message: ${message}`,
  ];
  return lines.filter((l) => l !== false && l !== undefined && l !== null).join('\n');
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}
