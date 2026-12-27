import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * Optional by design: the site must render even without these env vars.
 * When missing, bookings simply skip the database and go straight to WhatsApp.
 * Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (e.g. in Vercel) to enable
 * persistence to the booking_requests table.
 */
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export interface BookingRequestRow {
  client_name: string;
  client_notes: string | null;
  preferred_date: string;
  preferred_time: string;
  stylist_preference: string;
  services_summary: string;
  total_aed: number;
}
