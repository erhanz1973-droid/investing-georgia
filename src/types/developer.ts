import type { City } from "./property";

export interface ProjectPaymentPlan {
  label: string;
  details: string;
}

export interface ProjectFile {
  label: string;
  url: string;
}

export interface ProjectVideo {
  label: string;
  url: string;
  poster?: string;
}

export interface DeveloperProject {
  id: string;
  slug: string;
  name: string;
  city: City;
  district: string;
  status: "pre-sale" | "under-construction" | "ready";
  shortDescription?: string;
  officialUrl?: string;
  heroImage: string;
  gallery: string[];
  floorPlans: string[];
  floorPlanDownloads?: ProjectFile[];
  videos?: ProjectVideo[];
  brochures?: ProjectFile[];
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
