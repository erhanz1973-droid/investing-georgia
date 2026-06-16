import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  PropertyInsert,
  PropertyRow,
  PropertyUpdate,
  PropertyWithImages,
} from "@/lib/supabase/types";
import type { CreatePropertyInput, PropertyFiltersQuery } from "@/types/database";

const PROPERTY_SELECT = `
  *,
  property_images (
    id,
    property_id,
    image_url,
    display_order,
    created_at
  )
`;

export async function getProperties(
  filters: PropertyFiltersQuery = {},
): Promise<PropertyWithImages[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return [];

  let query = supabase
    .from("properties")
    .select(PROPERTY_SELECT)
    .order("created_at", { ascending: false });

  if (filters.city && filters.city !== "all") {
    query = query.eq("city", filters.city);
  }
  if (filters.propertyType && filters.propertyType !== "all") {
    query = query.eq("property_type", filters.propertyType);
  }
  if (filters.minPrice != null) {
    query = query.gte("price", filters.minPrice);
  }
  if (filters.maxPrice != null) {
    query = query.lte("price", filters.maxPrice);
  }
  if (filters.bedrooms != null) {
    query = query.eq("bedrooms", filters.bedrooms);
  }
  if (filters.featured === true) {
    query = query.eq("featured", true);
  }
  if (filters.search?.trim()) {
    const q = filters.search.trim().replace(/,/g, " ");
    query = query.or(
      `title.ilike.%${q}%,district.ilike.%${q}%,description.ilike.%${q}%`,
    );
  }
  if (filters.limit != null) {
    query = query.limit(filters.limit);
  }
  if (filters.offset != null) {
    query = query.range(filters.offset, filters.offset + (filters.limit ?? 20) - 1);
  }

  const { data, error } = await query;
  if (error) throw new Error(`getProperties: ${error.message}`);
  return (data ?? []) as PropertyWithImages[];
}

export async function getFeaturedProperties(
  limit = 6,
): Promise<PropertyWithImages[]> {
  return getProperties({ featured: true, limit });
}

export async function getPropertyBySlug(
  slug: string,
): Promise<PropertyWithImages | null> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_SELECT)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(`getPropertyBySlug: ${error.message}`);
  return (data as PropertyWithImages | null) ?? null;
}

export async function getPropertyById(
  id: string,
): Promise<PropertyWithImages | null> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("properties")
    .select(PROPERTY_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`getPropertyById: ${error.message}`);
  return (data as PropertyWithImages | null) ?? null;
}

export async function getAllPropertySlugs(): Promise<{ slug: string }[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase.from("properties").select("slug");
  if (error) throw new Error(`getAllPropertySlugs: ${error.message}`);
  return data ?? [];
}

export async function createProperty(
  input: CreatePropertyInput,
): Promise<PropertyRow> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const row: PropertyInsert = {
    title: input.title,
    slug: input.slug,
    city: input.city,
    district: input.district,
    property_type: input.propertyType,
    description: input.description,
    price: input.price,
    bedrooms: input.bedrooms,
    bathrooms: input.bathrooms,
    square_meters: input.squareMeters,
    completion_date: input.completionDate ?? null,
    featured: input.featured ?? false,
  };

  const { data, error } = await supabase
    .from("properties")
    .insert(row)
    .select()
    .single();

  if (error) throw new Error(`createProperty: ${error.message}`);

  if (input.images?.length) {
    const { replacePropertyImages } = await import("./property-images");
    await replacePropertyImages(data.id, input.images);
  }

  return data;
}

export async function updateProperty(
  id: string,
  updates: PropertyUpdate,
): Promise<PropertyRow> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const { data, error } = await supabase
    .from("properties")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(`updateProperty: ${error.message}`);
  return data;
}

export async function deleteProperty(id: string): Promise<void> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const { error } = await supabase.from("properties").delete().eq("id", id);
  if (error) throw new Error(`deleteProperty: ${error.message}`);
}

export async function countProperties(
  filters: Pick<PropertyFiltersQuery, "city" | "propertyType" | "featured"> = {},
): Promise<number> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return 0;

  let query = supabase
    .from("properties")
    .select("id", { count: "exact", head: true });

  if (filters.city && filters.city !== "all") {
    query = query.eq("city", filters.city);
  }
  if (filters.propertyType && filters.propertyType !== "all") {
    query = query.eq("property_type", filters.propertyType);
  }
  if (filters.featured === true) {
    query = query.eq("featured", true);
  }

  const { count, error } = await query;
  if (error) throw new Error(`countProperties: ${error.message}`);
  return count ?? 0;
}
