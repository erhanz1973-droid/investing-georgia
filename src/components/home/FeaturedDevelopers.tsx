import { developers } from "@/data/developers";
import { formatPrice } from "@/lib/utils/format";
import { statusColors, statusLabels } from "@/data/developers";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

export function FeaturedDevelopers() {
  const featured = developers.slice(0, 1); // Alliance Group ilk

  return (
    <Section dark id="developers">
      <SectionHeader
        label="Oncu Geliştiriciler"
        title="Gurcistan'in En Guvenilir Projelerini Kesifedin"
        subtitle="Lider gayrimenkul geliştiricilerinin Batum ve Tiflis'teki premium projeleri"
        light
      />

      {featured.map((dev) => (
        <div key={dev.slug} className="mb-10 last:mb-0">
          <div className="mb-6 flex items-center gap-4">
            <div className="relative h-12 w-40 shrink-0">
              <Image
                src={dev.logo}
                alt={`${dev.name} logo`}
                fill
                className="object-contain object-left"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-gold">
                Ozel Ortak
              </p>
              <h3 className="font-display text-xl text-white">{dev.name}</h3>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {dev.projects.map((project) => (
              <Link
                key={project.slug}
                href={`/developers/${dev.slug}/projects/${project.slug}`}
                className="group overflow-hidden rounded-sm bg-navy-light shadow-lg transition hover:shadow-2xl"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.heroImage}
                    alt={project.name}
                    fill
                    className="object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span
                    className={cn(
                      "absolute left-4 top-4 rounded-sm border px-2.5 py-1 text-xs font-semibold",
                      statusColors[project.status],
                    )}
                  >
                    {statusLabels[project.status]}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy to-transparent p-4">
                    <p className="font-display text-lg font-medium text-white">
                      {project.name}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-white/70">
                      <MapPin size={12} />
                      {project.district}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
                  {[
                    {
                      label: "Baslangic",
                      value: formatPrice(project.investmentInformation.startingPriceUsd),
                    },
                    {
                      label: "ROI",
                      value: `~${project.investmentInformation.expectedRoiPercent}%`,
                    },
                    {
                      label: "Teslim",
                      value: project.investmentInformation.completionDate,
                    },
                  ].map((item) => (
                    <div key={item.label} className="p-3">
                      <p className="text-xs text-white/50">{item.label}</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              href={`/developers/${dev.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold hover:text-gold-light"
            >
              {dev.name} Tum Projelerini Gor →
            </Link>
          </div>
        </div>
      ))}

      <div className="mt-6 text-center">
        <Link
          href="/developers"
          className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white/80 transition hover:border-gold hover:text-gold"
        >
          Tum Geliştiricileri Gor
        </Link>
      </div>
    </Section>
  );
}
