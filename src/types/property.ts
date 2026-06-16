export type City = "batumi" | "tbilisi";

export type PropertyType =
  | "apartment"
  | "penthouse"
  | "studio"
  | "villa"
  | "commercial";

export type PropertyStatus = "available" | "reserved" | "sold";

export interface Property {
  id: string;
  slug: string;
  title: string;
  city: City;
  district: string;
  type: PropertyType;
  status: PropertyStatus;
  priceUsd: number;
  pricePerSqmUsd: number;
  areaSqm: number;
  bedrooms: number;
  bathrooms: number;
  floor: number;
  totalFloors: number;
  yearBuilt: number;
  description: string;
  shortDescription: string;
  images: string[];
  amenities: string[];
  features: string[];
  roiPercent: number;
  rentalYieldPercent: number;
  featured: boolean;
  coordinates: { lat: number; lng: number };
  investmentHighlights: string[];
}

export interface PropertyFilters {
  city?: City | "all";
  type?: PropertyType | "all";
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number | "all";
  query?: string;
}
