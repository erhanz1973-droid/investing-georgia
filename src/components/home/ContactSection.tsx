import { PropertyContactForm } from "@/components/properties/PropertyContactForm";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <Section dark id="contact">
      <SectionHeader
        label="Get in Touch"
        title="Start Your Investment Journey"
        subtitle="Speak with our advisors and discover the right property for your goals"
        light
      />
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <Phone size={20} className="mt-1 text-gold" />
            <div>
              <p className="text-sm font-medium text-white">Phone</p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-white/70 hover:text-gold"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Mail size={20} className="mt-1 text-gold" />
            <div>
              <p className="text-sm font-medium text-white">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-white/70 hover:text-gold"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin size={20} className="mt-1 text-gold" />
            <div>
              <p className="text-sm font-medium text-white">Office</p>
              <p className="text-white/70">{siteConfig.address}</p>
            </div>
          </div>
        </div>
        <div className="rounded-sm bg-white p-6 md:p-8">
          <PropertyContactForm />
        </div>
      </div>
    </Section>
  );
}
