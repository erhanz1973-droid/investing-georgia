import { SeoLandingPage } from "@/components/seo/SeoLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Batum Satilik Daire ve Yatirimlik Evler",
  description:
    "Batum'da satilik daire, deniz manzarali residence ve yatirimlik gayrimenkul seceneklerini inceleyin.",
};

export default function BatumiPropertiesPage() {
  return (
    <SeoLandingPage
      title="Batum Satilik Daire ve Yatirimlik Gayrimenkuller"
      intro="Batum'da kisa donem kira getirisi yuksek residence daireleri ve uzun donem deger artisi potansiyeli olan projeleri tek sayfada karsilastirin."
      city="batumi"
      ctaTitle="Batum'da Dogru Projeyi Secmek Icin Uzman Destegi"
    />
  );
}
