import { cn } from "@/lib/utils/cn";
import { type TextareaHTMLAttributes, forwardRef } from "react";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full resize-none rounded-sm border border-gray-200 bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold",
      className,
    )}
    rows={5}
    {...props}
  />
));
Textarea.displayName = "Textarea";
