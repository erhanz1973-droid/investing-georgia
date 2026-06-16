import { AllianceProjectsBanner } from "@/components/home/AllianceProjectsBanner";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { Hero } from "@/components/home/Hero";
import { InternalLinks } from "@/components/home/InternalLinks";
import { InvestmentBenefits } from "@/components/home/InvestmentBenefits";
import { WhyBatumi } from "@/components/home/WhyBatumi";
import { WhyGeorgia } from "@/components/home/WhyGeorgia";
import { WhyTbilisi } from "@/components/home/WhyTbilisi";
import { getFeaturedProperties } from "@/data/properties";

export default function HomePage() {
  const featured = getFeaturedProperties();

  return (
    <>
      <Hero />
      <AllianceProjectsBanner />
      <FeaturedProperties properties={featured} />
      <WhyGeorgia />
      <WhyBatumi />
      <WhyTbilisi />
      <InvestmentBenefits />
      <InternalLinks />
      <ContactSection />
    </>
  );
}
