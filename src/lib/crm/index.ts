import { createLead as createSupabaseLead } from "@/lib/supabase/queries/leads";
import type { CreateLeadInput } from "@/types/database";
import type { LeadRow } from "@/lib/supabase/types";

export type { CreateLeadInput };

export interface LeadResult {
  success: boolean;
  id?: string;
  error?: string;
}

/**
 * Capture a lead — persists to Supabase when configured,
 * otherwise logs locally (mock mode).
 */
export async function captureLead(input: CreateLeadInput): Promise<LeadResult> {
  try {
    const row: LeadRow = await createSupabaseLead(input);
    return { success: true, id: row.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";

    if (message.includes("Supabase not configured")) {
      console.info("[CRM] Lead captured (mock):", input);
      return { success: true, id: `mock_${Date.now()}` };
    }

    return { success: false, error: message };
  }
}
