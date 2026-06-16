import { Section, SectionHeader } from "@/components/ui/Section";
import { Globe, Shield, TrendingUp, Wallet } from "lucide-react";

const reasons = [
  {
    icon: TrendingUp,
    title: "Strong Economic Growth",
    description:
      "Georgia's economy has grown consistently, with real estate prices rising 8–12% annually in prime locations.",
  },
  {
    icon: Wallet,
    title: "Low Entry Prices",
    description:
      "Premium properties start from $50,000 — significantly lower than comparable European and Middle Eastern markets.",
  },
  {
    icon: Shield,
    title: "Investor-Friendly Laws",
    description:
      "Foreigners can freely buy property with full ownership rights. Simple registration process with no restrictions.",
  },
  {
    icon: Globe,
    title: "Strategic Location",
    description:
      "At the crossroads of Europe and Asia, Georgia offers visa-free travel to 100+ countries for many nationalities.",
  },
];

export function WhyGeorgia() {
  return (
    <Section id="why-georgia">
      <SectionHeader
        label="Opportunity"
        title="Why Invest in Georgia"
        subtitle="One of the world's most attractive emerging real estate markets for international investors"
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((item) => (
          <div
            key={item.title}
            className="group rounded-sm border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-gold/30 hover:shadow-md"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
              <item.icon size={24} />
            </div>
            <h3 className="font-display text-lg font-medium text-navy">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
