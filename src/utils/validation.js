const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts 10-digit local numbers or international numbers (+country code), 10–15 digits total. */
export function isValidPhone(value) {
  const trimmed = value.trim();
  if (!/^\+?[\d\s\-()]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateEnquiry(values, courseOptions) {
  const errors = {};
  const name = values.fullName.trim();

  if (!name) errors.fullName = 'Please enter your full name.';
  else if (name.length < 2) errors.fullName = 'Name looks too short.';
  else if (name.length > 80) errors.fullName = 'Please keep your name under 80 characters.';

  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!isValidPhone(values.phone))
    errors.phone = 'Enter a valid phone number (10 digits, or with country code e.g. +91 98765 43210).';

  if (values.email.trim() && !EMAIL_RE.test(values.email.trim()))
    errors.email = 'Please enter a valid email address, or leave it blank.';

  if (!values.course) errors.course = 'Please choose the course you are interested in.';
  else if (!courseOptions.includes(values.course)) errors.course = 'Please choose a course from the list.';

  if (values.message.length > 1000) errors.message = 'Please keep your message under 1000 characters.';

  return errors;
}
