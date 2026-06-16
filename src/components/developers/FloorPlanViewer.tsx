"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";

interface FloorPlanViewerProps {
  floorPlans: string[];
}

export function FloorPlanViewer({ floorPlans }: FloorPlanViewerProps) {
  const [selected, setSelected] = useState(0);

  if (floorPlans.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-sm bg-cream text-sm text-muted">
        Kat planlari yakinда eklenecek
      </div>
    );
  }

  return (
    <div>
      {floorPlans.length > 1 && (
        <div className="mb-4 flex gap-2">
          {floorPlans.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              className={cn(
                "rounded-sm border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition",
                selected === i
                  ? "border-gold bg-gold text-navy"
                  : "border-gray-200 text-muted hover:border-gold/50",
              )}
            >
              Tip {i + 1}
            </button>
          ))}
        </div>
      )}
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-gray-200 bg-cream">
        <Image
          src={floorPlans[selected]}
          alt={`Kat plani ${selected + 1}`}
          fill
          className="object-contain p-4"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      <p className="mt-2 text-center text-xs text-muted">
        Kat planlari temsilidir; insa surecinde degisiklik gosteebilir.
      </p>
    </div>
  );
}
