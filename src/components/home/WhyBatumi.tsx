import { marketingImages } from "@/config/images";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Check } from "lucide-react";
import Image from "next/image";

const highlights = [
  "Black Sea resort city with year-round tourism",
  "8–14% annual rental yields on short-term rentals",
  "New developments with sea views from $50,000",
  "Growing expat and digital nomad community",
  "Free economic zone benefits for investors",
  "Direct flights from Istanbul, Tel Aviv, and European hubs",
];

export function WhyBatumi() {
  return (
    <Section dark id="why-batumi">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
          <Image
            src={marketingImages.batumiSkyline}
            alt="Batumi skyline and Black Sea coast"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <SectionHeader
            label="Coastal Investment"
            title="Why Batumi"
            subtitle="Georgia's premier seaside destination offering exceptional rental income and capital growth"
            light
            centered={false}
          />
          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-sm leading-relaxed text-white/75">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
