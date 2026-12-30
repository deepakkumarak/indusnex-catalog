import { siteConfig } from '../config/siteConfig';
export function openWhatsApp(message) {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, '');
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}
