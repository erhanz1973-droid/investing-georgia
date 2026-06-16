import type { PropertyWithImages } from "@/lib/supabase/types";
import type { Property } from "@/types/property";
import type { City, PropertyType } from "@/lib/supabase/types";

/** Map Supabase row (+ images) → frontend Property shape */
export function mapPropertyRowToProperty(row: PropertyWithImages): Property {
  const images = [...row.property_images]
    .sort((a, b) => a.display_order - b.display_order)
    .map((img) => img.image_url);

  const price = Number(row.price);
  const areaSqm = Number(row.square_meters);

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    city: row.city as City,
    district: row.district,
    type: row.property_type as PropertyType,
    status: "available",
    priceUsd: price,
    pricePerSqmUsd: areaSqm > 0 ? Math.round(price / areaSqm) : 0,
    areaSqm,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    floor: 0,
    totalFloors: 0,
    yearBuilt: row.completion_date
      ? new Date(row.completion_date).getFullYear()
      : new Date().getFullYear(),
    description: row.description,
    shortDescription: row.description.slice(0, 160),
    images: images.length > 0 ? images : ["/images/properties/placeholder.jpg"],
    amenities: [],
    features: [],
    roiPercent: 0,
    rentalYieldPercent: 0,
    featured: row.featured,
    coordinates: { lat: 0, lng: 0 },
    investmentHighlights: [],
  };
}
