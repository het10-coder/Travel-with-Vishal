-- ============================================================================
-- Travel with Vishal — Supabase Backend Schema & Row Level Security Policies
-- Project Ref: zfcqcnnbzxqaejjjmyzt
--
-- Run this script once in:
--   Supabase Dashboard -> SQL Editor -> New Query -> Run
-- OR via CLI:
--   supabase link --project-ref zfcqcnnbzxqaejjjmyzt
--   supabase db push
-- ============================================================================

-- 1. VEHICLES (Public read-only catalog)
create table if not exists public.vehicles (
  id text primary key,
  name text not null,
  category text not null check (category in ('sedan', 'mpv', 'van')),
  category_label text not null,
  seating integer not null check (seating > 0 and seating <= 30),
  rate_per_km integer not null check (rate_per_km > 0),
  image_url text not null,
  featured boolean not null default false,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.vehicles enable row level security;

drop policy if exists "vehicles_public_read" on public.vehicles;
create policy "vehicles_public_read"
  on public.vehicles
  for select
  to anon, authenticated
  using (active = true);

-- 2. FIXED FARES (Airport transfers & Local Duty 8h / 80km)
create table if not exists public.fixed_fares (
  id text primary key,
  route_group text not null check (route_group in ('mumbai-airport', 'surat-airport', 'local-duty')),
  route_title text not null,
  vehicle_label text not null,
  fare_inr integer not null check (fare_inr > 0),
  notes text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.fixed_fares enable row level security;

drop policy if exists "fixed_fares_public_read" on public.fixed_fares;
create policy "fixed_fares_public_read"
  on public.fixed_fares
  for select
  to anon, authenticated
  using (active = true);

-- 3. TESTIMONIALS (Public reads ONLY approved reviews)
create table if not exists public.testimonials (
  id text primary key default gen_random_uuid()::text,
  name text not null check (char_length(trim(name)) >= 2),
  route text not null check (char_length(trim(route)) >= 2),
  quote text not null check (char_length(trim(quote)) >= 5),
  rating integer not null default 5 check (rating between 1 and 5),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_testimonials_approved_created
  on public.testimonials (approved, created_at desc);

alter table public.testimonials enable row level security;

drop policy if exists "testimonials_public_read_approved" on public.testimonials;
create policy "testimonials_public_read_approved"
  on public.testimonials
  for select
  to anon, authenticated
  using (approved = true);

-- 4. BOOKING ENQUIRIES (Public INSERT-ONLY — customer PII is never publicly readable)
create table if not exists public.booking_enquiries (
  id uuid primary key default gen_random_uuid(),
  trip_type text not null check (trip_type in ('One-way', 'Round trip')),
  pickup_location text not null check (char_length(trim(pickup_location)) >= 2),
  destination text not null check (char_length(trim(destination)) >= 2),
  travel_date date not null,
  pickup_time text not null,
  passengers integer not null check (passengers between 1 and 17),
  vehicle_id text not null references public.vehicles(id) on update cascade,
  vehicle_name text not null,
  rate_per_km integer not null check (rate_per_km > 0),
  customer_name text not null check (char_length(trim(customer_name)) >= 2),
  customer_mobile text not null check (char_length(regexp_replace(customer_mobile, '\D', '', 'g')) between 10 and 13),
  notes text,
  fixed_fare_hint text,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists idx_booking_enquiries_created_at
  on public.booking_enquiries (created_at desc);

create index if not exists idx_booking_enquiries_status
  on public.booking_enquiries (status);

create index if not exists idx_booking_enquiries_vehicle_id
  on public.booking_enquiries (vehicle_id);

alter table public.booking_enquiries enable row level security;

-- Allow visitors to submit a new enquiry ONLY with default status = 'new'
drop policy if exists "booking_enquiries_public_insert" on public.booking_enquiries;
create policy "booking_enquiries_public_insert"
  on public.booking_enquiries
  for insert
  to anon, authenticated
  with check (status = 'new');

-- No SELECT / UPDATE / DELETE policies for anon or public authenticated users.
-- Read/manage enquiries via Supabase Dashboard (Table Editor) or authenticated admin/service backend.

-- 5. EXPLICIT DATA API GRANTS (Least Privilege)
grant usage on schema public to anon, authenticated;

revoke all on public.vehicles from anon, authenticated;
grant select on public.vehicles to anon, authenticated;

revoke all on public.fixed_fares from anon, authenticated;
grant select on public.fixed_fares to anon, authenticated;

revoke all on public.testimonials from anon, authenticated;
grant select on public.testimonials to anon, authenticated;

revoke all on public.booking_enquiries from anon, authenticated;
grant insert on public.booking_enquiries to anon, authenticated;

-- 6. SEED DATA — EXACT PUBLISHED VEHICLES, FARES & CLIENT REVIEWS
insert into public.vehicles (id, name, category, category_label, seating, rate_per_km, image_url, featured, sort_order)
values
  ('swift-dzire', 'Swift Dzire', 'sedan', 'Compact Sedan', 4, 11, '/images/swift-dzire.jpg', false, 1),
  ('hyundai-aura', 'Hyundai Aura', 'sedan', 'Executive Sedan', 4, 12, '/images/hyundai-aura.jpg?v=2', false, 2),
  ('maruti-ertiga', 'Ertiga', 'mpv', 'Family MPV', 6, 13, '/images/maruti-ertiga.jpg?v=2', true, 3),
  ('innova-crysta', 'Innova Crysta', 'mpv', 'Luxury MPV', 6, 20, '/images/innova-crysta.jpg', true, 4),
  ('force-urbania', 'Urbania', 'van', 'Executive Van', 17, 35, '/images/force-urbania.jpg', true, 5),
  ('force-traveller', 'Tempo Traveller', 'van', 'Group Coach', 17, 30, '/images/force-traveller.jpg', false, 6)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  category_label = excluded.category_label,
  seating = excluded.seating,
  rate_per_km = excluded.rate_per_km,
  image_url = excluded.image_url,
  featured = excluded.featured,
  sort_order = excluded.sort_order;

insert into public.fixed_fares (id, route_group, route_title, vehicle_label, fare_inr, notes, sort_order)
values
  ('mumbai-sedan', 'mumbai-airport', 'Silvassa / Vapi ↔ Mumbai Airport', 'Swift Dzire / Hyundai Aura', 2500, 'Same rate both ways. Drop includes toll & driver; pickup parking extra.', 1),
  ('mumbai-ertiga', 'mumbai-airport', 'Silvassa / Vapi ↔ Mumbai Airport', 'Ertiga', 3500, 'Same rate both ways. Drop includes toll & driver; pickup parking extra.', 2),
  ('mumbai-crysta', 'mumbai-airport', 'Silvassa / Vapi ↔ Mumbai Airport', 'Innova Crysta', 6500, 'Same rate both ways. Drop includes toll & driver; pickup parking extra.', 3),
  ('surat-sedan', 'surat-airport', 'Silvassa / Vapi ↔ Surat Airport', 'Swift Dzire / Hyundai Aura', 2500, 'Same rate both ways. Drop includes toll & driver; pickup parking extra.', 4),
  ('surat-ertiga', 'surat-airport', 'Silvassa / Vapi ↔ Surat Airport', 'Ertiga', 3500, 'Same rate both ways. Drop includes toll & driver; pickup parking extra.', 5),
  ('surat-crysta', 'surat-airport', 'Silvassa / Vapi ↔ Surat Airport', 'Innova Crysta', 6000, 'Same rate both ways. Drop includes toll & driver; pickup parking extra.', 6),
  ('local-sedan', 'local-duty', 'Local Duty (8 Hours / 80 KM)', 'Swift Dzire / Hyundai Aura', 2000, '8 Hours / 80 KM package', 7),
  ('local-ertiga', 'local-duty', 'Local Duty (8 Hours / 80 KM)', 'Ertiga', 2500, '8 Hours / 80 KM package', 8),
  ('local-crysta', 'local-duty', 'Local Duty (8 Hours / 80 KM)', 'Innova Crysta', 3500, '8 Hours / 80 KM package', 9)
on conflict (id) do update set
  route_group = excluded.route_group,
  route_title = excluded.route_title,
  vehicle_label = excluded.vehicle_label,
  fare_inr = excluded.fare_inr,
  notes = excluded.notes,
  sort_order = excluded.sort_order;

insert into public.testimonials (id, name, route, quote, rating, approved)
values
  ('rahul-mehta', 'Rahul Mehta', 'Mumbai', 'Excellent service! The car was clean and comfortable, and the driver was very professional. Pickup was perfectly on time. Highly recommended!', 5, true),
  ('priya-shah', 'Priya Shah', 'Surat', 'Had a wonderful experience with Travel with Vishal! Affordable fares, smooth journey and great hospitality. Will definitely book again!', 5, true)
on conflict (id) do update set
  name = excluded.name,
  route = excluded.route,
  quote = excluded.quote,
  rating = excluded.rating,
  approved = excluded.approved;
