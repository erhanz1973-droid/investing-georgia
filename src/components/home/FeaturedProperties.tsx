import { PropertyCard } from "@/components/properties/PropertyCard";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import type { Property } from "@/types/property";
import { ArrowRight } from "lucide-react";

interface FeaturedPropertiesProps {
  properties: Property[];
}

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  return (
    <Section cream id="featured">
      <SectionHeader
        label="Portfolio"
        title="Featured Properties"
        subtitle="Handpicked investment opportunities with proven returns in Batumi and Tbilisi"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property, i) => (
          <PropertyCard key={property.id} property={property} priority={i < 2} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button href="/properties" variant="secondary">
          View All Properties
          <ArrowRight size={16} />
        </Button>
      </div>
    </Section>
  );
}
