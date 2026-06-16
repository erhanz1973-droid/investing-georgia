import { SeoLandingPage } from "@/components/seo/SeoLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gonio Property Investment",
  description:
    "Gonio bolgesinde deniz yakininda gayrimenkul yatirimi ve premium residence projeleri.",
};

export default function GonioPropertiesPage() {
  return (
    <SeoLandingPage
      title="Gonio Property Investment Opportunities"
      intro="Gonio, Batum merkeze yakinligi ve butik proje gelisimi sayesinde yukselen bir yatirim bolgesi. Erken asama projelerde fiyat avantajini degerlendirin."
      city="batumi"
      district="gonio"
      ctaTitle="Gonio Bolgesinde Erken Asama Yatirim Analizi"
    />
  );
}
