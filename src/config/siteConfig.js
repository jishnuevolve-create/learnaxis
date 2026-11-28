/**
 * ─────────────────────────────────────────────────────────────
 *  LEARN AXIS INSTITUTE — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Every contact detail, the WhatsApp number and the enquiry-form
 *  delivery settings live here. Change them in ONE place and the
 *  whole website updates (navbar, hero, course cards, enquiry
 *  section, footer and floating WhatsApp button).
 *
 *  Values wrapped in [SQUARE BRACKETS] are placeholders. Replace
 *  them with real details before going live. While a placeholder
 *  is present the site shows the text as-is, so it is easy to spot.
 */

export const siteConfig = {
  name: 'Learn Axis Institute',
  shortName: 'Learn Axis',
  tagline: 'Find Your Direction',
  description:
    'Professional healthcare education and training designed to help students develop skills and prepare for career opportunities in the healthcare sector.',

  // Public URL of the live website (used for SEO / sharing).
  siteUrl: 'https://www.example.com',

  contact: {
    // Shown on the website. Write it the way you want visitors to read it.
    phoneDisplay: '[+91 00000 00000]',
    // Used for the "tap to call" link: digits only, with country code.
    phoneDial: '[PHONE_NUMBER]',
    email: '[info@your-domain.com]',
    address: '[Institute address, City, State, PIN]',
    // Optional: Google Maps link for the address. Leave '' to hide the link.
    mapUrl: '',
  },

  whatsapp: {
    /**
     * WhatsApp number in international format, DIGITS ONLY:
     * country code + number, no "+", spaces or dashes.
     * Example for India: '919876543210'
     */
    number: '[WHATSAPP_NUMBER]',
    displayNumber: '[+91 00000 00000]',
    defaultMessage:
      'Hello Learn Axis Institute, I would like to know more about your healthcare courses.',
  },

  /**
   * ENQUIRY FORM DELIVERY
   * provider:
   *   'php'       → posts to the PHP mail handler included in /public/enquiry.php
   *                 (works on Hostinger shared hosting; set the recipient in that file)
   *   'web3forms' → https://web3forms.com (free; paste your access key below)
   *   'formspree' → https://formspree.io (paste your form endpoint below)
   *   'custom'    → any endpoint that accepts a JSON POST and returns 2xx on success
   *   ''          → not configured; the form shows an honest error and offers WhatsApp
   */
  enquiryForm: {
    provider: 'php',
    phpEndpoint: './enquiry.php',
    web3formsAccessKey: '',
    formspreeEndpoint: '', // e.g. 'https://formspree.io/f/abcdwxyz'
    customEndpoint: '',
  },

  /**
   * Social profiles. Only links with a real URL are shown.
   * Leave as '' until official profiles exist.
   */
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    linkedin: '',
  },

  copyrightYear: 2026,
};

/** True when a value still contains a [PLACEHOLDER]. */
export const isPlaceholder = (value) => !value || /\[.*\]/.test(String(value));
