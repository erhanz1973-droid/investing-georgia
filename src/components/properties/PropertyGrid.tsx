"use client";

import type { Property } from "@/types/property";
import { PropertyCard } from "./PropertyCard";

interface PropertyGridProps {
  properties: Property[];
}

export function PropertyGrid({ properties }: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-2xl text-navy">No properties found</p>
        <p className="mt-2 text-muted">
          Try adjusting your filters to see more results.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property, i) => (
        <PropertyCard key={property.id} property={property} priority={i < 3} />
      ))}
    </div>
  );
}
