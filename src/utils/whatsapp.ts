import { SITE_CONFIG, isWhatsAppConfigured } from '../config/siteConfig';

export type TripType = 'One-way' | 'Round trip';

export interface BookingPayload {
  pickup: string;
  destination: string;
  date: string;
  time: string;
  tripType: TripType;
  passengers: number;
  vehicleName: string;
  vehicleRateLabel: string;
  customerName: string;
  mobile: string;
  notes: string;
  fixedFareHint?: string;
}

export function buildBookingMessage(data: BookingPayload): string {
  const lines = [
    `Hello ${SITE_CONFIG.brandName},`,
    `I would like to request a cab booking:`,
    '',
    `Trip Type: ${data.tripType}`,
    `Pickup: ${data.pickup}`,
    `Destination: ${data.destination}`,
    `Travel Date: ${data.date}`,
    `Pickup Time: ${data.time}`,
    `Passengers: ${data.passengers}`,
    `Vehicle: ${data.vehicleName} (${data.vehicleRateLabel})`,
  ];

  if (data.fixedFareHint) {
    lines.push(`Reference Fare: ${data.fixedFareHint}`);
  }

  lines.push(
    '',
    `Name: ${data.customerName}`,
    `Mobile: ${data.mobile}`
  );

  if (data.notes.trim()) {
    lines.push(`Additional Requirements: ${data.notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and final fare details. Thank you.');
  return lines.join('\n');
}

export function buildGeneralInquiryMessage(topic?: string): string {
  if (topic) {
    return `Hello ${SITE_CONFIG.brandName},\nI have an inquiry regarding: ${topic}.\nPlease share availability and fare details.`;
  }
  return `Hello ${SITE_CONFIG.brandName},\nI would like to inquire about booking a cab. Please share availability and fare details.`;
}

export function getWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
