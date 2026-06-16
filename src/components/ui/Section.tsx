import { cn } from "@/lib/utils/cn";
import { Container } from "./Container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  cream?: boolean;
}

export function Section({ children, className, id, dark, cream }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24",
        dark && "bg-navy text-white",
        cream && "bg-cream",
        !dark && !cream && "bg-background",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  light,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center")}>
      {label && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.25em]",
            light ? "text-gold" : "text-gold",
          )}
        >
          {label}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mx-auto mt-4 max-w-2xl text-base leading-relaxed md:text-lg",
            light ? "text-white/70" : "text-muted",
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-6 h-px w-16 bg-gold",
          centered && "mx-auto",
        )}
      />
    </div>
  );
}
