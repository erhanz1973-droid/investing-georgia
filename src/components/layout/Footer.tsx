import { siteConfig } from "@/config/site";
import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  company: [
    { href: "/about", label: "Hakkimizda" },
    { href: "/properties", label: "Projeler" },
    { href: "/developers", label: "Geliştiriciler" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Iletisim" },
  ],
  cities: [
    { href: "/batumi-properties", label: "Batum Projeleri" },
    { href: "/tbilisi-properties", label: "Tiflis Projeleri" },
    { href: "/gonio-properties", label: "Gonio Projeleri" },
  ],
  seo: [
    { href: "/invest-in-georgia", label: "Invest in Georgia" },
    { href: "/buy-property-in-batumi", label: "Buy Property in Batumi" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-medium">
              Investing<span className="text-gold">Georgia</span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {siteConfig.tagline}. Trusted by international investors from
              Turkey, Israel, Europe, and beyond.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                <Share2 size={20} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 transition-colors hover:text-gold"
                aria-label="LinkedIn"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Kurumsal
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Lokasyon
            </h3>
            <ul className="space-y-3">
              {footerLinks.cities.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              SEO Sayfalari
            </h3>
            <ul className="space-y-3">
              {footerLinks.seo.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Iletisim
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone size={16} className="shrink-0 text-gold" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail size={16} className="shrink-0 text-gold" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/40">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
