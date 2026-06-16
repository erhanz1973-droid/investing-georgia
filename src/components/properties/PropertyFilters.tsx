"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

export function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      startTransition(() => {
        router.push(`/properties?${params.toString()}`, { scroll: false });
      });
    },
    [router, searchParams],
  );

  return (
    <div
      className={`mb-10 rounded-sm bg-white p-4 shadow-md md:p-6 ${isPending ? "opacity-70" : ""}`}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <Input
            placeholder="Search properties..."
            className="pl-10"
            defaultValue={searchParams.get("query") ?? ""}
            onChange={(e) => updateFilter("query", e.target.value)}
          />
        </div>

        <Select
          defaultValue={searchParams.get("city") ?? "all"}
          onChange={(e) => updateFilter("city", e.target.value)}
        >
          <option value="all">All Cities</option>
          <option value="batumi">Batumi</option>
          <option value="tbilisi">Tbilisi</option>
        </Select>

        <Select
          defaultValue={searchParams.get("type") ?? "all"}
          onChange={(e) => updateFilter("type", e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="apartment">Apartment</option>
          <option value="penthouse">Penthouse</option>
          <option value="studio">Studio</option>
          <option value="villa">Villa</option>
          <option value="commercial">Commercial</option>
        </Select>

        <Select
          defaultValue={searchParams.get("maxPrice") ?? "all"}
          onChange={(e) => updateFilter("maxPrice", e.target.value)}
        >
          <option value="all">Any Price</option>
          <option value="100000">Up to $100K</option>
          <option value="200000">Up to $200K</option>
          <option value="300000">Up to $300K</option>
          <option value="500000">Up to $500K</option>
        </Select>
      </div>
    </div>
  );
}
