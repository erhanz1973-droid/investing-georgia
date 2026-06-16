import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "success" | "muted";
  className?: string;
}

const variants = {
  default: "bg-navy text-white",
  gold: "bg-gold/15 text-gold border border-gold/30",
  success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  muted: "bg-gray-100 text-muted",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-medium uppercase tracking-wider",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
