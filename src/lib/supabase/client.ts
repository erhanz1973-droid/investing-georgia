import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient<Database>(url, key);
}

/** Singleton for client components — returns null in mock-data mode */
export const supabase = createSupabaseBrowserClient();
