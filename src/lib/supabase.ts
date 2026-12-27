import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase configuration is missing');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface BookingRequestRow {
  client_name: string;
  client_notes: string | null;
  preferred_date: string;
  preferred_time: string;
  stylist_preference: string;
  services_summary: string;
  total_aed: number;
}
