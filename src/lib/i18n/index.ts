import type { Locale } from "@/config/site";
import en from "./locales/en.json";

export type Dictionary = typeof en;

const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export async function getDictionary(locale: Locale = "en"): Promise<Dictionary> {
  // Future: dynamic import for tr, he, de
  // const mod = await import(`./locales/${locale}.json`);
  return dictionaries[locale] ?? en;
}

export function t(
  dict: Dictionary,
  key: string,
  fallback?: string,
): string {
  const keys = key.split(".");
  let value: unknown = dict;
  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return fallback ?? key;
    }
  }
  return typeof value === "string" ? value : (fallback ?? key);
}
