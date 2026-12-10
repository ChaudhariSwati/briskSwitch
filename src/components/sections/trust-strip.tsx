"use client";

import * as React from "react";
import Image from "next/image";
import { Briefcase, Building2, Dumbbell, Stethoscope, Sun, type LucideIcon } from "lucide-react";
import { clients, type ClientCategory, type ClientLogo } from "@/data/clients";
import { cn } from "@/lib/utils";

type FilterValue = "All Clients" | ClientCategory;

const FILTER_TABS: Array<{
  value: FilterValue;
  icon?: LucideIcon;
}> = [
  { value: "All Clients" },
  { value: "Solar Energy", icon: Sun },
  { value: "Healthcare", icon: Stethoscope },
  { value: "Real Estate", icon: Building2 },
  { value: "Business", icon: Briefcase },
  { value: "Fitness & Gym", icon: Dumbbell },
];

function getCategoryBadgeClasses(badge: ClientLogo["badgeLabel"]): string {
  switch (badge) {
    case "SOLAR":
      return "border-accent/30 bg-accent-subtle text-accent-strong";
    case "HEALTHCARE":
      return "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300";
    case "REAL ESTATE":
      return "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300";
    case "BUSINESS":
      return "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300";
    case "FITNESS":
      return "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300";
  }
}

export function TrustStrip() {
  const [selectedCategory, setSelectedCategory] = React.useState<FilterValue>("All Clients");

  const visibleClients = React.useMemo(() => {
    if (selectedCategory === "All Clients") return clients;
    return clients.filter((client) => client.category === selectedCategory);
  }, [selectedCategory]);

  const countFor = (value: FilterValue) =>
    value === "All Clients" ? clients.length : clients.filter((c) => c.category === value).length;

  return (
    <div className="border-border/80 bg-surface/65 border-t py-10 sm:py-12">
      <div className="container-page space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
              Our Clients
            </p>
            <h2 className="text-text mt-1 text-xl font-bold sm:text-2xl">
              Trusted by growing businesses across Nagpur
            </h2>
          </div>
          <p className="text-text-muted text-xs">
            Filter by industry to view active client partners
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter clients by industry"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedCategory === tab.value;
            const count = countFor(tab.value);
            return (
              <button
                key={tab.value}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(tab.value)}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-text text-bg border-text shadow-xs"
                    : "border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text"
                )}
              >
                {Icon && (
                  <Icon
                    aria-hidden="true"
                    className={cn("h-3.5 w-3.5", isActive ? "text-accent" : "text-text-muted")}
                  />
                )}
                <span>{tab.value}</span>
                <span
                  className={cn(
                    "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[11px]",
                    isActive ? "bg-bg/20 text-bg" : "bg-surface-muted text-text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Client Card Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleClients.map((client) => (
            <article
              key={client.id}
              className="border-border bg-surface hover:border-border-strong flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border p-4 shadow-xs transition-colors"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className={cn(
                    "border-border flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-md)] border p-1.5",
                    client.darkLogoSurface ? "bg-[#0a0a0a]" : "bg-white"
                  )}
                >
                  <Image
                    src={client.logoPath}
                    alt={`${client.name} logo`}
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 space-y-1">
                  <h3 className="text-text text-sm leading-snug font-bold">{client.name}</h3>
                  <p className="text-text-muted flex items-center gap-1.5 text-xs">
                    <span
                      aria-hidden="true"
                      className="bg-success inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span className="text-success font-medium">Active Client</span>
                    <span aria-hidden="true">·</span>
                    <span>{client.sector}</span>
                  </p>
                </div>
              </div>

              <span
                className={cn(
                  "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap uppercase",
                  getCategoryBadgeClasses(client.badgeLabel)
                )}
              >
                {client.badgeLabel}
              </span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
