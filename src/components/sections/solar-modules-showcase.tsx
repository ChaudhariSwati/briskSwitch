"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Box,
  Boxes,
  CheckCircle2,
  CheckSquare,
  Database,
  FileCheck2,
  Filter,
  Fingerprint,
  GitBranch,
  MapPin,
  MessageSquare,
  Navigation,
  PieChart,
  ReceiptIndianRupee,
  ShieldCheck,
  ShoppingCart,
  Sun,
  SunMedium,
  Truck,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { solarCrmModules, type SolarCrmModule, type SolarModuleCategory } from "@/data/solar-crm";
import { cn } from "@/lib/utils";

const MODULE_ICONS: Record<SolarCrmModule["iconKey"], LucideIcon> = {
  filter: Filter,
  bell: BellRing,
  fileCheck: FileCheck2,
  boxes: Boxes,
  truck: Truck,
  users: Users,
  userCheck: UserCheck,
  mapPin: MapPin,
  navigation: Navigation,
  checkSquare: CheckSquare,
  fingerprint: Fingerprint,
  receipt: ReceiptIndianRupee,
  sun: SunMedium,
  box: Box,
  cart: ShoppingCart,
  message: MessageSquare,
  barChart: BarChart3,
  shield: ShieldCheck,
  pieChart: PieChart,
  gitBranch: GitBranch,
  database: Database,
};

const CATEGORIES: Array<"All" | SolarModuleCategory> = [
  "All",
  "Sales & CRM",
  "Field & Design",
  "Compliance & Ops",
  "Reports & Security",
];

export function SolarModulesShowcase() {
  const [selectedCategory, setSelectedCategory] = React.useState<"All" | SolarModuleCategory>(
    "All"
  );
  const [activeId, setActiveId] = React.useState<string>("attendance-tracking");

  const visibleModules = React.useMemo(() => {
    if (selectedCategory === "All") return solarCrmModules;
    return solarCrmModules.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  const activeModule = React.useMemo(() => {
    return (
      visibleModules.find((m) => m.id === activeId) ?? visibleModules[0] ?? solarCrmModules[0]!
    );
  }, [visibleModules, activeId]);

  const ActiveIcon = MODULE_ICONS[activeModule.iconKey];

  return (
    <div className="border-border bg-bg border-t py-12 sm:py-16">
      <div className="container-page space-y-6 sm:space-y-8">
        {/* Header & Category Pills */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <Badge variant="accent">
              <Sun aria-hidden="true" className="h-3 w-3 shrink-0" />
              21 Integrated Modules • Solar EPC CRM
            </Badge>
            <h2 className="text-text text-2xl font-bold sm:text-3xl">
              Explore every module inside the Solar EPC CRM.
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
              Select any module below to see how sales, field surveys, DCR/WCR compliance,
              inventory, attendance, and MIS reporting connect in one workspace.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Solar CRM modules by category"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === "All"
                  ? solarCrmModules.length
                  : solarCrmModules.filter((m) => m.category === category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors",
                    isSelected
                      ? "border-accent bg-accent text-on-accent shadow-xs"
                      : "border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "font-mono text-[11px]",
                      isSelected ? "text-on-accent/80" : "text-text-muted"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Module Card Grid (2-col on mobile phones >=380px, 4-col on desktop) */}
        <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {visibleModules.map((mod) => {
            const Icon = MODULE_ICONS[mod.iconKey];
            const isActive = activeModule.id === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(mod.id)}
                onMouseEnter={() => setActiveId(mod.id)}
                className={cn(
                  "group flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-lg)] border p-2.5 text-left transition-all duration-150 sm:gap-3.5 sm:p-3.5",
                  isActive
                    ? "border-accent bg-surface shadow-[var(--shadow-sm)]"
                    : "border-border bg-surface hover:border-accent/50"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] transition-colors sm:h-11 sm:w-11",
                    isActive
                      ? "bg-accent text-white"
                      : "bg-accent-subtle text-accent-strong group-hover:bg-accent group-hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-xs leading-snug font-bold transition-colors sm:text-sm",
                      isActive ? "text-accent-strong" : "text-text"
                    )}
                  >
                    {mod.title}
                  </span>
                  <span className="text-text-muted mt-0.5 block truncate font-mono text-[9.5px] font-medium tracking-wider uppercase sm:text-[10px]">
                    {mod.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Selected Module Inspector Bar */}
        <div
          role="region"
          aria-live="polite"
          aria-label={`Selected module details: ${activeModule.title}`}
          className="border-border-strong bg-surface grid gap-5 rounded-[var(--radius-xl)] border p-4 shadow-[var(--shadow-sm)] sm:gap-6 sm:p-6 lg:grid-cols-12 lg:items-center"
        >
          <div className="flex items-start gap-4 lg:col-span-7">
            <div className="bg-accent flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-white">
              <ActiveIcon aria-hidden="true" className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-accent-strong font-mono text-[11px] font-semibold uppercase">
                  {activeModule.subtitle}
                </span>
                <span className="text-text-muted text-xs">• {activeModule.category}</span>
              </div>
              <h3 className="text-text text-lg font-bold">{activeModule.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {activeModule.description}
              </p>
            </div>
          </div>

          <div className="border-border flex flex-col gap-4 border-t pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <ul className="flex flex-wrap gap-2">
              {activeModule.highlights.map((item) => (
                <li
                  key={item}
                  className="border-border bg-bg text-text-secondary inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
                >
                  <CheckCircle2 aria-hidden="true" className="text-success h-3.5 w-3.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="sm">
                <Link href="/solutions/solar-crm">
                  Explore full Solar CRM <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="#lead-form">Book a demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
