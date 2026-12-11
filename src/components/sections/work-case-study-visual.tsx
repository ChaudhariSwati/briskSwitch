"use client";

import * as React from "react";
import {
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gauge,
  MessageSquare,
  Package,
  Pill,
  Send,
  Smartphone,
  Sparkles,
  Stethoscope,
  Sun,
  Truck,
  UserCheck,
  Wrench,
} from "lucide-react";
import { LeadPipelinePhone } from "@/components/sections/lead-pipeline-phone";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. WhatsApp Lead Qualification & Automated AMC Reminders                   */
/* -------------------------------------------------------------------------- */

const WA_SCENARIOS = [
  {
    id: "residential",
    label: "5 kW Home",
    customer: "Nikhil Joshi • Hingna",
    customerMsg: "Hi, need 5 kW rooftop solar quote. Monthly bill is ~₹5,200.",
    botAsk: "Thanks Nikhil! A 5 kW system fits your bill well. Is your roof RCC or tin shed?",
    customerReply: "RCC concrete roof.",
    botConfirm: "Saved as Lead #SL-408 in CRM & assigned site survey for tomorrow 11 AM.",
  },
  {
    id: "commercial",
    label: "25 kW Factory",
    customer: "Vidarbha Agro • MIDC",
    customerMsg: "Looking for 25 kW commercial plant for cold storage unit.",
    botAsk: "Got it! Please share your sanctioned kVA load & 3-phase meter city.",
    customerReply: "40 kVA, Hingna MIDC.",
    botConfirm: "Tagged as Commercial Lead #SL-412 & notified senior estimation engineer.",
  },
] as const;

const AMC_REMINDERS = [
  { id: "amc-1", name: "Rajesh Verma (10 kW)", task: "Q2 Panel Cleaning Due", time: "Sent 09:00 AM", status: "Sent" as const },
  { id: "amc-2", name: "Meera Patil (5 kW)", task: "Inverter Health Check", time: "Scheduled 04:00 PM", status: "Queued" as const },
  { id: "amc-3", name: "Om Sai Residency", task: "AMC Renewal Invoice", time: "Paid via UPI link", status: "Done" as const },
];

function WhatsAppAutomationVisual() {
  const [tab, setTab] = React.useState<"bot" | "amc">("bot");
  const [scenarioIdx, setScenarioIdx] = React.useState(0);
  const [nudgedIds, setNudgedIds] = React.useState<string[]>([]);
  const scenario = WA_SCENARIOS[scenarioIdx] ?? WA_SCENARIOS[0];

  const toggleNudge = (id: string) => {
    setNudgedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="rounded-[24px] border border-black/[0.07] bg-[#F4EFE8] p-4 shadow-[var(--shadow-md)]">
      {/* Top chrome + mode switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#17695A] text-white">
            <MessageSquare aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-bold text-[#1D1417]">WhatsApp &amp; CRM Sync</p>
            <p className="text-[10.5px] text-[#6B5E62]">Auto-qualify &amp; schedule nudges</p>
          </div>
        </div>

        <div className="flex rounded-full bg-white p-0.5 ring-1 ring-black/[0.06]">
          <button
            type="button"
            onClick={() => setTab("bot")}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors",
              tab === "bot" ? "bg-[#17695A] text-white" : "text-[#6B5E62] hover:text-[#1D1417]"
            )}
          >
            Lead Bot
          </button>
          <button
            type="button"
            onClick={() => setTab("amc")}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors",
              tab === "amc" ? "bg-[#17695A] text-white" : "text-[#6B5E62] hover:text-[#1D1417]"
            )}
          >
            AMC Alerts
          </button>
        </div>
      </div>

      {tab === "bot" ? (
        <div className="space-y-3 rounded-2xl bg-white p-3.5">
          <div className="flex items-center justify-between gap-2 border-b border-black/[0.05] pb-2.5">
            <span className="text-[11px] font-semibold text-[#1D1417]">{scenario.customer}</span>
            <div className="flex gap-1">
              {WA_SCENARIOS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScenarioIdx(idx)}
                  className={cn(
                    "cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors",
                    scenarioIdx === idx
                      ? "bg-[#FDF0E3] text-[#A8480A]"
                      : "bg-[#F4EFE8] text-[#6B5E62] hover:text-[#1D1417]"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-[11px]">
            <div className="max-w-[85%] rounded-xl rounded-tl-xs bg-[#F4EFE8] px-3 py-2 text-[#1D1417]">
              {scenario.customerMsg}
            </div>
            <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-xs bg-[#DDEFEA] px-3 py-2 text-[#1D1417]">
              <p className="mb-0.5 text-[9.5px] font-bold text-[#17695A]">Setu Bot · Instant</p>
              {scenario.botAsk}
            </div>
            <div className="max-w-[65%] rounded-xl rounded-tl-xs bg-[#F4EFE8] px-3 py-2 text-[#1D1417]">
              {scenario.customerReply}
            </div>
            <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-xs bg-[#DDEFEA] px-3 py-2 text-[#1D1417]">
              <p className="mb-0.5 flex items-center gap-1 text-[9.5px] font-bold text-[#17695A]">
                <Sparkles aria-hidden="true" className="h-2.5 w-2.5" />
                Synced to CRM
              </p>
              {scenario.botConfirm}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2 rounded-2xl bg-white p-3.5">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6B5E62]">
            <BellRing aria-hidden="true" className="h-3.5 w-3.5 text-[#A8480A]" />
            Scheduled WhatsApp Reminders
          </p>
          {AMC_REMINDERS.map((row) => {
            const isSent = row.status === "Sent" || row.status === "Done" || nudgedIds.includes(row.id);
            return (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-[#FAF7F2] px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold text-[#1D1417]">{row.name}</p>
                  <p className="text-[10px] text-[#6B5E62]">
                    {row.task} · {nudgedIds.includes(row.id) ? "Sent just now" : row.time}
                  </p>
                </div>
                {isSent ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
                    <Check aria-hidden="true" className="h-2.5 w-2.5" />
                    {row.status === "Done" ? "Paid" : "Sent"}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleNudge(row.id)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#17695A] px-2.5 py-1 text-[10px] font-semibold text-white hover:opacity-90"
                  >
                    <Send aria-hidden="true" className="h-2.5 w-2.5" />
                    Send now
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. OPD Queue, Digital Prescriptions & Follow-Up System                     */
/* -------------------------------------------------------------------------- */

const CLINIC_PATIENTS = [
  {
    token: "#T-14",
    name: "Aarav Sharma",
    age: "32y · Follow-up",
    status: "In Cabin" as const,
    lastVisit: "18 Oct 2026 · Viral Fever",
    preset: "Seasonal Fever Pack",
    medicines: ["Paracetamol 650mg — 1-0-1 (3 days)", "Cetirizine 10mg — 0-0-1 (5 days)"],
    fee: "₹400 · Paid",
  },
  {
    token: "#T-15",
    name: "Meera Kulkarni",
    age: "48y · Walk-in",
    status: "Waiting" as const,
    lastVisit: "04 Sep 2026 · BP Check",
    preset: "BP Review Pack",
    medicines: ["Telmisartan 40mg — 1-0-0 (30 days)", "Repeat BP check in 15 days"],
    fee: "₹500 · Pending",
  },
  {
    token: "#T-16",
    name: "Suresh Rao",
    age: "61y · Review",
    status: "Queued" as const,
    lastVisit: "12 Nov 2026 · Sugar Check",
    preset: "Diabetic Review",
    medicines: ["Metformin 500mg — 1-0-1 (30 days)", "Fasting lab follow-up next visit"],
    fee: "₹400 · Paid",
  },
] as const;

function ClinicQueueVisual() {
  const [selectedToken, setSelectedToken] = React.useState<string>(CLINIC_PATIENTS[0].token);
  const [rxPrinted, setRxPrinted] = React.useState(false);

  const active =
    CLINIC_PATIENTS.find((p) => p.token === selectedToken) ?? CLINIC_PATIENTS[0];

  return (
    <div className="rounded-[24px] border border-black/[0.07] bg-[#F4EFE8] p-4 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#17695A] text-white">
            <Stethoscope aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-bold text-[#1D1417]">OPD Queue &amp; Digital Rx</p>
            <p className="text-[10.5px] text-[#6B5E62]">Tap a token to load patient history</p>
          </div>
        </div>
        <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-semibold text-[#15803D]">
          Live Sync
        </span>
      </div>

      {/* Interactive Token Strip */}
      <div className="grid grid-cols-3 gap-2">
        {CLINIC_PATIENTS.map((patient) => {
          const isSelected = patient.token === active.token;
          return (
            <button
              key={patient.token}
              type="button"
              onClick={() => {
                setSelectedToken(patient.token);
                setRxPrinted(false);
              }}
              className={cn(
                "cursor-pointer rounded-xl bg-white p-2.5 text-left transition-all",
                isSelected
                  ? "ring-2 ring-[#17695A]"
                  : "ring-1 ring-black/[0.05] hover:ring-black/[0.15]"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-bold text-[#17695A]">
                  {patient.token}
                </span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[9px] font-semibold",
                    patient.status === "In Cabin"
                      ? "bg-[#DDEFEA] text-[#17695A]"
                      : "bg-[#FDF0E3] text-[#A8480A]"
                  )}
                >
                  {patient.status}
                </span>
              </div>
              <p className="mt-1 truncate text-[11.5px] font-semibold text-[#1D1417]">
                {patient.name}
              </p>
              <p className="truncate text-[9.5px] text-[#8A7D81]">{patient.age}</p>
            </button>
          );
        })}
      </div>

      {/* Doctor Consultation Card */}
      <div className="mt-3 rounded-2xl bg-white p-3.5">
        <div className="flex items-start justify-between gap-2 border-b border-black/[0.05] pb-2.5">
          <div>
            <p className="font-display text-[13px] font-bold text-[#1D1417]">
              {active.token} · {active.name}
            </p>
            <p className="text-[10.5px] text-[#6B5E62]">Last visit: {active.lastVisit}</p>
          </div>
          <span className="rounded-full bg-[#F4EFE8] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1D1417]">
            {active.fee}
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#17695A]">
            <Pill aria-hidden="true" className="h-3 w-3" />
            Quick Preset: {active.preset}
          </p>
          {active.medicines.map((med) => (
            <div
              key={med}
              className="rounded-lg bg-[#FAF7F2] px-2.5 py-1.5 text-[11px] font-medium text-[#1D1417]"
            >
              {med}
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 pt-1">
          <span className="text-[10px] text-[#8A7D81]">Follow-up reminder auto-scheduled</span>
          <button
            type="button"
            onClick={() => setRxPrinted(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#17695A] px-3 py-1 text-[10.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            {rxPrinted ? (
              <>
                <Check aria-hidden="true" className="h-3 w-3" />
                Rx Ready
              </>
            ) : (
              <>
                <FileText aria-hidden="true" className="h-3 w-3" />
                Print Rx
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Fast Mobile-First Solar Website & Enquiry Funnel                        */
/* -------------------------------------------------------------------------- */

const BILL_TIERS = [
  { id: "low", bill: "₹2,500/mo", size: "3 kW", savings: "Up to ₹2,200/mo saved", subsidy: "PM Surya Ghar eligible" },
  { id: "mid", bill: "₹5,500/mo", size: "5 kW", savings: "Up to ₹4,900/mo saved", subsidy: "Ideal for 3BHK homes" },
  { id: "high", bill: "₹12,000/mo", size: "10 kW", savings: "Up to ₹11,000/mo saved", subsidy: "Home + EV / Commercial" },
] as const;

function SolarWebsiteFunnelVisual() {
  const [tierIdx, setTierIdx] = React.useState(1);
  const tier = BILL_TIERS[tierIdx] ?? BILL_TIERS[1];

  return (
    <div className="rounded-[24px] border border-black/[0.07] bg-[#F4EFE8] p-4 shadow-[var(--shadow-md)]">
      {/* Mini Browser Chrome */}
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D1C9]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D1C9]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a00]" />
          <span className="ml-1.5 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#6B5E62]">
            nagpursolar.in
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-semibold text-[#15803D]">
          <Gauge aria-hidden="true" className="h-3 w-3" />
          98 Speed
        </span>
      </div>

      {/* Live Interactive Site Card */}
      <div className="rounded-2xl bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#A8480A]">
            <Sun aria-hidden="true" className="h-3.5 w-3.5 text-[#ff7a00]" />
            Instant Rooftop Estimator
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-[#6B5E62]">
            <Smartphone aria-hidden="true" className="h-3 w-3" />
            Mobile-First
          </span>
        </div>

        <p className="mt-2 text-xs font-semibold text-[#1D1417]">
          Tap your monthly electricity bill:
        </p>

        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {BILL_TIERS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTierIdx(idx)}
              className={cn(
                "cursor-pointer rounded-xl border px-2 py-2 text-center text-[11px] font-bold transition-colors",
                tierIdx === idx
                  ? "border-[#ff7a00] bg-[#FDF0E3] text-[#A8480A]"
                  : "border-black/[0.06] bg-[#FAF7F2] text-[#6B5E62] hover:text-[#1D1417]"
              )}
            >
              {item.bill}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#fff8ee] p-3 ring-1 ring-[#ff7a00]/25">
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-[#A8480A] uppercase">
              Recommended System
            </p>
            <p className="font-display text-lg font-extrabold text-[#1D1417]">
              {tier.size} Rooftop
            </p>
            <p className="text-[10.5px] text-[#6B5E62]">
              {tier.savings} · {tier.subsidy}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ff7a00] px-3 py-1.5 text-[11px] font-bold text-[#111827]">
            Get Quote <ArrowRight aria-hidden="true" className="h-3 w-3" />
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] text-[#6B5E62]">
          <div className="rounded-lg bg-[#FAF7F2] py-1.5 font-medium">&lt;1s Mobile Load</div>
          <div className="rounded-lg bg-[#FAF7F2] py-1.5 font-medium">Local Google SEO</div>
          <div className="rounded-lg bg-[#FAF7F2] py-1.5 font-medium">1-Tap WhatsApp</div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Order Tracking, BOM & Dispatch Workflow Portal                          */
/* -------------------------------------------------------------------------- */

const DISPATCH_ORDERS = [
  {
    po: "#PO-8842",
    client: "Metro Infra Nagpur",
    item: "LT Control Panel · 400A",
    stageIdx: 3, // 1..4
    stockAlert: "MCB 63A — Low Stock (4 left)",
    challan: "QC Testing In Progress",
  },
  {
    po: "#PO-8839",
    client: "Vidarbha Cold Chain",
    item: "MCC Feeder Board · 6 Bay",
    stageIdx: 2,
    stockAlert: "Copper Busbar — In Stock",
    challan: "Workshop Assembly Bay 2",
  },
  {
    po: "#PO-8831",
    client: "Shree Cotton Mills",
    item: "APFC Panel · 250 kVAR",
    stageIdx: 4,
    stockAlert: "All BOM items issued",
    challan: "GST Challan #DC-419 Dispatched",
  },
] as const;

const DISPATCH_STAGES = ["BOM Issued", "Assembly", "QC Testing", "Dispatched"] as const;

function DispatchPortalVisual() {
  const [selectedPo, setSelectedPo] = React.useState<string>(DISPATCH_ORDERS[0].po);
  const active =
    DISPATCH_ORDERS.find((order) => order.po === selectedPo) ?? DISPATCH_ORDERS[0];

  return (
    <div className="rounded-[24px] border border-black/[0.07] bg-[#F4EFE8] p-4 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#17695A] text-white">
            <Truck aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-xs font-bold text-[#1D1417]">Order-to-Dispatch Portal</p>
            <p className="text-[10.5px] text-[#6B5E62]">Tap a PO to check assembly &amp; stock</p>
          </div>
        </div>
        <span className="rounded-full bg-[#FDF0E3] px-2.5 py-0.5 text-[10px] font-semibold text-[#A8480A]">
          3 Active POs
        </span>
      </div>

      {/* PO selector list */}
      <div className="space-y-2">
        {DISPATCH_ORDERS.map((order) => {
          const isSelected = order.po === active.po;
          const stageLabel = DISPATCH_STAGES[order.stageIdx - 1] ?? "BOM Issued";
          return (
            <button
              key={order.po}
              type="button"
              onClick={() => setSelectedPo(order.po)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl bg-white px-3 py-2.5 text-left transition-all",
                isSelected
                  ? "ring-2 ring-[#17695A]"
                  : "ring-1 ring-black/[0.05] hover:ring-black/[0.15]"
              )}
            >
              <div className="min-w-0">
                <p className="truncate text-[11.5px] font-bold text-[#1D1417]">
                  <span className="font-mono text-[#17695A]">{order.po}</span> · {order.client}
                </p>
                <p className="truncate text-[10px] text-[#6B5E62]">{order.item}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-semibold",
                  order.stageIdx === 4
                    ? "bg-[#DCFCE7] text-[#15803D]"
                    : "bg-[#DDEFEA] text-[#17695A]"
                )}
              >
                {stageLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4-Stage Milestone Stepper + Stock Status */}
      <div className="mt-3 rounded-2xl bg-white p-3.5">
        <div className="grid grid-cols-4 gap-1.5">
          {DISPATCH_STAGES.map((label, idx) => {
            const step = idx + 1;
            const done = step <= active.stageIdx;
            const Icon =
              idx === 0
                ? Package
                : idx === 1
                  ? Wrench
                  : idx === 2
                    ? ClipboardCheck
                    : UserCheck;
            return (
              <div
                key={label}
                className={cn(
                  "flex flex-col items-center rounded-xl px-1.5 py-2 text-center",
                  done ? "bg-[#DDEFEA]/60 text-[#17695A]" : "bg-[#FAF7F2] text-[#A2979A]"
                )}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="mt-1 text-[9.5px] font-semibold">{label}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.05] pt-2.5 text-[10.5px]">
          <span className="inline-flex items-center gap-1 font-medium text-[#A8480A]">
            <CheckCircle2 aria-hidden="true" className="h-3 w-3 text-[#17695A]" />
            {active.stockAlert}
          </span>
          <span className="font-mono text-[10px] text-[#6B5E62]">{active.challan}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Unified Exporter                                                           */
/* -------------------------------------------------------------------------- */

interface WorkCaseStudyVisualProps {
  slug: string;
}

export function WorkCaseStudyVisual({ slug }: WorkCaseStudyVisualProps) {
  switch (slug) {
    case "solar-epc-operations-platform":
      return <LeadPipelinePhone />;
    case "whatsapp-lead-amc-automation":
      return <WhatsAppAutomationVisual />;
    case "clinic-patient-queue-billing":
      return <ClinicQueueVisual />;
    case "solar-epc-lead-website":
      return <SolarWebsiteFunnelVisual />;
    case "switchgear-inventory-dispatch":
      return <DispatchPortalVisual />;
    default:
      return null;
  }
}
