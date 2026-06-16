import type { Developer } from "@/types/developer";
import { formatPrice } from "@/lib/utils/format";
import { statusLabels, statusColors } from "@/data/developers";
import Image from "next/image";
import Link from "next/link";
import { MapPin, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface DeveloperCardProps {
  developer: Developer;
}

export function DeveloperCard({ developer }: DeveloperCardProps) {
  return (
    <div className="rounded-sm border border-gray-100 bg-white shadow-sm overflow-hidden transition hover:shadow-md">
      <div className="border-b border-gray-100 p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-40 shrink-0">
            <Image
              src={developer.logo}
              alt={`${developer.name} logo`}
              fill
              className="object-contain object-left"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl text-navy">{developer.name}</h2>
            <p className="mt-1 text-sm text-muted">{developer.headline}</p>
          </div>
        </div>
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">
          {developer.description}
        </p>
        <Link
          href={`/developers/${developer.slug}`}
          className="mt-4 inline-flex text-sm font-semibold uppercase tracking-wider text-gold hover:text-navy"
        >
          Tum Projelerini Gor →
        </Link>
      </div>

      <div className="grid divide-x divide-gray-100 sm:grid-cols-2 lg:grid-cols-3">
        {developer.projects.map((project) => (
          <Link
            key={project.slug}
            href={`/developers/${developer.slug}/projects/${project.slug}`}
            className="group block p-4 transition hover:bg-cream"
          >
            <div className="relative aspect-video overflow-hidden rounded-sm">
              <Image
                src={project.heroImage}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="300px"
              />
              <span
                className={cn(
                  "absolute left-2 top-2 rounded-sm border px-2 py-0.5 text-xs font-semibold",
                  statusColors[project.status],
                )}
              >
                {statusLabels[project.status]}
              </span>
            </div>
            <h3 className="mt-3 font-display text-base text-navy group-hover:text-gold">
              {project.name}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <MapPin size={12} />
              {project.district}
            </p>
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-navy">
              <TrendingUp size={12} className="text-gold" />
              {formatPrice(project.investmentInformation.startingPriceUsd)}
              &apos;den basliyor
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
