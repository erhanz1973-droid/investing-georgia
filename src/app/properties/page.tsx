import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { PropertyGrid } from "@/components/properties/PropertyGrid";
import { Section, SectionHeader } from "@/components/ui/Section";
import { filterProperties } from "@/data/properties";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Investment Properties",
  description:
    "Browse premium apartments and investment properties in Batumi and Tbilisi, Georgia. Filter by city, price, and property type.",
};

interface PropertiesPageProps {
  searchParams: Promise<{
    city?: string;
    type?: string;
    minPrice?: string;
    maxPrice?: string;
    bedrooms?: string;
    query?: string;
  }>;
}

export default async function PropertiesPage({
  searchParams,
}: PropertiesPageProps) {
  const params = await searchParams;
  const filtered = filterProperties({
    city: params.city,
    type: params.type,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    bedrooms: params.bedrooms,
    query: params.query,
  });

  return (
    <div className="pt-20">
      <Section cream className="pb-8 pt-12 md:pt-16">
        <SectionHeader
          label="Portfolio"
          title="Investment Properties"
          subtitle="Browse premium apartments and investment opportunities in Batumi and Tbilisi"
        />
        <Suspense fallback={<div className="h-24 animate-pulse rounded-sm bg-gray-200" />}>
          <PropertyFilters />
        </Suspense>
        <PropertyGrid properties={filtered} />
      </Section>
    </div>
  );
}
