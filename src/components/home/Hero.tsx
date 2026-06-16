import { marketingImages } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={marketingImages.hero}
          alt="Alliance Centropolis — Batum sahilinde modern yatirim projesi"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />

      <Container className="relative z-10 flex min-h-screen items-center pt-24">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Premium Real Estate Investment
          </p>
          <h1 className="font-display text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
            Invest in Georgia&apos;s Finest Properties
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/75 md:text-xl">
            Expert guidance for international investors seeking premium
            apartments in Batumi and Tbilisi. Trusted by buyers from Turkey,
            Israel, and Europe.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/properties" size="lg">
              Explore Properties
              <ArrowRight size={18} />
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy">
              Schedule Consultation
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[
              { value: "500+", label: "Properties Sold" },
              { value: "12%", label: "Avg. ROI" },
              { value: "15+", label: "Countries Served" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-medium text-gold md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
