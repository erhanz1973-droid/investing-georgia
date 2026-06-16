import { marketingImages } from "@/config/images";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Check } from "lucide-react";
import Image from "next/image";

const highlights = [
  "Capital city with stable long-term rental demand",
  "Growing tech hub attracting international talent",
  "Historic old town UNESCO heritage premium",
  "Metro expansion driving district appreciation",
  "Corporate and diplomatic tenant base",
  "6–9% rental yields in prime districts",
];

export function WhyTbilisi() {
  return (
    <Section cream id="why-tbilisi">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <SectionHeader
            label="Capital Investment"
            title="Why Tbilisi"
            subtitle="Georgia's dynamic capital combining cultural heritage with modern growth and stable returns"
            centered={false}
          />
          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-sm leading-relaxed text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-sm lg:order-2">
          <Image
            src={marketingImages.tbilisiOldTown}
            alt="Tbilisi old town panoramic view"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </Section>
  );
}
