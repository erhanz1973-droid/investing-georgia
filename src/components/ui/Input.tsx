import { cn } from "@/lib/utils/cn";
import { type InputHTMLAttributes, forwardRef } from "react";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "w-full rounded-sm border border-gray-200 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
