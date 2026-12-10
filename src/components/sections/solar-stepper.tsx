"use client";

import * as React from "react";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Sun } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { solarLifecycleStages } from "@/data/solar-crm";
import { cn } from "@/lib/utils";

const FUNNEL_WIDTHS = ["100%", "93%", "86%", "79%", "72%", "65%", "58%", "51%"] as const;

export function SolarStepperSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReduced = useReducedMotion();
  const activeStage = solarLifecycleStages[activeIndex] ?? solarLifecycleStages[0]!;
  const nextStage = solarLifecycleStages[activeIndex + 1] ?? null;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % solarLifecycleStages.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + solarLifecycleStages.length) % solarLifecycleStages.length);
    }
  };

  return (
    <section className="border-border dark:bg-surface/50 border-b bg-[#fff9f2] py-16 sm:py-20">
      <div className="container-page space-y-12">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Badge variant="accent">
            <Sun aria-hidden="true" className="h-3 w-3" />
            Flagship Product • Solar EPC CRM
          </Badge>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Every solar project tracked across <AnimatedCounter claimId="solarLifecycleStages" />{" "}
            stages, from enquiry to AMC.
          </h2>
          <p className="text-text-secondary text-base">
            Click or hover any funnel stage to inspect how leads move smoothly through survey,
            quotations, DCR/WCR compliance, subsidy, and AMC.
          </p>
        </div>

        {/* Left Dynamic 8-Layer Tapered Funnel + Right Stacked Stage Cards */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Inverted Pyramid / Tapered CRM Funnel */}
          <div
            role="tablist"
            aria-label="Solar EPC CRM 8-stage project funnel"
            className="mx-auto flex w-full max-w-[480px] flex-col items-center gap-1.5 lg:col-span-6"
          >
            {solarLifecycleStages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              const width = FUNNEL_WIDTHS[idx] ?? "51%";
              return (
                <m.button
                  key={stage.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: isSelected ? 1.025 : 1,
                        }
                  }
                  transition={{ duration: 0.18 }}
                  style={{
                    width,
                    clipPath: "polygon(0% 0%, 100% 0%, 96.2% 100%, 3.8% 100%)",
                  }}
                  className={cn(
                    "focus-visible:outline-accent relative flex h-12 cursor-pointer items-center justify-center rounded-t-xl px-6 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-[52px]",
                    isSelected
                      ? "bg-gradient-to-b from-[#ff9433] to-[#ff7a00] text-[#111827] shadow-[0_8px_20px_-6px_rgba(255,122,0,0.45)]"
                      : "bg-surface text-text hover:bg-surface-muted dark:bg-surface-elevated shadow-[0_2px_8px_rgba(22,29,45,0.06)]"
                  )}
                >
                  {/* Subtle top ellipse rim highlight for 3D funnel depth */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-2 rounded-t-xl",
                      isSelected ? "bg-white/20" : "bg-black/[0.03] dark:bg-white/[0.04]"
                    )}
                  />
                  <span className="relative z-10 flex items-center gap-2 text-xs font-bold tracking-tight whitespace-nowrap sm:text-sm">
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isSelected ? "text-[#111827]/80" : "text-accent-strong"
                      )}
                    >
                      {stage.stepNumber}
                    </span>
                    <span>{stage.shortTitle}</span>
                  </span>
                </m.button>
              );
            })}
          </div>

          {/* Right: 3 Stacked Dynamic Stage Cards */}
          <div role="tabpanel" aria-label={activeStage.title} className="space-y-4 lg:col-span-6">
            {/* Card 1: Active Stage Detail */}
            <div className="border-accent/35 bg-surface rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-sm)]">
              <div className="flex items-start gap-3.5">
                <span className="bg-accent text-on-accent flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold">
                  1
                </span>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-accent-strong font-mono text-xs font-semibold">
                      Stage {activeStage.stepNumber}
                    </span>
                    <span className="text-text-muted text-xs">
                      • Owner: {activeStage.ownerRole}
                    </span>
                  </div>
                  <h3 className="text-text text-xl font-bold">{activeStage.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Captured Outputs */}
            <div className="border-border bg-surface rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-sm)]">
              <div className="flex items-start gap-3.5">
                <span className="bg-accent-subtle text-accent-strong flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold">
                  2
                </span>
                <div className="flex-1 space-y-2.5">
                  <h4 className="text-text text-base font-bold">
                    Captured &amp; verified in {activeStage.shortTitle}
                  </h4>
                  <ul className="space-y-2">
                    {activeStage.keyOutputs.map((output) => (
                      <li
                        key={output}
                        className="text-text-secondary flex items-center gap-2.5 text-sm"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="text-success h-4 w-4 shrink-0"
                        />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 3: Next Stage Handoff & Controls */}
            <div className="border-border bg-surface rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-sm)]">
              <div className="flex items-start gap-3.5">
                <span className="bg-accent-subtle text-accent-strong flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold">
                  3
                </span>
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="text-text text-base font-bold">
                      {nextStage
                        ? `Hands off directly to ${nextStage.stepNumber} ${nextStage.shortTitle}`
                        : "Loops into recurring AMC & service renewals"}
                    </h4>
                    <p className="text-text-muted mt-1 text-xs">
                      {nextStage
                        ? `Next owner: ${nextStage.ownerRole} — no re-typing customer details.`
                        : "Automated cleaning alerts, warranty logs, and annual renewal reminders."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label="Previous funnel stage"
                        disabled={activeIndex === 0}
                        onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                      >
                        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                        Prev
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label="Next funnel stage"
                        disabled={activeIndex === solarLifecycleStages.length - 1}
                        onClick={() =>
                          setActiveIndex((i) => Math.min(solarLifecycleStages.length - 1, i + 1))
                        }
                      >
                        Next
                        <ChevronRight aria-hidden="true" className="h-4 w-4" />
                      </Button>
                    </div>

                    <Link
                      href="/solutions/solar-crm"
                      className="text-accent-strong inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                    >
                      Explore full Solar CRM{" "}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
