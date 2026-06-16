import { developers, getDeveloperBySlug, statusColors, statusLabels } from "@/data/developers";
import { formatPrice } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils/cn";
import { MapPin, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ developerSlug: string }>;
}

export async function generateStaticParams() {
  return developers.map((d) => ({ developerSlug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { developerSlug } = await params;
  const dev = getDeveloperBySlug(developerSlug);
  if (!dev) return { title: "Gelistirici Bulunamadi" };
  return {
    title: `${dev.name} | Gurcistan Projeleri`,
    description: dev.headline,
  };
}

export default async function DeveloperPage({ params }: Props) {
  const { developerSlug } = await params;
  const dev = getDeveloperBySlug(developerSlug);
  if (!dev) notFound();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-navy py-16 md:py-24">
        <Container>
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
            <div className="relative h-16 w-52 shrink-0">
              <Image
                src={dev.logo}
                alt={`${dev.name} logo`}
                fill
                className="object-contain object-left"
                priority
              />
            </div>
            <div>
              <Badge variant="gold">Gelistirici Profili</Badge>
              <h1 className="mt-3 font-display text-3xl font-medium text-white md:text-4xl lg:text-5xl">
                {dev.name}
              </h1>
              <p className="mt-3 max-w-2xl text-base text-white/70">
                {dev.description}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Projects grid */}
      <Section cream>
        <h2 className="mb-10 font-display text-3xl text-navy">Aktif Projeler</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {dev.projects.map((project) => (
            <Link
              key={project.slug}
              href={`/developers/${dev.slug}/projects/${project.slug}`}
              className="group block overflow-hidden rounded-sm bg-white shadow-md transition hover:shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.heroImage}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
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
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4">
                  <p className="font-display text-xl font-medium text-white">
                    {project.name}
                  </p>
                </div>
              </div>
              <div className="p-5">
                <p className="flex items-center gap-1 text-sm text-muted">
                  <MapPin size={14} />
                  {project.district}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-4 border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-xs text-muted">Baslangic</p>
                    <p className="font-semibold text-navy">
                      {formatPrice(project.investmentInformation.startingPriceUsd)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">ROI</p>
                    <p className="font-semibold text-navy">
                      ~{project.investmentInformation.expectedRoiPercent}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Teslim</p>
                    <p className="font-semibold text-navy">
                      {project.investmentInformation.completionDate}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold transition group-hover:text-navy">
                  Projeyi Incele →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
