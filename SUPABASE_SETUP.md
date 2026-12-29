# Supabase Setup — Travel with Vishal

Project Ref: `zfcqcnnbzxqaejjjmyzt`  
Project URL: `https://zfcqcnnbzxqaejjjmyzt.supabase.co`

The frontend is already wired to save every **Reserve Your Ride** booking enquiry to `public.booking_enquiries` (while still opening WhatsApp **`+91 99242 90217`** immediately) and load approved 5-star reviews from `public.testimonials`.

## Step 1 — Create Tables & RLS Policies

### Option A: Supabase Dashboard SQL Editor (Fastest — 30 seconds)
1. Open your Supabase project (`zfcqcnnbzxqaejjjmyzt`) → **SQL Editor** → **New Query**.
2. Paste the entire contents of [`supabase/migrations/20261229173000_init_travel_with_vishal.sql`](./supabase/migrations/20261229173000_init_travel_with_vishal.sql).
3. Click **Run**.

### Option B: Supabase CLI
```bash
supabase login
supabase link --project-ref zfcqcnnbzxqaejjjmyzt
supabase db push
```

## Step 2 — Verify Security & Tables
After running the migration, check **Table Editor** — you should see:
- `vehicles` — all 6 AC vehicles & per-km rates (public read-only)
- `fixed_fares` — Mumbai Airport, Surat Airport & Local Duty 8h/80km packages (public read-only)
- `testimonials` — seeded with Rahul Mehta (Mumbai) & Priya Shah (Surat), public read only where `approved = true`
- `booking_enquiries` — **public INSERT only** (customer names & mobile numbers are **not** publicly readable; view them privately in Supabase Dashboard → Table Editor)

## Notes
- `.env.local` holds `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (already gitignored in `.gitignore`).
- **Never** commit or paste a `service_role` / `sb_secret_*` key or database password into frontend files.
