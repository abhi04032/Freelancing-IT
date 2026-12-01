import { SITE_CONFIG } from '../config/constants.js';

export function buildWhatsAppUrl(serviceName = '') {
  const digits = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;

  const text = serviceName
    ? `Hello, I am interested in ${serviceName} and would like to connect with the Independent IT Career Support team.`
    : 'Hello Independent IT Career Support team, I would like to learn more about your US IT career support services.';

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
