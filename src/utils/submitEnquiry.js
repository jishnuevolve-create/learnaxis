import { siteConfig } from '../config/siteConfig';

/**
 * Sends an enquiry to the configured delivery service.
 * Resolves on confirmed delivery, throws an Error with a user-facing
 * message otherwise. Never reports success unless the service confirms it.
 */
export async function submitEnquiry(data) {
  const cfg = siteConfig.enquiryForm;
  const subject = `New course enquiry: ${data.course} — ${data.fullName}`;

  let url;
  let body;
  let headers = { 'Content-Type': 'application/json', Accept: 'application/json' };

  switch (cfg.provider) {
    case 'php':
      url = cfg.phpEndpoint;
      body = { ...data };
      break;
    case 'web3forms':
      if (!cfg.web3formsAccessKey) throw notConfigured();
      url = 'https://api.web3forms.com/submit';
      body = { access_key: cfg.web3formsAccessKey, subject, from_name: siteConfig.name, ...data };
      break;
    case 'formspree':
      if (!cfg.formspreeEndpoint) throw notConfigured();
      url = cfg.formspreeEndpoint;
      body = { _subject: subject, ...data };
      break;
    case 'custom':
      if (!cfg.customEndpoint) throw notConfigured();
      url = cfg.customEndpoint;
      body = { ...data };
      break;
    default:
      throw notConfigured();
  }

  let response;
  try {
    response = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  } catch {
    throw new Error(
      'We could not reach our server. Please check your internet connection or contact us on WhatsApp.'
    );
  }

  let result = null;
  try {
    result = await response.json();
  } catch {
    // Non-JSON reply (e.g. the PHP handler is not deployed yet).
  }

  const ok =
    response.ok &&
    result !== null &&
    (result.success === true || result.ok === true || (cfg.provider === 'formspree' && !result.errors));

  if (!ok) {
    throw new Error(
      (result && (result.message || result.error)) ||
        'Your enquiry could not be sent right now. Please try again or contact us on WhatsApp.'
    );
  }
  return result;
}

function notConfigured() {
  return new Error(
    'Online enquiries are not set up yet. Please contact us on WhatsApp in the meantime.'
  );
}
