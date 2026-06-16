-- InvestingGeorgia — core schema
-- Run via Supabase CLI: supabase db push
-- Or paste into Supabase SQL Editor

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

CREATE TYPE public.city AS ENUM ('batumi', 'tbilisi');

CREATE TYPE public.property_type AS ENUM (
  'apartment',
  'penthouse',
  'studio',
  'villa',
  'commercial'
);

-- ---------------------------------------------------------------------------
-- properties
-- ---------------------------------------------------------------------------

CREATE TABLE public.properties (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  city            public.city NOT NULL,
  district        TEXT NOT NULL,
  property_type   public.property_type NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  price           NUMERIC(12, 2) NOT NULL CHECK (price > 0),
  bedrooms        SMALLINT NOT NULL DEFAULT 0 CHECK (bedrooms >= 0),
  bathrooms       SMALLINT NOT NULL DEFAULT 1 CHECK (bathrooms >= 0),
  square_meters   NUMERIC(8, 2) NOT NULL CHECK (square_meters > 0),
  completion_date DATE,
  featured        BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX properties_city_idx ON public.properties (city);
CREATE INDEX properties_property_type_idx ON public.properties (property_type);
CREATE INDEX properties_featured_idx ON public.properties (featured) WHERE featured = true;
CREATE INDEX properties_price_idx ON public.properties (price);
CREATE INDEX properties_created_at_idx ON public.properties (created_at DESC);

COMMENT ON TABLE public.properties IS 'Investment properties in Batumi and Tbilisi';
COMMENT ON COLUMN public.properties.price IS 'Listing price in USD';
COMMENT ON COLUMN public.properties.completion_date IS 'Expected or actual completion/delivery date';

-- ---------------------------------------------------------------------------
-- property_images
-- ---------------------------------------------------------------------------

CREATE TABLE public.property_images (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id    UUID NOT NULL REFERENCES public.properties (id) ON DELETE CASCADE,
  image_url      TEXT NOT NULL,
  display_order  SMALLINT NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (property_id, display_order)
);

CREATE INDEX property_images_property_id_idx ON public.property_images (property_id);
CREATE INDEX property_images_display_order_idx ON public.property_images (property_id, display_order);

COMMENT ON TABLE public.property_images IS 'Ordered gallery images for each property';

-- ---------------------------------------------------------------------------
-- leads
-- ---------------------------------------------------------------------------

CREATE TABLE public.leads (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name   TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  country     TEXT,
  budget      NUMERIC(12, 2) CHECK (budget IS NULL OR budget > 0),
  message     TEXT,
  property_id UUID REFERENCES public.properties (id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX leads_property_id_idx ON public.leads (property_id);
CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);
CREATE INDEX leads_email_idx ON public.leads (email);

COMMENT ON TABLE public.leads IS 'Inbound investor inquiries from website forms';
COMMENT ON COLUMN public.leads.budget IS 'Investor budget in USD';

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Public read for property catalog
CREATE POLICY "properties_public_read"
  ON public.properties
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "property_images_public_read"
  ON public.property_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Anyone can submit a lead (website contact forms)
CREATE POLICY "leads_public_insert"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Admin writes use service_role (bypasses RLS) or add authenticated policies later

-- ---------------------------------------------------------------------------
-- Helper view: properties with primary image
-- ---------------------------------------------------------------------------

CREATE OR REPLACE VIEW public.properties_with_cover AS
SELECT
  p.*,
  (
    SELECT pi.image_url
    FROM public.property_images pi
    WHERE pi.property_id = p.id
    ORDER BY pi.display_order ASC
    LIMIT 1
  ) AS cover_image_url
FROM public.properties p;

COMMENT ON VIEW public.properties_with_cover IS 'Properties joined with first gallery image for list views';
