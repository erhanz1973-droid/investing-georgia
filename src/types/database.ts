import type {
  City,
  LeadInsert,
  LeadRow,
  PropertyImageInsert,
  PropertyImageRow,
  PropertyInsert,
  PropertyRow,
  PropertyType,
  PropertyUpdate,
  PropertyWithImages,
} from "@/lib/supabase/types";

export type {
  City,
  LeadInsert,
  LeadRow,
  PropertyImageInsert,
  PropertyImageRow,
  PropertyInsert,
  PropertyRow,
  PropertyType,
  PropertyUpdate,
  PropertyWithImages,
};

export interface PropertyFiltersQuery {
  city?: City | "all";
  propertyType?: PropertyType | "all";
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  featured?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
}

export interface CreateLeadInput {
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  budget?: number;
  message?: string;
  propertyId?: string;
  source?: string;
  inquiryContext?: string;
}

export interface CreatePropertyInput {
  title: string;
  slug: string;
  city: City;
  district: string;
  propertyType: PropertyType;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  completionDate?: string | null;
  featured?: boolean;
  images?: { imageUrl: string; displayOrder: number }[];
}
