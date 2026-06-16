import { Section, SectionHeader } from "@/components/ui/Section";
import {
  Building2,
  FileCheck,
  Handshake,
  Headphones,
  Plane,
  Scale,
} from "lucide-react";

const benefits = [
  {
    icon: Handshake,
    title: "End-to-End Service",
    description:
      "From property selection to legal registration — we handle every step of your investment.",
  },
  {
    icon: Scale,
    title: "Legal Support",
    description:
      "Full legal due diligence, contract review, and property registration with trusted Georgian lawyers.",
  },
  {
    icon: Building2,
    title: "Property Management",
    description:
      "Optional rental management, tenant sourcing, and maintenance for hands-free income.",
  },
  {
    icon: Plane,
    title: "Investment Tours",
    description:
      "Organized property viewing trips from Istanbul, Tel Aviv, and major European cities.",
  },
  {
    icon: FileCheck,
    title: "Residency Assistance",
    description:
      "Guidance on Georgia residency pathways through property investment.",
  },
  {
    icon: Headphones,
    title: "Multilingual Advisors",
    description:
      "Dedicated advisors fluent in English, Turkish, Hebrew, and Russian.",
  },
];

export function InvestmentBenefits() {
  return (
    <Section id="benefits">
      <SectionHeader
        label="Our Service"
        title="Investment Benefits"
        subtitle="Everything you need for a secure, profitable real estate investment in Georgia"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((item) => (
          <div
            key={item.title}
            className="flex gap-4 rounded-sm bg-cream p-6"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
              <item.icon size={20} />
            </div>
            <div>
              <h3 className="font-display text-base font-medium text-navy">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
