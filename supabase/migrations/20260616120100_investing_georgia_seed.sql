-- Seed data from mock catalog (optional — run after schema migration)

INSERT INTO public.properties (
  title, slug, city, district, property_type, description, price,
  bedrooms, bathrooms, square_meters, completion_date, featured
) VALUES
(
  'Orbi Tower Sea View Residence',
  'orbi-tower-sea-view-batumi',
  'batumi',
  'New Boulevard',
  'apartment',
  'Premium sea-view apartment in Batumi''s iconic Orbi Tower with hotel-style amenities. Fully furnished with panoramic Black Sea views.',
  89000, 1, 1, 50, '2022-06-01', true
),
(
  'Batumi Marina Penthouse',
  'batumi-marina-penthouse',
  'batumi',
  'Port District',
  'penthouse',
  'Exclusive penthouse with wraparound terrace overlooking the marina and Black Sea. Premium Italian finishes.',
  285000, 3, 2, 100, '2023-09-01', true
),
(
  'Old Town Heritage Studio',
  'old-town-batumi-studio',
  'batumi',
  'Old Town',
  'studio',
  'Charming studio in Batumi''s historic Old Town, steps from restaurants and nightlife.',
  52000, 0, 1, 30, '2019-03-01', false
),
(
  'Vake Luxury Apartment',
  'vake-luxury-apartment-tbilisi',
  'tbilisi',
  'Vake',
  'apartment',
  'Sophisticated two-bedroom in Tbilisi''s most prestigious residential district with park views.',
  195000, 2, 2, 80, '2021-11-01', true
),
(
  'Saburtalo Investment Apartment',
  'saburtalo-investment-apartment',
  'tbilisi',
  'Saburtalo',
  'apartment',
  'Modern two-bedroom near Tbilisi State University with strong rental demand.',
  118000, 2, 1, 60, '2020-07-01', false
),
(
  'Mtatsminda Panorama Villa',
  'mtatsminda-panorama-villa',
  'tbilisi',
  'Mtatsminda',
  'villa',
  'Stunning villa with panoramic Tbilisi skyline views from Mtatsminda hillside.',
  420000, 4, 3, 160, '2022-04-01', true
),
(
  'Boulevard Commercial Unit',
  'batumi-boulevard-commercial',
  'batumi',
  'Boulevard',
  'commercial',
  'Prime ground-floor commercial space on Batumi''s main tourist boulevard.',
  165000, 0, 1, 50, '2021-05-01', false
),
(
  'Vera Designer Apartment',
  'vera-designer-apartment',
  'tbilisi',
  'Vera',
  'apartment',
  'Designer-renovated apartment in Tbilisi''s trendy Vera district.',
  158000, 2, 1, 70, '2018-12-01', false
);

-- Images (display_order 0 = cover)
INSERT INTO public.property_images (property_id, image_url, display_order)
SELECT p.id, img.url, img.ord
FROM public.properties p
JOIN (
  VALUES
    ('orbi-tower-sea-view-batumi', '/images/properties/orbi-tower-sea-view-batumi-1.jpg', 0),
    ('orbi-tower-sea-view-batumi', '/images/properties/orbi-tower-sea-view-batumi-2.jpg', 1),
    ('orbi-tower-sea-view-batumi', '/images/properties/orbi-tower-sea-view-batumi-3.jpg', 2),
    ('batumi-marina-penthouse', '/images/properties/batumi-marina-penthouse-1.jpg', 0),
    ('batumi-marina-penthouse', '/images/properties/batumi-marina-penthouse-2.jpg', 1),
    ('batumi-marina-penthouse', '/images/properties/batumi-marina-penthouse-3.jpg', 2),
    ('old-town-batumi-studio', '/images/properties/old-town-batumi-studio-1.jpg', 0),
    ('old-town-batumi-studio', '/images/properties/old-town-batumi-studio-2.jpg', 1),
    ('vake-luxury-apartment-tbilisi', '/images/properties/vake-luxury-apartment-tbilisi-1.jpg', 0),
    ('vake-luxury-apartment-tbilisi', '/images/properties/vake-luxury-apartment-tbilisi-2.jpg', 1),
    ('vake-luxury-apartment-tbilisi', '/images/properties/vake-luxury-apartment-tbilisi-3.jpg', 2),
    ('saburtalo-investment-apartment', '/images/properties/saburtalo-investment-apartment-1.jpg', 0),
    ('saburtalo-investment-apartment', '/images/properties/saburtalo-investment-apartment-2.jpg', 1),
    ('mtatsminda-panorama-villa', '/images/properties/mtatsminda-panorama-villa-1.jpg', 0),
    ('mtatsminda-panorama-villa', '/images/properties/mtatsminda-panorama-villa-2.jpg', 1),
    ('mtatsminda-panorama-villa', '/images/properties/mtatsminda-panorama-villa-3.jpg', 2),
    ('batumi-boulevard-commercial', '/images/properties/batumi-boulevard-commercial-1.jpg', 0),
    ('batumi-boulevard-commercial', '/images/properties/batumi-boulevard-commercial-2.jpg', 1),
    ('vera-designer-apartment', '/images/properties/vera-designer-apartment-1.jpg', 0),
    ('vera-designer-apartment', '/images/properties/vera-designer-apartment-2.jpg', 1)
) AS img(slug, url, ord) ON p.slug = img.slug;
