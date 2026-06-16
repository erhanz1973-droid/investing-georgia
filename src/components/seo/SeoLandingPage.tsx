import { PropertyCard } from "@/components/properties/PropertyCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { properties } from "@/data/properties";
import type { City } from "@/types/property";

interface SeoLandingPageProps {
  title: string;
  intro: string;
  city?: City;
  district?: string;
  ctaTitle: string;
}

export function SeoLandingPage({
  title,
  intro,
  city,
  district,
  ctaTitle,
}: SeoLandingPageProps) {
  const list = properties
    .filter((p) => (city ? p.city === city : true))
    .filter((p) =>
      district ? p.district.toLowerCase().includes(district.toLowerCase()) : true,
    );
  const displayList = (list.length > 0 ? list : properties).slice(0, 6);

  return (
    <div className="pt-24 pb-16">
      <Container>
        <h1 className="font-display text-4xl text-navy md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{intro}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayList.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-12 rounded-sm bg-cream p-8">
          <h2 className="font-display text-2xl text-navy">{ctaTitle}</h2>
          <p className="mt-2 text-muted">
            Yatirim hedefiniz, butceniz ve tercih ettiginiz sehre gore size en uygun
            portfoyu 24 saat icinde paylasalim.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact">Ucretsiz Danismanlik Al</Button>
            <Button href="/blog" variant="outline">
              Blog Rehberlerini Incele
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
