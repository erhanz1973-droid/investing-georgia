import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PropertyImageInsert, PropertyImageRow } from "@/lib/supabase/types";

export async function getPropertyImages(
  propertyId: string,
): Promise<PropertyImageRow[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("property_images")
    .select("*")
    .eq("property_id", propertyId)
    .order("display_order", { ascending: true });

  if (error) throw new Error(`getPropertyImages: ${error.message}`);
  return data ?? [];
}

export async function addPropertyImage(
  propertyId: string,
  imageUrl: string,
  displayOrder: number,
): Promise<PropertyImageRow> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const row: PropertyImageInsert = {
    property_id: propertyId,
    image_url: imageUrl,
    display_order: displayOrder,
  };

  const { data, error } = await supabase
    .from("property_images")
    .insert(row)
    .select()
    .single();

  if (error) throw new Error(`addPropertyImage: ${error.message}`);
  return data;
}

export async function replacePropertyImages(
  propertyId: string,
  images: { imageUrl: string; displayOrder: number }[],
): Promise<PropertyImageRow[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const { error: deleteError } = await supabase
    .from("property_images")
    .delete()
    .eq("property_id", propertyId);

  if (deleteError) {
    throw new Error(`replacePropertyImages (delete): ${deleteError.message}`);
  }

  if (images.length === 0) return [];

  const rows: PropertyImageInsert[] = images.map((img) => ({
    property_id: propertyId,
    image_url: img.imageUrl,
    display_order: img.displayOrder,
  }));

  const { data, error } = await supabase
    .from("property_images")
    .insert(rows)
    .select();

  if (error) throw new Error(`replacePropertyImages (insert): ${error.message}`);
  return data ?? [];
}

export async function deletePropertyImage(imageId: string): Promise<void> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const { error } = await supabase
    .from("property_images")
    .delete()
    .eq("id", imageId);

  if (error) throw new Error(`deletePropertyImage: ${error.message}`);
}

export async function reorderPropertyImages(
  propertyId: string,
  orderedImageIds: string[],
): Promise<PropertyImageRow[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const updates = orderedImageIds.map((id, index) =>
    supabase
      .from("property_images")
      .update({ display_order: index })
      .eq("id", id)
      .eq("property_id", propertyId),
  );

  const results = await Promise.all(updates);
  const failed = results.find((r) => r.error);
  if (failed?.error) {
    throw new Error(`reorderPropertyImages: ${failed.error.message}`);
  }

  return getPropertyImages(propertyId);
}
