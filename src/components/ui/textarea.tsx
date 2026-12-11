import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "border-border-strong bg-surface text-text placeholder:text-text-muted aria-[invalid=true]:border-danger flex min-h-[120px] w-full rounded-[var(--radius-md)] border px-3.5 py-3 text-base transition-colors focus-visible:border-[#ff7a00] focus-visible:ring-2 focus-visible:ring-[#ff7a00]/25 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#ff7a00] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
