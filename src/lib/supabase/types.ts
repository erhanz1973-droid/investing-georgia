export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type City = "batumi" | "tbilisi";

export type PropertyType =
  | "apartment"
  | "penthouse"
  | "studio"
  | "villa"
  | "commercial";

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: {
          id: string;
          title: string;
          slug: string;
          city: City;
          district: string;
          property_type: PropertyType;
          description: string;
          price: number;
          bedrooms: number;
          bathrooms: number;
          square_meters: number;
          completion_date: string | null;
          featured: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          city: City;
          district: string;
          property_type: PropertyType;
          description?: string;
          price: number;
          bedrooms?: number;
          bathrooms?: number;
          square_meters: number;
          completion_date?: string | null;
          featured?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          city?: City;
          district?: string;
          property_type?: PropertyType;
          description?: string;
          price?: number;
          bedrooms?: number;
          bathrooms?: number;
          square_meters?: number;
          completion_date?: string | null;
          featured?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      property_images: {
        Row: {
          id: string;
          property_id: string;
          image_url: string;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          image_url: string;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          image_url?: string;
          display_order?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "property_images_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
      leads: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          country: string | null;
          budget: number | null;
          message: string | null;
          property_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          email: string;
          phone?: string | null;
          country?: string | null;
          budget?: number | null;
          message?: string | null;
          property_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          phone?: string | null;
          country?: string | null;
          budget?: number | null;
          message?: string | null;
          property_id?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "leads_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      properties_with_cover: {
        Row: Database["public"]["Tables"]["properties"]["Row"] & {
          cover_image_url: string | null;
        };
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: {
      city: City;
      property_type: PropertyType;
    };
    CompositeTypes: Record<string, never>;
  };
}

// Convenience aliases
export type PropertyRow = Database["public"]["Tables"]["properties"]["Row"];
export type PropertyInsert = Database["public"]["Tables"]["properties"]["Insert"];
export type PropertyUpdate = Database["public"]["Tables"]["properties"]["Update"];

export type PropertyImageRow =
  Database["public"]["Tables"]["property_images"]["Row"];
export type PropertyImageInsert =
  Database["public"]["Tables"]["property_images"]["Insert"];
export type PropertyImageUpdate =
  Database["public"]["Tables"]["property_images"]["Update"];

export type LeadRow = Database["public"]["Tables"]["leads"]["Row"];
export type LeadInsert = Database["public"]["Tables"]["leads"]["Insert"];
export type LeadUpdate = Database["public"]["Tables"]["leads"]["Update"];

export type PropertyWithCoverRow =
  Database["public"]["Views"]["properties_with_cover"]["Row"];

/** Property row with nested images — returned by query helpers */
export interface PropertyWithImages extends PropertyRow {
  property_images: PropertyImageRow[];
}
