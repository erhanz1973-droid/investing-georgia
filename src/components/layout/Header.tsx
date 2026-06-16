"use client";

import { cn } from "@/lib/utils/cn";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/properties", label: "Projeler" },
  { href: "/developers", label: "Geliştiriciler" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "Hakkimizda" },
  { href: "/contact", label: "Iletisim" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-navy/95 shadow-lg shadow-black/10 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-display text-xl font-medium tracking-wide text-white lg:text-2xl">
            Investing<span className="text-gold">Georgia</span>
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-white/50 sm:block">
            Gurcistan Gayrimenkul Yatirimi
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium uppercase tracking-wider transition-colors",
                pathname === link.href
                  ? "text-gold"
                  : "text-white/80 hover:text-gold",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-sm bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:bg-gold-light"
          >
            Ucretsiz Analiz
          </Link>
        </nav>

        <button
          type="button"
          className="text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy px-4 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium uppercase tracking-wider",
                  pathname === link.href ? "text-gold" : "text-white/80",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-sm bg-gold px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-navy"
            >
              Ucretsiz Analiz
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
