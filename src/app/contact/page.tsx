import { PropertyContactForm } from "@/components/properties/PropertyContactForm";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/utils/format";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact InvestingGeorgia for premium real estate investment advice in Batumi and Tbilisi.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Section cream className="pt-12 md:pt-16">
        <SectionHeader
          label="Contact"
          title="Get in Touch"
          subtitle="Our investment advisors are ready to help you find the perfect property"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            {[
              {
                icon: Phone,
                label: "Phone",
                value: siteConfig.phone,
                href: `tel:${siteConfig.phone}`,
              },
              {
                icon: Mail,
                label: "Email",
                value: siteConfig.email,
                href: `mailto:${siteConfig.email}`,
              },
              {
                icon: MapPin,
                label: "Office",
                value: siteConfig.address,
              },
              {
                icon: Clock,
                label: "Hours",
                value: "Mon – Sat, 10:00 – 19:00 (GET)",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-navy">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-muted hover:text-gold"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={whatsappUrl(
                "Hello, I'd like to speak with an investment advisor about properties in Georgia.",
              )}
              className="inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#20bd5a]"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-sm bg-white p-6 shadow-md md:p-8">
            <h2 className="font-display text-xl font-medium text-navy">
              Send Us a Message
            </h2>
            <p className="mt-2 text-sm text-muted">
              Fill out the form and we&apos;ll respond within 24 hours.
            </p>
            <div className="mt-6">
              <PropertyContactForm />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
