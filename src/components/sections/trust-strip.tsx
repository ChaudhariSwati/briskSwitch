"use client";

import * as React from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { clients } from "@/data/clients";
import { cn } from "@/lib/utils";

export function TrustStrip() {
  const [paused, setPaused] = React.useState(false);

  // Dynamically duplicate the clients array from data/clients.ts for a seamless infinite loop
  const sliderItems = React.useMemo(() => [...clients, ...clients], []);

  return (
    <div className="border-border/80 dark:bg-surface/65 border-t bg-[#fffaf3] py-10 sm:py-12">
      <div className="container-page relative mb-8 flex flex-col items-center text-center">
        <p className="text-accent-strong font-mono text-xs font-semibold tracking-[0.16em] uppercase">
          Our Clients
        </p>
        <h2 className="text-text mt-2 text-2xl font-bold sm:text-3xl">
          Trusted by businesses across Nagpur &amp; India
        </h2>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? "Play client logo slider" : "Pause client logo slider"}
          className="border-border bg-surface text-text-muted hover:text-text mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors sm:absolute sm:top-0 sm:right-8 sm:mt-0"
        >
          {paused ? (
            <>
              <Play aria-hidden="true" className="h-3 w-3" />
              Play
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="h-3 w-3" />
              Pause
            </>
          )}
        </button>
      </div>

      {/* Seamless Moving Logo Slider */}
      <div className="marquee-group relative overflow-hidden">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="dark:from-surface pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#fffaf3] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="dark:from-surface pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#fffaf3] to-transparent sm:w-24"
        />

        <div
          className={cn(
            "animate-marquee flex w-max items-center gap-10 px-6 sm:gap-14",
            paused && "[animation-play-state:paused]"
          )}
        >
          {sliderItems.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              tabIndex={0}
              aria-label={`${client.name} — ${client.sector}`}
              title={`${client.name} (${client.sector})`}
              className={cn(
                "flex h-14 shrink-0 items-center justify-center rounded-[var(--radius-md)] px-3 transition-transform duration-150 hover:scale-105 focus-visible:outline-2",
                client.darkLogoSurface
                  ? "bg-[#0a0a0a] py-2"
                  : "dark:bg-white/95 dark:px-3 dark:py-1.5"
              )}
            >
              <Image
                src={client.logoPath}
                alt={client.name}
                width={150}
                height={48}
                className="h-10 w-auto max-w-[140px] object-contain sm:h-11 sm:max-w-[155px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
