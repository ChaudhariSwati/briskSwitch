"use client";

import * as React from "react";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sun } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { solarLifecycleStages } from "@/data/solar-crm";
import { cn } from "@/lib/utils";

export function SolarStepperSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReduced = useReducedMotion();
  const activeStage = solarLifecycleStages[activeIndex] ?? solarLifecycleStages[0]!;

  return (
    <section className="border-border bg-surface/50 border-b py-16 sm:py-20">
      <div className="container-page space-y-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge variant="accent">
              <Sun aria-hidden="true" className="h-3 w-3" />
              Flagship Product • Solar EPC CRM
            </Badge>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Every solar project tracked across <AnimatedCounter claimId="solarLifecycleStages" />{" "}
              stages, from enquiry to AMC.
            </h2>
            <p className="text-text-secondary text-base">
              Built specifically for rooftop solar EPC workflows—including shadow checks, BOM
              quotations, DCR/WCR paperwork, and PM Surya Ghar / DISCOM status tracking.
            </p>
          </div>

          <Button asChild variant="outline" className="self-start lg:self-auto">
            <Link href="/solutions/solar-crm">
              Explore full Solar CRM <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Horizontal Interactive Stepper */}
        <div className="space-y-6">
          <div
            role="tablist"
            aria-label="Solar EPC CRM lifecycle stages"
            className="flex w-full snap-x snap-mandatory flex-nowrap gap-2 overflow-x-auto pb-2 md:grid md:grid-cols-8 md:overflow-visible md:pb-0"
          >
            {solarLifecycleStages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative flex min-w-[120px] shrink-0 cursor-pointer snap-start flex-col items-start rounded-[var(--radius-md)] border px-3 py-3 text-left whitespace-nowrap transition-colors md:min-w-0",
                    isSelected
                      ? "border-accent bg-surface text-text shadow-xs"
                      : "border-border bg-surface/60 text-text-muted hover:border-border-strong hover:text-text"
                  )}
                >
                  <span className="text-accent-ink font-mono text-[11px] font-semibold">
                    {stage.stepNumber}
                  </span>
                  <span className="mt-1 text-xs leading-snug font-semibold">
                    {stage.shortTitle}
                  </span>
                  {isSelected && (
                    <m.span
                      layoutId={prefersReduced ? undefined : "solar-stepper-indicator"}
                      className="bg-accent absolute inset-x-3 bottom-0 h-0.5 rounded-full"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Stage Details Panel */}
          <div
            role="tabpanel"
            aria-label={activeStage.title}
            className="border-border bg-surface grid gap-6 rounded-[var(--radius-xl)] border p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-accent-subtle text-accent-ink rounded-md px-2.5 py-1 font-mono text-xs font-semibold">
                  Stage {activeStage.stepNumber}
                </span>
                <span className="text-text-muted text-xs font-medium">
                  Owner: {activeStage.ownerRole}
                </span>
              </div>
              <h3 className="text-text text-2xl font-bold">{activeStage.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
                {activeStage.summary}
              </p>
            </div>

            <div className="border-border bg-bg/70 rounded-[var(--radius-lg)] border p-5 lg:col-span-5">
              <p className="text-text-muted text-xs font-semibold tracking-wider uppercase">
                Captured in this stage
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeStage.keyOutputs.map((output) => (
                  <li key={output} className="text-text flex items-center gap-2.5 text-sm">
                    <CheckCircle2 aria-hidden="true" className="text-success h-4 w-4 shrink-0" />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
