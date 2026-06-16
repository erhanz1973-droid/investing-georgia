import { SeoLandingPage } from "@/components/seo/SeoLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invest in Georgia Real Estate",
  description:
    "How to invest in Georgia real estate as an international buyer: Batumi, Tbilisi and legal buying process.",
};

export default function InvestInGeorgiaPage() {
  return (
    <SeoLandingPage
      title="Invest in Georgia Real Estate"
      intro="Georgia offers foreign investors a fast transaction process, accessible entry prices and strong rental demand in Batumi and Tbilisi."
      ctaTitle="Start Your Georgia Investment Plan"
    />
  );
}
