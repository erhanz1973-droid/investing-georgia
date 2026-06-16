"use server";

import { captureLead } from "@/lib/crm";
import type { CreateLeadInput } from "@/types/database";

export async function submitLeadAction(
  input: CreateLeadInput,
): Promise<{ success: boolean; error?: string }> {
  if (!input.fullName?.trim() || !input.email?.trim()) {
    return { success: false, error: "Name and email are required." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email)) {
    return { success: false, error: "Invalid email address." };
  }

  const result = await captureLead(input);
  return { success: result.success, error: result.error };
}
