import { cn } from "@/lib/utils/cn";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-navy hover:bg-gold-light font-semibold shadow-lg shadow-gold/20",
  secondary:
    "bg-navy text-white hover:bg-navy-light font-semibold",
  outline:
    "border-2 border-gold text-gold hover:bg-gold hover:text-navy font-semibold",
  ghost: "text-foreground hover:bg-cream",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#20bd5a] font-semibold shadow-lg shadow-[#25D366]/30",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-sm transition-all duration-300 tracking-wide uppercase",
      variants[variant],
      sizes[size],
      className,
    );

    if (href) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";
