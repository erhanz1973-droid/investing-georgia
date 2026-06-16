import { SeoLandingPage } from "@/components/seo/SeoLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tiflis Satilik Daire ve Yatirim Firsatlari",
  description:
    "Tiflis'te satilik daire, premium semtler ve kira getirisi odakli gayrimenkul yatirim firsatlari.",
};

export default function TbilisiPropertiesPage() {
  return (
    <SeoLandingPage
      title="Tiflis Satilik Daire ve Yatirim Firsatlari"
      intro="Vake, Saburtalo ve Vera gibi Tiflis'in yuksek talep alan semtlerinde gelir odakli ve guvenli yatirimlik daire seceneklerini kesfedin."
      city="tbilisi"
      ctaTitle="Tiflis'te Uzun Donem Kira Geliri Icin Planlama"
    />
  );
}
