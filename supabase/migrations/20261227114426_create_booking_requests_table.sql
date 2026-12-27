/*
# Create booking_requests table for Grafton Hair DXB salon bookings

1. New Tables
- `booking_requests`: stores appointment requests submitted through the salon website booking concierge.
  - `id` (uuid, primary key)
  - `client_name` (text, not null): name entered by the client in the booking form
  - `client_notes` (text, nullable): optional notes the client adds for the stylist
  - `preferred_date` (text, not null): the date pill the client picked, e.g. "Mon 29 Dec"
  - `preferred_time` (text, not null): the time pill the client picked, e.g. "2:00 PM"
  - `stylist_preference` (text, not null): e.g. "Any Senior Stylist"
  - `services_summary` (text, not null): formatted list of selected services with prices
  - `total_aed` (numeric, not null): total price in AED of selected services
  - `status` (text, not null, default 'pending'): request state, e.g. pending/confirmed
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `booking_requests`.
- This is a single-tenant, no-sign-in app, so policies target `anon, authenticated`.
- INSERT is allowed for anyone submitting the booking form (validates required fields and positive total).
- SELECT, UPDATE, DELETE are denied to anon/authenticated: only the salon can read bookings via the service role.
3. Grants
- `anon` and `authenticated` get INSERT only, on the columns the form submits.
- No sequence grants needed: the id uses gen_random_uuid().
*/
CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_notes text,
  preferred_date text NOT NULL,
  preferred_time text NOT NULL,
  stylist_preference text NOT NULL,
  services_summary text NOT NULL,
  total_aed numeric NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (client_name, client_notes, preferred_date, preferred_time, stylist_preference, services_summary, total_aed) ON booking_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a booking request" ON booking_requests;
CREATE POLICY "Anyone can submit a booking request"
ON booking_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(client_name) > 0
  AND length(preferred_date) > 0
  AND length(preferred_time) > 0
  AND total_aed >= 0
);