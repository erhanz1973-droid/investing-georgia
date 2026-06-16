"use client";

import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import { useState } from "react";

interface ProjectGalleryProps {
  images: string[];
  name: string;
}

export function ProjectGallery({ images, name }: ProjectGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
        <Image
          src={images[active]}
          alt={`${name} — fotograf ${active + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 66vw"
          priority
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setActive((p) => (p === 0 ? images.length - 1 : p - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur-sm transition hover:bg-navy"
              aria-label="Onceki"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setActive((p) => (p === images.length - 1 ? 0 : p + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur-sm transition hover:bg-navy"
              aria-label="Sonraki"
            >
              ›
            </button>
          </>
        )}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === active ? "w-6 bg-gold" : "w-1.5 bg-white/60",
              )}
              aria-label={`Fotograf ${i + 1}`}
            />
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-sm",
                active === i ? "ring-2 ring-gold" : "opacity-60 hover:opacity-100",
              )}
            >
              <Image
                src={img}
                alt={`Kucuk resim ${i + 1}`}
                fill
                className="object-cover"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
