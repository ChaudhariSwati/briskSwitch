import * as React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  showSubtitle?: boolean;
  className?: string;
  markClassName?: string;
}

/**
 * Setu Solution vector logo faithful to the official S-bridge mark:
 * upper dark/light-adaptive S + bridge pylon/arch, lower #ff7a00 S + suspension cables.
 */
export function BrandLogo({ showSubtitle = false, className, markClassName }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn("h-9 w-9 shrink-0", markClassName)}
      >
        <path
          d="M47 10H26C16.6 10 11 14.9 11 21.8C11 27.6 14.8 31.3 22.8 33.1L16.5 34.9C13.6 35.7 11.4 36.8 10.2 37.9C15.5 35.2 23.6 33.1 32 32.3C24.2 30.8 20.6 28.1 20.6 22.4C20.6 18.4 23.4 16.5 29.2 16.5H47V10Z"
          className="fill-text"
        />
        <path
          d="M52.8 39.2C52.8 34.4 49.4 31.4 42.1 29.9L36.2 31.5C41.4 33.2 43.4 35.4 43.4 39.6C43.4 44.3 39.8 46.7 32.8 46.7H15V54H35.5C46.2 54 52.8 48.2 52.8 39.2Z"
          fill="#FF7A00"
        />
        <path
          d="M9.5 38.8C19.5 31.8 38.5 31.2 54.5 37.6"
          className="stroke-text"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M32 19V34.5" className="stroke-text" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="28.5" y="17.5" width="7" height="2.4" rx="1.2" className="fill-text" />
        <path
          d="M32 20L17 35.5M32 20L22.5 34M32 20L27 33.2M32 20L37 33.2M32 20L42.5 34.2M32 20L48.5 35.8"
          stroke="#FF7A00"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-text text-[1.08rem] font-extrabold tracking-tight">
          SETU <span className="text-accent">SOLUTION</span>
        </span>
        {showSubtitle && (
          <span className="text-text-muted mt-0.5 text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
            Custom Software Development
          </span>
        )}
      </span>
    </span>
  );
}
