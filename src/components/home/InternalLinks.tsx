import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/Section";

const links = [
  {
    href: "/batumi-properties",
    title: "Batum Satilik Daireler",
    description: "Batum'daki yatirimlik residence ve daire secenekleri",
  },
  {
    href: "/tbilisi-properties",
    title: "Tiflis Yatirim Firsatlari",
    description: "Tiflis'in premium semtlerinde kira getirisi odakli projeler",
  },
  {
    href: "/gonio-properties",
    title: "Gonio Property",
    description: "Yukselen Gonio bolgesinde erken asama yatirim firsatlari",
  },
  {
    href: "/invest-in-georgia",
    title: "Invest in Georgia",
    description: "Yabanci yatirimci icin Gurcistan satin alma rehberi",
  },
  {
    href: "/buy-property-in-batumi",
    title: "Buy Property in Batumi",
    description: "Batum'da satin alma sureci ve profesyonel danismanlik",
  },
  {
    href: "/blog",
    title: "Blog Rehberleri",
    description: "Organik arama odakli emlak ve yatirim icerikleri",
  },
];

export function InternalLinks() {
  return (
    <Section cream>
      <SectionHeader
        label="SEO Navigasyon"
        title="Populer Arama Niyetleri"
        subtitle="Kullanici ve arama motorlari icin ic baglanti mimarisi"
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-sm border border-gray-200 bg-white p-5 transition hover:border-gold/50 hover:shadow-md"
          >
            <h3 className="font-display text-xl text-navy">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
