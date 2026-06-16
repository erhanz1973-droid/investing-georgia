import type { Property } from "@/types/property";
import { formatCity, formatPrice, formatPropertyType } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Bath, Bed, Maximize, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

export function PropertyCard({ property, priority }: PropertyCardProps) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block overflow-hidden rounded-sm bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge variant="gold">{formatCity(property.city)}</Badge>
          {property.status === "reserved" && (
            <Badge variant="muted">Reserved</Badge>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="font-display text-2xl font-medium text-white">
            {formatPrice(property.priceUsd)}
          </p>
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-gold">
          {formatPropertyType(property.type)}
        </p>
        <h3 className="mt-1 font-display text-lg font-medium text-navy transition-colors group-hover:text-gold">
          {property.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin size={14} />
          {property.district}, {formatCity(property.city)}
        </p>

        <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-4 text-sm text-muted">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bed size={16} />
              {property.bedrooms}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Bath size={16} />
            {property.bathrooms}
          </span>
          <span className="flex items-center gap-1">
            <Maximize size={16} />
            {property.areaSqm} m²
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">
            ROI ~{property.roiPercent}%
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gold">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
