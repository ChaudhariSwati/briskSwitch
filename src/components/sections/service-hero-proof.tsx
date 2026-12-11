import Image from "next/image";
import { CheckCircle2, Gauge, MessageSquare, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import type { ServiceConfig } from "@/data/services";

interface ServiceHeroProofProps {
  slug: ServiceConfig["slug"];
}

export function ServiceHeroProof({ slug }: ServiceHeroProofProps) {
  if (slug === "custom-software") {
    return (
      <div
        aria-label="Custom software operations dashboard screenshot"
        className="bg-surface rounded-2xl border border-[#e5e7eb] p-4 shadow-[var(--shadow-md)] sm:p-5"
      >
        <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a00]" />
            <span className="text-text-muted ml-1.5 font-mono text-xs">setu-ops-dashboard</span>
          </div>
          <span className="bg-accent-subtle text-accent-strong rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            Live Workspace View
          </span>
        </div>

        <div className="border-border bg-bg mt-4 overflow-hidden rounded-xl border">
          <Image
            src="/image copy.png"
            alt="Setu Solution custom software module dashboard showing attendance, billing, inventory, and live tracking"
            width={1200}
            height={680}
            className="h-auto w-full object-cover object-top"
            priority
          />
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-text-secondary font-medium">
            21 connected modules built for daily office &amp; field teams
          </span>
          <span className="text-success inline-flex items-center gap-1 font-semibold">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            Role-based access
          </span>
        </div>
      </div>
    );
  }

  if (slug === "websites") {
    return (
      <div
        aria-label="Sample client website preview and speed check"
        className="bg-surface rounded-2xl border border-[#e5e7eb] p-5 shadow-[var(--shadow-md)]"
      >
        <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a00]" />
            <span className="text-text-muted ml-1.5 font-mono text-xs">setusolution.in</span>
          </div>
          <span className="bg-success-subtle text-success inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            <Gauge aria-hidden="true" className="h-3 w-3 shrink-0" />
            Speed Checked
          </span>
        </div>

        {/* Mini site preview */}
        <div className="border-border mt-4 rounded-xl border bg-[#fff8ee] p-4">
          <div className="flex items-center justify-between">
            <span className="text-text text-xs font-extrabold tracking-tight">
              SETU <span className="text-accent">SOLUTION</span>
            </span>
            <span className="bg-accent text-accent-foreground rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
              Book a demo
            </span>
          </div>
          <p className="text-text mt-3 text-base leading-snug font-bold">
            Software your team will actually use.
          </p>
          <p className="text-text-secondary mt-1 text-xs">
            Built for instant mobile loading, local Nagpur search, and one-tap WhatsApp leads.
          </p>
        </div>

        {/* Speed & business proof metrics */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="border-border bg-surface-muted/60 rounded-xl border p-3 text-center">
            <p className="text-success font-mono text-lg font-extrabold">98</p>
            <p className="text-text-muted mt-0.5 text-[11px] font-medium">Speed Score</p>
          </div>
          <div className="border-border bg-surface-muted/60 rounded-xl border p-3 text-center">
            <p className="text-text font-mono text-lg font-extrabold">&lt;1s</p>
            <p className="text-text-muted mt-0.5 text-[11px] font-medium">Mobile Open</p>
          </div>
          <div className="border-border bg-surface-muted/60 rounded-xl border p-3 text-center">
            <p className="text-accent-strong font-mono text-lg font-extrabold">100</p>
            <p className="text-text-muted mt-0.5 text-[11px] font-medium">Google SEO</p>
          </div>
        </div>

        <div className="text-text-muted mt-3.5 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5">
            <Smartphone aria-hidden="true" className="text-accent-ink h-3.5 w-3.5 shrink-0" />
            Zero bloated templates or slow plugins
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Sample WhatsApp lead qualification chat"
      className="bg-surface rounded-2xl border border-[#e5e7eb] p-5 shadow-[var(--shadow-md)]"
    >
      <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="bg-success/15 text-success flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
            <MessageSquare aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-text text-sm font-bold">WhatsApp Lead Assistant</p>
            <p className="text-success text-[11px] font-medium">Auto-qualifies &amp; syncs to CRM</p>
          </div>
        </div>
        <span className="bg-accent-subtle text-accent-strong inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
          <Sparkles aria-hidden="true" className="h-3 w-3 shrink-0" />
          Sample Chat
        </span>
      </div>

      <div className="mt-4 space-y-2.5 rounded-xl bg-[#fffaf3] p-3.5 text-xs">
        <div className="border-border bg-surface max-w-[85%] rounded-xl rounded-tl-xs border px-3 py-2">
          <p className="text-text-muted mb-0.5 text-[10px] font-semibold">Customer • 11:04 AM</p>
          <p className="text-text leading-relaxed">
            Hi, I need a 5 kW rooftop solar quote in Hingna. Monthly bill is around ₹5,200.
          </p>
        </div>

        <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-xs bg-[#ff7a00]/12 px-3 py-2">
          <p className="text-accent-strong mb-0.5 text-[10px] font-semibold">
            Setu Assistant • Instant
          </p>
          <p className="text-text leading-relaxed">
            Thanks! A 5 kW system fits a ₹5,200 bill well. Is your roof RCC concrete or tin shed?
          </p>
        </div>

        <div className="border-border bg-surface max-w-[70%] rounded-xl rounded-tl-xs border px-3 py-2">
          <p className="text-text-muted mb-0.5 text-[10px] font-semibold">Customer • 11:05 AM</p>
          <p className="text-text">RCC concrete roof.</p>
        </div>

        <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-xs bg-[#ff7a00]/12 px-3 py-2">
          <p className="text-accent-strong mb-0.5 text-[10px] font-semibold">
            Setu Assistant • Synced
          </p>
          <p className="text-text leading-relaxed">
            Saved to your CRM as Lead #SL-408 &amp; notified your survey engineer for a visit.
          </p>
        </div>
      </div>

      <div className="text-success mt-3.5 flex items-center gap-1.5 text-xs font-semibold">
        <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        Leads flow straight into your CRM with zero copy-pasting
      </div>
    </div>
  );
}
