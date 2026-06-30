/** RACO WhatsApp — deep link per .cursor/rules/whatsapp-deep-link.mdc */
export const RACO_WHATSAPP_DISPLAY = '+52 444 421 7934';
export const RACO_WHATSAPP_LOCAL = '4444217934';

export function buildWhatsAppUrl(phone = RACO_WHATSAPP_LOCAL, text = '') {
  const digits = phone.replace(/\D/g, '');
  const full = digits.length === 10 ? `52${digits}` : digits;
  const query = text ? `&text=${encodeURIComponent(text)}` : '';
  return `whatsapp://send?phone=${full}${query}`;
}

export function openWhatsApp(phone = RACO_WHATSAPP_LOCAL, text = '') {
  window.location.href = buildWhatsAppUrl(phone, text);
}
