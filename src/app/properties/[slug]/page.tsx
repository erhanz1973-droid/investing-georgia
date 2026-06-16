import { PropertyContactForm } from "@/components/properties/PropertyContactForm";
import { PropertyJsonLd } from "@/components/seo/PropertyJsonLd";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getPropertyBySlug, properties } from "@/data/properties";
import {
  formatCity,
  formatPrice,
  formatPropertyType,
  whatsappUrl,
} from "@/lib/utils/format";
import {
  Bath,
  Bed,
  Building,
  Layers,
  MapPin,
  Maximize,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };

  return {
    title: property.title,
    description: property.shortDescription,
    openGraph: {
      title: property.title,
      description: property.shortDescription,
      images: [{ url: property.images[0] }],
    },
  };
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  return (
    <div className="pt-20">
      <PropertyJsonLd
        property={property}
        url={`${siteConfig.url}/properties/${property.slug}`}
      />
      <Container className="py-8 md:py-12">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge variant="gold">{formatCity(property.city)}</Badge>
          <Badge variant="muted">{formatPropertyType(property.type)}</Badge>
          {property.status !== "available" && (
            <Badge variant="muted">{property.status}</Badge>
          )}
        </div>

        <h1 className="font-display text-3xl font-medium text-navy md:text-4xl lg:text-5xl">
          {property.title}
        </h1>
        <p className="mt-2 flex items-center gap-2 text-muted">
          <MapPin size={16} />
          {property.district}, {formatCity(property.city)}, Georgia
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PropertyGallery property={property} />

            <div className="mt-10">
              <h2 className="font-display text-2xl font-medium text-navy">
                Description
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                {property.description}
              </p>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-medium text-navy">
                Amenities
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {property.amenities.map((a) => (
                  <Badge key={a} variant="gold">
                    {a}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-medium text-navy">
                Features
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {property.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-medium text-navy">
                Location
              </h2>
              <p className="mt-2 text-sm text-muted">
                {property.district}, {formatCity(property.city)} — Georgia
              </p>
              <div className="mt-4 flex aspect-[16/7] items-center justify-center rounded-sm bg-cream text-sm text-muted">
                {/* Future: Google Maps embed */}
                Map integration coming soon — {property.coordinates.lat},{" "}
                {property.coordinates.lng}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-sm bg-navy p-6 text-white">
                <p className="font-display text-3xl font-medium text-gold">
                  {formatPrice(property.priceUsd)}
                </p>
                <p className="mt-1 text-sm text-white/60">
                  {formatPrice(property.pricePerSqmUsd)} / m²
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Maximize size={16} className="text-gold" />
                    {property.areaSqm} m²
                  </div>
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2 text-sm">
                      <Bed size={16} className="text-gold" />
                      {property.bedrooms} Beds
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm">
                    <Bath size={16} className="text-gold" />
                    {property.bathrooms} Baths
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Layers size={16} className="text-gold" />
                    Floor {property.floor}/{property.totalFloors}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Building size={16} className="text-gold" />
                    Built {property.yearBuilt}
                  </div>
                </div>
              </div>

              <div className="rounded-sm border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-medium text-navy">
                  Investment Overview
                </h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted">
                      <TrendingUp size={16} />
                      Expected ROI
                    </span>
                    <span className="font-semibold text-navy">
                      ~{property.roiPercent}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Rental Yield</span>
                    <span className="font-semibold text-navy">
                      ~{property.rentalYieldPercent}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Annual Income Est.</span>
                    <span className="font-semibold text-navy">
                      {formatPrice(
                        Math.round(
                          (property.priceUsd * property.rentalYieldPercent) /
                            100,
                        ),
                      )}
                    </span>
                  </div>
                </div>

                <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-gold">
                  Highlights
                </h4>
                <ul className="mt-3 space-y-2">
                  {property.investmentHighlights.map((h) => (
                    <li key={h} className="text-sm text-muted">
                      • {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm bg-cream p-6">
                <h3 className="font-display text-lg font-medium text-navy">
                  Inquire About This Property
                </h3>
                <div className="mt-4">
                  <PropertyContactForm propertyTitle={property.title} />
                </div>
              </div>

              <a
                href={whatsappUrl(
                  `Hello, I'm interested in "${property.title}" (${formatPrice(property.priceUsd)}). Please send me more details.`,
                )}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#25D366] py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#20bd5a]"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
