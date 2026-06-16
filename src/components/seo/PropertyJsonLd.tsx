import { siteConfig } from "@/config/site";
import type { Property } from "@/types/property";

interface PropertyJsonLdProps {
  property: Property;
  url: string;
}

export function PropertyJsonLd({ property, url }: PropertyJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.shortDescription || property.description,
    url,
    image: property.images.map((img) =>
      img.startsWith("http") ? img : `${siteConfig.url}${img}`,
    ),
    datePosted: new Date().toISOString(),
    offers: {
      "@type": "Offer",
      price: property.priceUsd,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: property.district,
      addressRegion: property.city,
      addressCountry: "GE",
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.areaSqm,
      unitCode: "MTK",
    },
    numberOfRooms: property.bedrooms > 0 ? property.bedrooms : undefined,
    numberOfBathroomsTotal: property.bathrooms,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
