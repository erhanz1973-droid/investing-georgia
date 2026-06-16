import { marketingImages } from "@/lib/images";
import { Section, SectionHeader } from "@/components/ui/Section";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    name: "Alliance Highline",
    slug: "alliance-highline",
    city: "Tiflis",
    image: "/images/developers/alliance-group/highline/hero.png",
  },
  {
    name: "Alliance Centropolis",
    slug: "centropolis",
    city: "Batum",
    image: "/images/developers/alliance-group/centropolis/hero.png",
  },
  {
    name: "Alliance Renaissance",
    slug: "renaissance",
    city: "Kobuleti",
    image: "/images/developers/alliance-group/renaissance/hero.png",
  },
] as const;

/** Ana sayfa Alliance projeler banner bolumu */
export function AllianceProjectsBanner() {
  return (
    <Section cream id="projeler">
      <SectionHeader
        label="Alliance Group"
        title="One Cikan Projeler"
        subtitle="Centropolis, Renaissance ve Highline — Gurcistan'in en prestijli yatirim projeleri"
      />

      <div className="relative overflow-hidden rounded-sm shadow-xl">
        {/* Sol panel (Alliance Palace) kirpilir — 3 proje kalir */}
        <div className="relative aspect-[768/495] w-full bg-navy">
          <div className="absolute inset-y-0 -left-[33.333%] w-[133.333%]">
            <Image
              src={marketingImages.allianceProjectsBanner}
              alt="Alliance Highline, Centropolis ve Renaissance"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>
        </div>

        <div className="absolute inset-0 grid grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/developers/alliance-group/projects/${project.slug}`}
              className="group relative flex flex-col justify-end p-3 transition-colors hover:bg-navy/25 sm:p-6"
              aria-label={`${project.name} — ${project.city}`}
            >
              <span className="pointer-events-none translate-y-2 rounded-sm bg-navy/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 backdrop-blur-sm transition-all group-hover:translate-y-0 group-hover:opacity-100 sm:text-xs">
                {project.city} · Incele →
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/developers/alliance-group/projects/${project.slug}`}
            className="group overflow-hidden rounded-sm border border-gray-200 bg-white transition hover:border-gold hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-gold">{project.city}</p>
              <p className="mt-1 font-display text-lg text-navy">{project.name}</p>
              {project.slug === "alliance-highline" && (
                <p className="mt-1 text-xs text-muted">$130.000.000 yatirim degeri</p>
              )}
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted">
                Proje detayi →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
