import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "border-border-strong bg-surface text-text placeholder:text-text-muted aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:outline-danger flex h-12 w-full rounded-[var(--radius-md)] border px-3.5 py-2 text-base transition-colors focus-visible:border-[#ff7a00] focus-visible:ring-2 focus-visible:ring-[#ff7a00]/25 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#ff7a00] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";
