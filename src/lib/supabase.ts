/**
 * Lightweight, zero-dependency Supabase REST client for Travel with Vishal.
 * Uses modern publishable key headers (`apikey` + `Authorization: Bearer`).
 * Never put a `service_role` or `sb_secret_*` key in frontend code.
 */

export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';
export const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? '';

export const isSupabaseConfigured = (): boolean =>
  Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY && !SUPABASE_PUBLISHABLE_KEY.includes('your_sb_publishable'));

const getHeaders = (extra?: Record<string, string>): HeadersInit => ({
  apikey: SUPABASE_PUBLISHABLE_KEY,
  Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
  'Content-Type': 'application/json',
  ...extra,
});

export interface BookingEnquiryPayload {
  trip_type: 'One-way' | 'Round trip';
  pickup_location: string;
  destination: string;
  travel_date: string;
  pickup_time: string;
  passengers: number;
  vehicle_id: string;
  vehicle_name: string;
  rate_per_km: number;
  customer_name: string;
  customer_mobile: string;
  notes?: string;
  fixed_fare_hint?: string;
  source?: string;
}

export interface RemoteTestimonial {
  id: string;
  name: string;
  route: string;
  quote: string;
  rating: number;
}

export async function submitBookingEnquiry(
  payload: BookingEnquiryPayload
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'Supabase not configured' };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/booking_enquiries`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'return=minimal' }),
      body: JSON.stringify({
        trip_type: payload.trip_type,
        pickup_location: payload.pickup_location,
        destination: payload.destination,
        travel_date: payload.travel_date,
        pickup_time: payload.pickup_time,
        passengers: payload.passengers,
        vehicle_id: payload.vehicle_id,
        vehicle_name: payload.vehicle_name,
        rate_per_km: payload.rate_per_km,
        customer_name: payload.customer_name,
        customer_mobile: payload.customer_mobile,
        notes: payload.notes || null,
        fixed_fare_hint: payload.fixed_fare_hint || null,
        source: payload.source || 'react-website',
        status: 'new',
      }),
    });

    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

export async function fetchApprovedTestimonials(): Promise<RemoteTestimonial[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/testimonials?select=id,name,route,quote,rating&approved=eq.true&order=created_at.desc`,
      { headers: getHeaders() }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
