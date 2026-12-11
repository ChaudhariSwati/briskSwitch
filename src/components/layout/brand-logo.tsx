import * as React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  showSubtitle?: boolean;
  className?: string;
  markClassName?: string;
}

/**
 * Setu Solution brand mark + wordmark.
 */
export function BrandLogo({ showSubtitle = false, className, markClassName }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <Image
        src={siteConfig.brand.logoMarkPath}
        alt=""
        width={36}
        height={36}
        priority
        aria-hidden="true"
        className={cn("h-9 w-9 shrink-0 object-contain", markClassName)}
      />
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
