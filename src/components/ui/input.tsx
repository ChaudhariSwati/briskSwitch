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
        "border-border-strong bg-surface text-text placeholder:text-text-muted focus-visible:border-accent focus-visible:outline-accent aria-[invalid=true]:border-danger flex h-11 w-full rounded-[var(--radius-md)] border px-3.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";
