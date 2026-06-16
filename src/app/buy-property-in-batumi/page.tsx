import { SeoLandingPage } from "@/components/seo/SeoLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buy Property in Batumi",
  description:
    "Buy property in Batumi with full guidance for legal checks, project selection and rental yield planning.",
};

export default function BuyPropertyInBatumiPage() {
  return (
    <SeoLandingPage
      title="Buy Property in Batumi"
      intro="From project shortlist to title deed transfer, get end-to-end support to buy property in Batumi with confidence."
      city="batumi"
      ctaTitle="Get a Curated Batumi Shortlist"
    />
  );
}
