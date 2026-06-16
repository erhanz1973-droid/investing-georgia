import { FloorPlanViewer } from "@/components/developers/FloorPlanViewer";
import { ProjectGallery } from "@/components/developers/ProjectGallery";
import { ProjectInquiryForm } from "@/components/developers/ProjectInquiryForm";
import { ProjectVideoPlayer } from "@/components/developers/ProjectVideoPlayer";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";
import {
  cityDisplayName,
  developers,
  getDeveloperBySlug,
  getProjectBySlug,
  statusColors,
  statusLabels,
} from "@/data/developers";
import { formatPrice, whatsappUrl } from "@/lib/utils/format";
import { Check, Download, ExternalLink, FileText, MapPin, MessageCircle, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ developerSlug: string; projectSlug: string }>;
}

export async function generateStaticParams() {
  return developers.flatMap((d) =>
    d.projects.map((p) => ({ developerSlug: d.slug, projectSlug: p.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { developerSlug, projectSlug } = await params;
  const dev = getDeveloperBySlug(developerSlug);
  const project = getProjectBySlug(developerSlug, projectSlug);
  if (!project || !dev) return { title: "Proje Bulunamadi" };
  return {
    title: `${project.name} | ${dev.name}`,
    description: `${project.name} — ${project.district}, ${project.city}. ${formatPrice(project.investmentInformation.startingPriceUsd)}'den baslayan fiyatlarla.`,
    openGraph: { images: [{ url: project.heroImage }] },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { developerSlug, projectSlug } = await params;
  const dev = getDeveloperBySlug(developerSlug);
  const project = getProjectBySlug(developerSlug, projectSlug);
  if (!dev || !project) notFound();

  const investment = project.investmentInformation;
  const waMsg = `Merhaba, ${dev.name} — ${project.name} projesiyle ilgileniyorum. Detay alabilir miyim?`;

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-cream">
        <Container className="py-3">
          <nav className="flex items-center gap-2 text-xs text-muted">
            <Link href="/developers" className="hover:text-gold">
              Geliştiriciler
            </Link>
            <span>/</span>
            <Link href={`/developers/${dev.slug}`} className="hover:text-gold">
              {dev.name}
            </Link>
            <span>/</span>
            <span className="text-navy">{project.name}</span>
          </nav>
        </Container>
      </div>

      <Container className="py-8 md:py-12">
        {/* Status + Title */}
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={cn(
              "rounded-sm border px-3 py-1 text-xs font-semibold",
              statusColors[project.status],
            )}
          >
            {statusLabels[project.status]}
          </span>
          <Badge variant="gold">{cityDisplayName(project.city, project.district)}</Badge>
        </div>

        <h1 className="mt-3 font-display text-3xl font-medium text-navy md:text-4xl lg:text-5xl">
          {project.name}
        </h1>
        {project.shortDescription && (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
            {project.shortDescription}
          </p>
        )}
        <p className="mt-2 flex items-center gap-2 text-muted">
          <MapPin size={16} />
          {project.district}, {cityDisplayName(project.city, project.district)}, Gurcistan
        </p>
        {project.officialUrl && (
          <a
            href={project.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-navy"
          >
            <ExternalLink size={16} />
            Resmi proje sitesi
          </a>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-10 lg:col-span-2">
            {/* Gallery */}
            <ProjectGallery images={project.gallery} name={project.name} />

            {/* Videos */}
            {project.videos && project.videos.length > 0 && (
              <section>
                <h2 className="mb-6 font-display text-2xl text-navy">Video Tanitim</h2>
                <ProjectVideoPlayer videos={project.videos} />
              </section>
            )}

            {/* Investment information */}
            <section>
              <h2 className="font-display text-2xl text-navy">Yatirim Bilgileri</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Baslangic Fiyati",
                    value: formatPrice(investment.startingPriceUsd),
                    icon: TrendingUp,
                  },
                  {
                    label: "Beklenen ROI",
                    value: `~${investment.expectedRoiPercent}%`,
                    icon: TrendingUp,
                  },
                  {
                    label: "Kira Getirisi",
                    value: `~${investment.rentalYieldPercent}%`,
                    icon: TrendingUp,
                  },
                  {
                    label: "Teslim Tarihi",
                    value: investment.completionDate,
                    icon: TrendingUp,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-sm border border-gold/20 bg-cream p-4"
                  >
                    <p className="text-xs uppercase tracking-wider text-gold">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-xl font-medium text-navy">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mt-8 font-display text-xl text-navy">
                Bu Projenin Avantajlari
              </h3>
              <ul className="mt-4 space-y-3">
                {investment.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-3">
                    <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                    <span className="text-sm leading-relaxed text-muted">{adv}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Floor plans */}
            {(project.floorPlans.length > 0 ||
              (project.floorPlanDownloads && project.floorPlanDownloads.length > 0)) && (
              <section>
                <h2 className="mb-6 font-display text-2xl text-navy">Kat Planlari</h2>
                {project.floorPlans.length > 0 && (
                  <FloorPlanViewer floorPlans={project.floorPlans} />
                )}
                {project.floorPlanDownloads && project.floorPlanDownloads.length > 0 && (
                  <div className={cn(project.floorPlans.length > 0 && "mt-6", "space-y-3")}>
                    {project.floorPlanDownloads.map((file) => (
                      <a
                        key={file.url}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-sm border border-gray-200 bg-white p-4 transition hover:border-gold/50 hover:bg-cream"
                      >
                        <FileText size={20} className="shrink-0 text-gold" />
                        <span className="text-sm font-medium text-navy">{file.label}</span>
                        <Download size={16} className="ml-auto shrink-0 text-muted" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Payment plans */}
            <section>
              <h2 className="mb-6 font-display text-2xl text-navy">Odeme Planlari</h2>
              <div className="space-y-4">
                {project.paymentPlans.map((plan) => (
                  <div
                    key={plan.label}
                    className="rounded-sm border border-gray-200 bg-white p-5"
                  >
                    <p className="font-semibold text-navy">{plan.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {plan.details}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Location */}
            <section>
              <h2 className="mb-6 font-display text-2xl text-navy">Konum</h2>
              {project.locationMapEmbedUrl ? (
                <iframe
                  src={project.locationMapEmbedUrl}
                  className="h-72 w-full rounded-sm border-0"
                  loading="lazy"
                  title={`${project.name} konumu`}
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="relative aspect-[16/7] overflow-hidden rounded-sm">
                  <Image
                    src={project.locationMapImage}
                    alt={`${project.name} lokasyon`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/40">
                    <p className="rounded-sm bg-white/90 px-4 py-2 text-xs font-semibold text-navy">
                      {project.district} · {cityDisplayName(project.city, project.district)} ·{" "}
                      {project.coordinates.lat.toFixed(4)},{" "}
                      {project.coordinates.lng.toFixed(4)}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* Brochures */}
            {project.brochures && project.brochures.length > 0 && (
              <section>
                <h2 className="mb-4 font-display text-2xl text-navy">Brosurler</h2>
                <div className="space-y-3">
                  {project.brochures.map((file) => (
                    <a
                      key={file.url}
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-sm border border-gold/30 bg-cream p-4 transition hover:border-gold"
                    >
                      <FileText size={20} className="shrink-0 text-gold" />
                      <span className="text-sm font-medium text-navy">{file.label}</span>
                      <Download size={16} className="ml-auto shrink-0 text-muted" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Brochure highlights */}
            <section>
              <h2 className="mb-4 font-display text-2xl text-navy">
                Ozet Bilgiler
              </h2>
              <ul className="space-y-2 rounded-sm bg-cream p-5">
                {project.brochureNotes.map((note) => (
                  <li key={note} className="flex items-center gap-2 text-sm text-muted">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-24 space-y-6">
              {/* Developer badge */}
              <div className="flex items-center gap-3 rounded-sm border border-gray-100 bg-white p-4 shadow-sm">
                <div className="relative h-10 w-28 shrink-0">
                  <Image
                    src={dev.logo}
                    alt={dev.name}
                    fill
                    className="object-contain object-left"
                    sizes="112px"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    Gelistirici
                  </p>
                  <Link
                    href={`/developers/${dev.slug}`}
                    className="text-sm font-semibold text-navy hover:text-gold"
                  >
                    {dev.name} →
                  </Link>
                </div>
              </div>

              {/* Inquiry form */}
              <div className="rounded-sm bg-cream p-6">
                <h3 className="font-display text-xl text-navy">Bilgi Al</h3>
                <p className="mt-1 text-sm text-muted">
                  Bu proje hakkinda danismanlarimizdan bilgi alin.
                </p>
                <div className="mt-4">
                  <ProjectInquiryForm
                    projectName={project.name}
                    developerName={dev.name}
                  />
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsappUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#25D366] py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#20bd5a]"
              >
                <MessageCircle size={18} />
                WhatsApp ile Aninda Sorun
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
