import { marketingImages } from "@/config/images";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { Award, Globe, Target, Users } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about InvestingGeorgia — your trusted partner for premium real estate investment in Batumi and Tbilisi.",
};

const values = [
  {
    icon: Target,
    title: "Client-First Approach",
    description:
      "Every recommendation is tailored to your investment goals, budget, and risk profile.",
  },
  {
    icon: Globe,
    title: "International Expertise",
    description:
      "Serving investors from Turkey, Israel, Europe, and beyond with multilingual support.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description:
      "Over 500 successful property transactions across Batumi and Tbilisi since 2018.",
  },
  {
    icon: Users,
    title: "Local Network",
    description:
      "Deep relationships with developers, lawyers, and property managers across Georgia.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="relative flex h-[50vh] min-h-[400px] items-center">
        <Image
          src={marketingImages.aboutHero}
          alt="Modern architecture"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Story
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium text-white md:text-5xl">
            About {siteConfig.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Your trusted partner for premium real estate investment in Georgia
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-muted">
            {siteConfig.name} was founded with a single mission: to make premium
            Georgian real estate accessible to international investors. We combine
            local market expertise with world-class service standards, guiding
            clients from Turkey, Israel, Europe, and around the world through
            every step of their investment journey.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Whether you&apos;re seeking high-yield short-term rentals in Batumi or
            stable long-term income in Tbilisi, our team provides end-to-end
            support — from property selection and legal due diligence to
            registration and optional property management.
          </p>
        </div>
      </Section>

      <Section cream>
        <SectionHeader
          label="Our Values"
          title="Why Clients Trust Us"
          subtitle="Built on transparency, expertise, and a commitment to your investment success"
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((item) => (
            <div key={item.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-sm bg-navy text-gold">
                <item.icon size={24} />
              </div>
              <h3 className="font-display text-lg font-medium text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src={marketingImages.aboutTeam}
              alt="Our team"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium text-white md:text-4xl">
              Serving Investors Worldwide
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Our multilingual team understands the unique needs of international
              buyers. We organize investment tours, provide virtual property
              viewings, and maintain relationships long after your purchase is
              complete.
            </p>
            <p className="mt-4 leading-relaxed text-white/70">
              With offices in Tbilisi and Batumi, we&apos;re always close to the
              market — and always available for our clients.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
