"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Laptop,
  Lightbulb,
  MonitorCheck,
  Rocket,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SdlcStage {
  id: string;
  stepNumber: string;
  title: string;
  shortDesc: string;
  tagline: string;
  description: string;
  activities: string[];
  output: string;
  icon: LucideIcon;
}

const SDLC_STAGES: SdlcStage[] = [
  {
    id: "gather-info",
    stepNumber: "01",
    title: "Gather Info from Companies",
    shortDesc: "Understand business needs and goals",
    tagline: "Mapping how your team really works today.",
    description:
      "We sit with company owners and floor staff to understand daily registers, spreadsheets, WhatsApp handoffs, and exact operational bottlenecks before writing a single line of code.",
    activities: [
      "Audit current Excel, paper & WhatsApp flows",
      "Interview owners, sales, and field staff",
      "Identify approval & reporting pain points",
      "Capture compliance & PDF format needs",
    ],
    output: "Clear requirement brief & workflow map",
    icon: Building2,
  },
  {
    id: "planning",
    stepNumber: "02",
    title: "Planning",
    shortDesc: "Define roadmap, scope & timeline",
    tagline: "Turning requirements into a clear build roadmap.",
    description:
      "We lock the exact modules, user roles, database structure, and weekly delivery schedule so you know what ships first and what everything costs.",
    activities: [
      "Analyze requirements and technical feasibility",
      "Plan weekly build sprints and milestones",
      "Choose reliable, maintainable architecture",
      "Lock delivery dates and scope",
    ],
    output: "Detailed project plan & milestone timeline",
    icon: CalendarCheck2,
  },
  {
    id: "prototype",
    stepNumber: "03",
    title: "Prototype",
    shortDesc: "Create a working prototype",
    tagline: "Turning ideas into a working model.",
    description:
      "We create an interactive prototype so your team can click through screens, validate layouts, and give early feedback before full-scale engineering.",
    activities: [
      "Design clean, staff-friendly UI/UX screens",
      "Build a clickable functional prototype",
      "Test core daily workflows early",
      "Refine screen flow based on team feedback",
    ],
    output: "Interactive prototype ready for review",
    icon: Laptop,
  },
  {
    id: "finalization",
    stepNumber: "04",
    title: "Finalization & Improvement",
    shortDesc: "Refine features based on feedback",
    tagline: "Polishing every edge case with your feedback.",
    description:
      "We wire up real business rules, GST/PDF generation, role permissions, and edge-case checks—iterating directly with your team until every screen feels effortless.",
    activities: [
      "Implement role-based permissions & validations",
      "Test calculations, PDF exports & mobile views",
      "Incorporate owner & staff review feedback",
      "Run full speed, security & data checks",
    ],
    output: "Finalized, production-ready software build",
    icon: BadgeCheck,
  },
  {
    id: "deployment",
    stepNumber: "05",
    title: "Deployment",
    shortDesc: "Launch the product into production",
    tagline: "Smooth go-live with your data & trained staff.",
    description:
      "We migrate your existing Excel/CSV records cleanly, configure domain and security settings, and train your staff in Nagpur or on a live walkthrough.",
    activities: [
      "Import existing customer & stock sheets cleanly",
      "Launch on secure cloud hosting with HTTPS",
      "Run hands-on training for every user role",
      "Verify live enquiries, alerts & backups",
    ],
    output: "Live production system & trained team",
    icon: Rocket,
  },
  {
    id: "maintenance",
    stepNumber: "06",
    title: "Maintenance",
    shortDesc: "Monitor, support and enhance",
    tagline: "Continuous monitoring, support, and upgrades.",
    description:
      "Software is never fire-and-forget. We monitor system health, maintain automated backups, provide same-day WhatsApp/phone support, and add new modules as your company grows.",
    activities: [
      "24×7 uptime monitoring & encrypted backups",
      "Direct phone & WhatsApp support from Nagpur",
      "Update workflows as business rules evolve",
      "Roll out phase-two modules & reports",
    ],
    output: "Reliable operations & continuous improvements",
    icon: Wrench,
  },
];

function StageVisualIllustration({ stage }: { stage: SdlcStage }) {
  switch (stage.id) {
    case "gather-info":
      return (
        <div className="relative rounded-2xl border border-[#ff7a00]/20 bg-gradient-to-br from-[#fff8ee] to-[#ffedd5]/60 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#c2410c] shadow-xs">
              Discovery Audit
            </span>
            <Lightbulb aria-hidden="true" className="h-4 w-4 text-[#ff7a00]" />
          </div>
          <div className="space-y-2">
            {[
              { label: "Company Goals", val: "Unified CRM & Billing" },
              { label: "Current Bottleneck", val: "Scattered Excel & WhatsApp" },
              { label: "User Roles Mapped", val: "Sales, Survey, Accounts, Admin" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-[11px] shadow-xs"
              >
                <span className="text-text-muted font-medium">{row.label}</span>
                <span className="text-text font-bold">{row.val}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "planning":
      return (
        <div className="relative rounded-2xl border border-[#ff7a00]/20 bg-gradient-to-br from-[#fff8ee] to-[#ffedd5]/60 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#c2410c] shadow-xs">
              Project Plan
            </span>
            <span className="font-mono text-[10px] font-semibold text-[#161d2d]">
              Setu Architecture
            </span>
          </div>
          <div className="rounded-xl bg-white p-3 shadow-xs">
            <div className="space-y-2 text-[11px]">
              {[
                { label: "Timeline", detail: "Weekly sprint milestones" },
                { label: "Tech Stack", detail: "Fast web app + cloud DB" },
                { label: "Milestones", detail: "Prototype → Build → Launch" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#161d2d]">
                    <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#ff7a00]" />
                    {item.label}
                  </span>
                  <span className="text-text-muted">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "prototype":
      return (
        <div className="relative rounded-2xl border border-[#ff7a00]/20 bg-gradient-to-br from-[#fff8ee] to-[#ffedd5]/60 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#161d2d] shadow-xs">
              <Sparkles aria-hidden="true" className="h-3 w-3 text-[#ff7a00]" />
              UI/UX
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#161d2d] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
              &lt;/&gt; Prototype
            </span>
          </div>
          {/* Mini Laptop Wireframe Card */}
          <div className="rounded-xl border border-[#161d2d]/10 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#e5e7eb]" />
              <span className="h-2 w-2 rounded-full bg-[#e5e7eb]" />
              <span className="h-2 w-2 rounded-full bg-[#ff7a00]" />
              <span className="ml-1 h-2 w-24 rounded-full bg-[#f3f4f6]" />
            </div>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-5 rounded-lg bg-[#fff8ee] p-2">
                <div className="h-10 w-full rounded-md bg-[#ff7a00]/20" />
                <div className="mt-1.5 h-2 w-3/4 rounded-full bg-[#ff7a00]/40" />
              </div>
              <div className="col-span-7 space-y-1.5">
                <div className="h-2.5 w-4/5 rounded-full bg-[#161d2d]/15" />
                <div className="h-2 w-full rounded-full bg-[#161d2d]/10" />
                <div className="h-2 w-2/3 rounded-full bg-[#161d2d]/10" />
                <div className="mt-2 inline-block rounded-full bg-[#ff7a00] px-3 py-1 text-[9px] font-bold text-[#111827]">
                  Interactive Flow
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "finalization":
      return (
        <div className="relative rounded-2xl border border-[#ff7a00]/20 bg-gradient-to-br from-[#fff8ee] to-[#ffedd5]/60 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#c2410c] shadow-xs">
              Quality &amp; Feedback
            </span>
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#15803d]" />
          </div>
          <div className="space-y-2">
            {[
              { item: "Staff Feedback Refinements", tag: "Approved" },
              { item: "Mobile & Print PDF Checks", tag: "Passed" },
              { item: "Role Permissions & Security", tag: "Verified" },
            ].map((row) => (
              <div
                key={row.item}
                className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-[11px] shadow-xs"
              >
                <span className="font-medium text-[#161d2d]">{row.item}</span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9.5px] font-bold text-[#15803d]">
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "deployment":
      return (
        <div className="relative rounded-2xl border border-[#ff7a00]/20 bg-gradient-to-br from-[#fff8ee] to-[#ffedd5]/60 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#15803d]">
              <Rocket aria-hidden="true" className="h-3 w-3" />
              Live in Production
            </span>
            <Database aria-hidden="true" className="h-4 w-4 text-[#ff7a00]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white p-2.5 shadow-xs">
              <p className="text-[10px] text-[#6B7280]">Data Migration</p>
              <p className="mt-0.5 text-xs font-bold text-[#161d2d]">Excel Imported</p>
            </div>
            <div className="rounded-xl bg-white p-2.5 shadow-xs">
              <p className="text-[10px] text-[#6B7280]">Onboarding</p>
              <p className="mt-0.5 text-xs font-bold text-[#161d2d]">Staff Trained</p>
            </div>
            <div className="col-span-2 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[11px] shadow-xs">
              <span className="font-semibold text-[#161d2d]">HTTPS &amp; Cloud Sync</span>
              <span className="font-mono text-[10px] font-bold text-[#15803d]">ACTIVE</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative rounded-2xl border border-[#ff7a00]/20 bg-gradient-to-br from-[#fff8ee] to-[#ffedd5]/60 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#c2410c] shadow-xs">
              <MonitorCheck aria-hidden="true" className="h-3 w-3 text-[#ff7a00]" />
              Ongoing Care
            </span>
            <Settings aria-hidden="true" className="h-4 w-4 text-[#ff7a00]" />
          </div>
          <div className="space-y-2">
            {[
              { label: "Automated Backups", status: "Daily Encrypted" },
              { label: "Nagpur Support", status: "Same-Day Help" },
              { label: "Feature Enhancements", status: "Continuous" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-[11px] shadow-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-[#161d2d]">
                  <Cpu aria-hidden="true" className="h-3 w-3 text-[#ff7a00]" />
                  {row.label}
                </span>
                <span className="font-mono text-[10px] font-bold text-[#c2410c]">{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export function SdlcWorkflowSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeStage = SDLC_STAGES[activeIndex] ?? SDLC_STAGES[0]!;
  const nextStage = SDLC_STAGES[activeIndex + 1] ?? null;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % SDLC_STAGES.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + SDLC_STAGES.length) % SDLC_STAGES.length);
    }
  };

  return (
    <section
      aria-labelledby="sdlc-workflow-heading"
      className="border-border border-b bg-gradient-to-b from-[#fff9f2] via-[#fff6eb] to-[#fffaf3] py-12 sm:py-20"
    >
      <div className="container-page space-y-7 sm:space-y-10">
        {/* Centered Header matching reference */}
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ff7a00]/25 bg-white px-3.5 py-1 text-xs font-semibold text-[#c2410c] shadow-xs">
            <Code2 aria-hidden="true" className="h-3.5 w-3.5 text-[#ff7a00]" />
            <span>Setu Solution Workflow</span>
          </div>
          <h2 id="sdlc-workflow-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            From Idea to{" "}
            <span className="text-accent-strong underline decoration-[#ff7a00]/60 decoration-4 underline-offset-4">
              Impact.
            </span>
          </h2>
          <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
            Our streamlined 6-stage product development workflow ensures every system is thoughtfully
            planned, prototyped, built, and continuously improved.
          </p>
        </div>

        {/* Top Horizontal 6-Stage Overview Strip (swipeable on mobile, 6-col grid on desktop) */}
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pt-3 pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
          {SDLC_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                className={cn(
                  "group relative flex min-w-[152px] shrink-0 cursor-pointer snap-start flex-col items-center rounded-2xl border p-3.5 text-center transition-all duration-150 sm:p-4 lg:min-w-0",
                  isSelected
                    ? "border-[#ff7a00] bg-white shadow-[0_10px_24px_-8px_rgba(255,122,0,0.28)]"
                    : "border-border bg-white/80 hover:border-[#ff7a00]/50 hover:bg-white"
                )}
              >
                <span
                  className={cn(
                    "absolute -top-2.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold transition-colors",
                    isSelected
                      ? "bg-[#ff7a00] text-[#111827]"
                      : "bg-[#ffedd5] text-[#c2410c]"
                  )}
                >
                  {stage.stepNumber}
                </span>
                <span
                  className={cn(
                    "mt-2 flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                    isSelected
                      ? "bg-[#ff7a00]/15 text-[#c2410c]"
                      : "bg-[#fff4e6] text-[#ff7a00] group-hover:bg-[#ff7a00]/15"
                  )}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="text-text mt-2.5 text-xs leading-snug font-bold">
                  {stage.title}
                </span>
                <span className="text-text-muted mt-1 text-[11px] leading-snug">
                  {stage.shortDesc}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Split: Left Vertical Stepper + Right Stage Detail Card */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Vertical Connected Timeline (desktop only; mobile uses swipe strip above) */}
          <div
            role="tablist"
            aria-label="Setu Solution SDLC workflow stages"
            className="relative hidden flex-col justify-between gap-2.5 lg:col-span-4 lg:flex"
          >
            {/* Vertical connector line behind badges */}
            <span
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[17px] w-0.5 bg-[#ff7a00]/25"
            />

            {SDLC_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="group relative flex cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
                >
                  {/* Step circle */}
                  <span
                    className={cn(
                      "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all",
                      isSelected
                        ? "border-[#ff7a00] bg-[#ff7a00] text-[#111827] shadow-[0_6px_14px_-4px_rgba(255,122,0,0.6)]"
                        : "border-[#ff7a00]/35 bg-white text-[#c2410c] group-hover:border-[#ff7a00]"
                    )}
                  >
                    {stage.stepNumber}
                  </span>

                  {/* Pill row */}
                  <span
                    className={cn(
                      "flex flex-1 items-center gap-3 rounded-2xl border px-3.5 py-2.5 transition-all",
                      isSelected
                        ? "border-[#ff7a00] bg-gradient-to-r from-[#ff902b] to-[#ff7a00] text-[#111827] shadow-[0_10px_24px_-8px_rgba(255,122,0,0.45)]"
                        : "border-border bg-white text-[#161d2d] group-hover:border-[#ff7a00]/50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                        isSelected ? "bg-white/85 text-[#c2410c]" : "bg-[#fff4e6] text-[#ff7a00]"
                      )}
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-bold">{stage.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Stage Details + Visual Preview */}
          <div
            role="tabpanel"
            aria-label={activeStage.title}
            className="border-border flex flex-col justify-between rounded-[24px] border bg-white p-5 shadow-[var(--shadow-md)] sm:p-8 lg:col-span-8"
          >
            <div className="grid items-start gap-6 md:grid-cols-12">
              {/* Left Copy & Checklist */}
              <div className="space-y-4 md:col-span-7">
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full bg-[#ffedd5] px-3 py-0.5 font-mono text-xs font-bold text-[#c2410c]">
                    Step {activeStage.stepNumber}
                  </span>
                  <h3 className="text-text text-2xl font-extrabold sm:text-[1.65rem]">
                    {activeStage.title}
                  </h3>
                  <p className="text-text text-sm font-semibold">{activeStage.tagline}</p>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {activeStage.description}
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="border-l-3 border-[#ff7a00] pl-2.5 text-xs font-bold tracking-wide text-[#161d2d] uppercase">
                    What We Do
                  </p>
                  <ul className="space-y-1.5">
                    {activeStage.activities.map((item) => (
                      <li
                        key={item}
                        className="text-text-secondary flex items-center gap-2 text-sm"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#ff7a00]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Stage Illustration */}
              <div className="md:col-span-5">
                <StageVisualIllustration stage={activeStage} />
              </div>
            </div>

            {/* Output Callout */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#ff7a00]/20 bg-[#fff4e6] px-4 py-3">
              <Star aria-hidden="true" className="h-4 w-4 shrink-0 fill-[#ff7a00] text-[#ff7a00]" />
              <div className="text-xs sm:text-sm">
                <span className="font-bold text-[#161d2d]">Output: </span>
                <span className="text-text-secondary font-medium">{activeStage.output}</span>
              </div>
            </div>

            {/* Bottom Next Step + Controls */}
            <div className="border-border mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-4">
              <div className="min-w-0">
                <p className="text-accent-strong font-mono text-[11px] font-bold uppercase">
                  {nextStage ? `Next Step · ${nextStage.stepNumber}` : "Continuous Cycle"}
                </p>
                <p className="text-text truncate text-sm font-bold">
                  {nextStage ? nextStage.title : "Ongoing monitoring & phase-two upgrades"}
                </p>
              </div>

              {/* Progress Dots */}
              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                {SDLC_STAGES.map((s, idx) => (
                  <span
                    key={s.id}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      idx === activeIndex ? "w-5 bg-[#ff7a00]" : "w-2 bg-[#ffedd5]"
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label="Previous workflow step"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                >
                  <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  Prev
                </Button>
                <Button
                  type="button"
                  size="sm"
                  aria-label="Next workflow step"
                  disabled={activeIndex === SDLC_STAGES.length - 1}
                  onClick={() => setActiveIndex((i) => Math.min(SDLC_STAGES.length - 1, i + 1))}
                >
                  Next
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
