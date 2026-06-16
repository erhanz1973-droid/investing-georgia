import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import type { LeadInsert, LeadRow } from "@/lib/supabase/types";
import type { CreateLeadInput } from "@/types/database";

function getLeadsClient() {
  return createSupabaseAdminClient() ?? createSupabaseServerClient();
}

export async function createLead(input: CreateLeadInput): Promise<LeadRow> {
  const supabase = createSupabaseServerClient();
  if (!supabase) throw new Error("Supabase not configured");

  const row: LeadInsert = {
    full_name: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone?.trim() || null,
    country: input.country?.trim() || null,
    budget: input.budget ?? null,
    message:
      [input.message?.trim(), input.inquiryContext?.trim()]
        .filter(Boolean)
        .join("\n\n") || null,
    property_id: input.propertyId ?? null,
  };

  const { data, error } = await supabase
    .from("leads")
    .insert(row)
    .select()
    .single();

  if (error) throw new Error(`createLead: ${error.message}`);
  return data;
}

export async function getLeads(options?: {
  propertyId?: string;
  limit?: number;
  offset?: number;
}): Promise<LeadRow[]> {
  const supabase = getLeadsClient();
  if (!supabase) return [];

  let query = supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (options?.propertyId) {
    query = query.eq("property_id", options.propertyId);
  }
  if (options?.limit != null) {
    const offset = options.offset ?? 0;
    query = query.range(offset, offset + options.limit - 1);
  }

  const { data, error } = await query;
  if (error) throw new Error(`getLeads: ${error.message}`);
  return data ?? [];
}

export async function getLeadById(id: string): Promise<LeadRow | null> {
  const supabase = getLeadsClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`getLeadById: ${error.message}`);
  return data;
}

export async function getLeadsForProperty(
  propertyId: string,
): Promise<LeadRow[]> {
  return getLeads({ propertyId });
}

export async function countLeads(): Promise<number> {
  const supabase = getLeadsClient();
  if (!supabase) return 0;

  const { count, error } = await supabase
    .from("leads")
    .select("id", { count: "exact", head: true });

  if (error) throw new Error(`countLeads: ${error.message}`);
  return count ?? 0;
}
