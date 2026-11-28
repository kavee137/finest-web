import { dealershipConfig } from '../config/dealership';

/**
 * Formats an integer amount into Sri Lankan Rupees (LKR) with clear grouping.
 */
export function formatLkr(amount: number): string {
  return `LKR ${new Intl.NumberFormat('en-LK', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

/**
 * Formats odometer mileage in kilometers.
 */
export function formatMileage(km: number): string {
  if (km <= 100) {
    return `${km} km (Delivery)`;
  }
  return `${new Intl.NumberFormat('en-US').format(km)} km`;
}

/**
 * Builds a pre-populated WhatsApp concierge URL using the configured number.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanDigits = dealershipConfig.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
