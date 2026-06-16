export const siteConfig = {
  name: "InvestingGeorgia",
  tagline: "Real Estate & Property — Gurcistan Gayrimenkul Yatirimi",
  description:
    "Batum, Tiflis ve Gonio'da daire ve yatirimlik gayrimenkul satin almak isteyen uluslararasi yatirimcilar icin profesyonel danismanlik platformu.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://investinggeorgia.net",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "995555123456",
  phone: "+995 555 123 456",
  email: "hello@investinggeorgia.net",
  address: "Rustaveli Avenue 12, Tbilisi, Georgia",
  inquiryEmail: process.env.INQUIRY_TO_EMAIL ?? "hello@investinggeorgia.net",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
  searchConsoleVerification:
    process.env.NEXT_PUBLIC_SEARCH_CONSOLE_VERIFICATION ?? "",
  social: {
    instagram: "https://instagram.com/investinggeorgia",
    linkedin: "https://linkedin.com/company/investinggeorgia",
  },
  locales: ["en", "tr", "he", "de"] as const,
  defaultLocale: "tr" as const,
};

export type Locale = (typeof siteConfig.locales)[number];
