import type { City } from "./property";

export interface ProjectPaymentPlan {
  label: string;
  details: string;
}

export interface DeveloperProject {
  id: string;
  slug: string;
  name: string;
  city: City;
  district: string;
  status: "pre-sale" | "under-construction" | "ready";
  heroImage: string;
  gallery: string[];
  floorPlans: string[];
  locationMapImage: string;
  locationMapEmbedUrl?: string;
  coordinates: { lat: number; lng: number };
  investmentInformation: {
    startingPriceUsd: number;
    expectedRoiPercent: number;
    rentalYieldPercent: number;
    completionDate: string;
    advantages: string[];
  };
  paymentPlans: ProjectPaymentPlan[];
  brochureNotes: string[];
}

export interface Developer {
  id: string;
  slug: string;
  name: string;
  logo: string;
  headline: string;
  description: string;
  projects: DeveloperProject[];
}
