CREATE TABLE IF NOT EXISTS public.site_settings (
  id text PRIMARY KEY,
  brand_name text NOT NULL,
  website_url text NOT NULL,
  email text NOT NULL,
  call_phone text NOT NULL,
  whatsapp_phone text NOT NULL,
  instagram_url text,
  service_areas text[] NOT NULL DEFAULT ARRAY['Vapi, Gujarat', 'Silvassa, Dadra and Nagar Haveli', 'Mumbai Airport', 'Surat Airport'],
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.site_settings FROM anon, authenticated;
GRANT SELECT ON public.site_settings TO anon, authenticated;

DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO public.site_settings (
  id, brand_name, website_url, email, call_phone, whatsapp_phone, instagram_url, service_areas
) VALUES (
  'primary',
  'Travel with Vishal',
  'https://travelwithvishal62.com/',
  'travelwithvishal62@gmail.com',
  '+91 90166 01504',
  '+91 99242 90217',
  'https://www.instagram.com/travelwithvishal62?jplx=MXFlM3Jlc2xkMDBjMw==',
  ARRAY['Vapi, Gujarat', 'Silvassa, Dadra and Nagar Haveli', 'Mumbai Airport', 'Surat Airport']
)
ON CONFLICT (id) DO UPDATE SET
  brand_name = EXCLUDED.brand_name,
  website_url = EXCLUDED.website_url,
  email = EXCLUDED.email,
  call_phone = EXCLUDED.call_phone,
  whatsapp_phone = EXCLUDED.whatsapp_phone,
  instagram_url = EXCLUDED.instagram_url,
  service_areas = EXCLUDED.service_areas,
  updated_at = now();
