import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedDevelopers } from "@/components/home/FeaturedDevelopers";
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
      <FeaturedProperties properties={featured} />
      <FeaturedDevelopers />
      <WhyGeorgia />
      <WhyBatumi />
      <WhyTbilisi />
      <InvestmentBenefits />
      <InternalLinks />
      <ContactSection />
    </>
  );
}
