export const ENQUIRY_WHATSAPP_NUMBER = '917903079042';
export const ENQUIRY_WHATSAPP_DISPLAY = '+91 7903079042';
export const ENQUIRY_EMAIL = 'sidharth.kumar.28n@jaipuria.ac.in';
export const FORMSUBMIT_ENDPOINT =
  'https://formsubmit.co/ajax/sidharth.kumar.28n@jaipuria.ac.in';

export function buildWhatsAppUrl(message = '') {
  return `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject = '', body = '') {
  return `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
