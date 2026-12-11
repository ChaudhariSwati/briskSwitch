"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryFull,
  Check,
  FileText,
  Image as ImageIcon,
  RotateCw,
  Search,
  Signal,
  Wifi,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PIPELINE_STAGES = [
  "New",
  "Follow-up",
  "Site visit",
  "Quotation",
  "Documents",
  "Finance",
  "Dispatch",
  "Installation",
  "Net metering",
  "Completed",
] as const;

interface StageLog {
  date: string;
  owner: string;
}

interface PipelineLead {
  id: string;
  customer: string;
  capacity: string;
  roofType: string;
  stageIndex: number; // 1-based out of 10
  followUp: string;
  followUpTone: "amber" | "red" | "green";
  assignee: string;
  initials: string;
  avatarBg: string;
  avatarFg: string;
  attachmentName: string;
  attachmentMeta: string;
  attachmentType: "image" | "pdf";
  attachmentMissing?: boolean;
  stageLogs: StageLog[];
}

const INITIAL_LEADS: PipelineLead[] = [
  {
    id: "#SL-12828",
    customer: "Rajesh Verma",
    capacity: "10 kW",
    roofType: "Rooftop",
    stageIndex: 8,
    followUp: "05-12-2026",
    followUpTone: "amber",
    assignee: "Priya Singh",
    initials: "PS",
    avatarBg: "rgb(234, 228, 242)",
    avatarFg: "rgb(53, 41, 77)",
    attachmentName: "Install_Photos.png",
    attachmentMeta: "PNG · 1.4 MB",
    attachmentType: "image",
    stageLogs: [
      { date: "20 Aug 2026", owner: "Priya Singh" },
      { date: "28 Aug 2026", owner: "Priya Singh" },
      { date: "06 Sep 2026", owner: "Vikas Mishra" },
      { date: "14 Sep 2026", owner: "Vikas Mishra" },
      { date: "23 Sep 2026", owner: "Priya Singh" },
      { date: "01 Oct 2026", owner: "Priya Singh" },
      { date: "09 Oct 2026", owner: "Priya Singh" },
      { date: "18 Oct 2026", owner: "Priya Singh" },
    ],
  },
  {
    id: "#SL-86468",
    customer: "Neha Joshi",
    capacity: "5 kW",
    roofType: "Rooftop",
    stageIndex: 2,
    followUp: "03-12-2026",
    followUpTone: "red",
    assignee: "Amit Kumar",
    initials: "AK",
    avatarBg: "rgb(252, 230, 220)",
    avatarFg: "rgb(109, 47, 24)",
    attachmentName: "Elec_Bill.png",
    attachmentMeta: "Missing — requested",
    attachmentType: "image",
    attachmentMissing: true,
    stageLogs: [
      { date: "29 Nov 2026", owner: "Amit Kumar" },
      { date: "01 Dec 2026", owner: "Amit Kumar" },
    ],
  },
  {
    id: "#SL-44887",
    customer: "Gupta Traders",
    capacity: "25 kW",
    roofType: "Commercial",
    stageIndex: 4,
    followUp: "08-12-2026",
    followUpTone: "green",
    assignee: "Sunil Das",
    initials: "SD",
    avatarBg: "rgb(227, 239, 245)",
    avatarFg: "rgb(28, 63, 82)",
    attachmentName: "Quotation_v2.pdf",
    attachmentMeta: "PDF · 0.6 MB",
    attachmentType: "pdf",
    stageLogs: [
      { date: "18 Nov 2026", owner: "Sunil Das" },
      { date: "21 Nov 2026", owner: "Sunil Das" },
      { date: "27 Nov 2026", owner: "Vikas Mishra" },
      { date: "02 Dec 2026", owner: "Sunil Das" },
    ],
  },
  {
    id: "#SL-38435",
    customer: "Anil Mehta",
    capacity: "8 kW",
    roofType: "Rooftop",
    stageIndex: 6,
    followUp: "06-12-2026",
    followUpTone: "amber",
    assignee: "Priya Singh",
    initials: "PS",
    avatarBg: "rgb(234, 228, 242)",
    avatarFg: "rgb(53, 41, 77)",
    attachmentName: "Loan_Docs.pdf",
    attachmentMeta: "PDF · 0.9 MB",
    attachmentType: "pdf",
    stageLogs: [
      { date: "04 Oct 2026", owner: "Priya Singh" },
      { date: "10 Oct 2026", owner: "Priya Singh" },
      { date: "19 Oct 2026", owner: "Vikas Mishra" },
      { date: "26 Oct 2026", owner: "Vikas Mishra" },
      { date: "05 Nov 2026", owner: "Priya Singh" },
      { date: "13 Nov 2026", owner: "Priya Singh" },
    ],
  },
  {
    id: "#SL-90317",
    customer: "Suresh Patel",
    capacity: "3 kW",
    roofType: "Rooftop",
    stageIndex: 10,
    followUp: "04-11-2026",
    followUpTone: "green",
    assignee: "Priya Singh",
    initials: "PS",
    avatarBg: "rgb(234, 228, 242)",
    avatarFg: "rgb(53, 41, 77)",
    attachmentName: "WCR_Signed.pdf",
    attachmentMeta: "PDF · 1.2 MB",
    attachmentType: "pdf",
    stageLogs: [
      { date: "02 Sep 2026", owner: "Priya Singh" },
      { date: "06 Sep 2026", owner: "Priya Singh" },
      { date: "11 Sep 2026", owner: "Vikas Mishra" },
      { date: "16 Sep 2026", owner: "Vikas Mishra" },
      { date: "22 Sep 2026", owner: "Priya Singh" },
      { date: "28 Sep 2026", owner: "Priya Singh" },
      { date: "05 Oct 2026", owner: "Priya Singh" },
      { date: "12 Oct 2026", owner: "Vikas Mishra" },
      { date: "21 Oct 2026", owner: "Priya Singh" },
      { date: "04 Nov 2026", owner: "Priya Singh" },
    ],
  },
];

function getFollowUpClasses(tone: PipelineLead["followUpTone"]) {
  if (tone === "red") return "bg-[#FEE2E2] text-[#B91C1C]";
  if (tone === "green") return "bg-[#DCFCE7] text-[#15803D]";
  return "bg-[#FFEDD5] text-[#A8480A]";
}

export function LeadPipelinePhone() {
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_LEADS[0]!.id);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [spinningId, setSpinningId] = React.useState<string | null>(null);
  const stageTrackRef = React.useRef<HTMLDivElement>(null);

  const visibleLeads = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INITIAL_LEADS;
    return INITIAL_LEADS.filter((lead) => {
      const stageName = PIPELINE_STAGES[lead.stageIndex - 1] ?? "";
      return (
        lead.customer.toLowerCase().includes(q) ||
        lead.id.toLowerCase().includes(q) ||
        stageName.toLowerCase().includes(q) ||
        lead.assignee.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const activeLead = React.useMemo(
    () =>
      INITIAL_LEADS.find((lead) => lead.id === selectedId) ??
      visibleLeads[0] ??
      INITIAL_LEADS[0]!,
    [selectedId, visibleLeads]
  );

  // Center the active stage inside the horizontal pipeline progress strip
  React.useEffect(() => {
    const container = stageTrackRef.current;
    if (!container) return;
    const stepWidth = 76;
    const targetLeft = Math.max(
      0,
      (activeLead.stageIndex - 1) * stepWidth - container.clientWidth / 2 + stepWidth / 2
    );
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [activeLead.id, activeLead.stageIndex]);

  const handleRefresh = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSpinningId(id);
    window.setTimeout(() => {
      setSpinningId((curr) => (curr === id ? null : curr));
    }, 550);
  };

  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-[290px] rounded-[46px] bg-white/80 p-[10px] shadow-[0_40px_80px_rgba(58,13,28,0.18)] ring-1 ring-black/[0.06]">
        <div className="relative h-[600px] overflow-hidden rounded-[38px] bg-[#F4EFE8]">
          {/* Status bar + Dynamic Island */}
          <div className="flex items-center justify-between px-7 pt-3.5 text-[12px] font-semibold text-[#1D1417]">
            <span className="tabular-nums">9:41</span>
            <span
              aria-hidden="true"
              className="absolute top-2.5 left-1/2 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-[#4A1024]"
            />
            <span className="flex items-center gap-1">
              <Signal aria-hidden="true" className="h-3.5 w-3.5" />
              <Wifi aria-hidden="true" className="h-3.5 w-3.5" />
              <BatteryFull aria-hidden="true" className="h-4 w-4" />
            </span>
          </div>

          {/* App Header */}
          <div className="mt-4 flex items-center justify-between px-4">
            <button
              type="button"
              aria-label="Reset pipeline view"
              onClick={() => {
                setQuery("");
                setSearchOpen(false);
                setSelectedId(INITIAL_LEADS[0]!.id);
              }}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-black/[0.06] bg-white transition-colors hover:bg-[#FAF7F2]"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4 text-[#1D1417]" />
            </button>
            <span className="font-display text-[15px] font-semibold text-[#1D1417]">
              Lead Pipeline
            </span>
            <button
              type="button"
              aria-label={searchOpen ? "Close lead search" : "Search leads"}
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((prev) => {
                  if (prev) setQuery("");
                  return !prev;
                });
              }}
              className={cn(
                "flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-black/[0.06] transition-colors",
                searchOpen ? "bg-[#17695A] text-white" : "bg-white text-[#1D1417] hover:bg-[#FAF7F2]"
              )}
            >
              {searchOpen ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Search aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Optional Search Filter Bar */}
          {searchOpen && (
            <div className="mt-2.5 px-3">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search customer, ID or stage..."
                aria-label="Search leads"
                className="w-full rounded-xl border border-black/[0.08] bg-white px-3 py-1.5 text-[11.5px] text-[#1D1417] placeholder:text-[#A2979A] focus:border-[#17695A] focus:outline-none"
              />
            </div>
          )}

          {/* Scrollable Body */}
          <div className="mt-3 h-full overflow-y-auto px-3 pb-44 [scrollbar-width:none]">
            {/* Top Dynamic Stage Progress Card */}
            <div className="rounded-2xl bg-white pt-3 pb-2.5">
              <div className="flex items-start justify-between px-3.5">
                <div>
                  <p className="font-display text-[13px] font-semibold text-[#1D1417]">
                    {activeLead.customer}
                  </p>
                  <p className="text-[10.5px] text-[#8A7D81] tabular-nums">
                    {activeLead.id} · {activeLead.capacity} · {activeLead.roofType}
                  </p>
                </div>
                <span className="rounded-full bg-[#FDF0E3] px-2 py-0.5 text-[9.5px] font-semibold text-[#A8480A]">
                  Stage {activeLead.stageIndex} of {PIPELINE_STAGES.length}
                </span>
              </div>

              <div
                ref={stageTrackRef}
                className="mt-3 overflow-x-auto [scrollbar-width:none]"
                aria-label={`Pipeline progress for ${activeLead.customer}`}
              >
                <ol className="flex w-max px-1">
                  {PIPELINE_STAGES.map((stageName, idx) => {
                    const stepNum = idx + 1;
                    const isCompleted = stepNum < activeLead.stageIndex;
                    const isCurrent = stepNum === activeLead.stageIndex;
                    const isLast = idx === PIPELINE_STAGES.length - 1;
                    const log = activeLead.stageLogs[idx];

                    return (
                      <li
                        key={stageName}
                        className="relative flex shrink-0 flex-col items-center text-center"
                        style={{ width: "76px" }}
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute top-[11px] left-1/2 h-[2px] w-full bg-[#E7DFD4]"
                          >
                            <span
                              className="block h-full bg-[#17695A] transition-all duration-300"
                              style={{ width: isCompleted ? "100%" : "0%" }}
                            />
                          </span>
                        )}

                        {isCompleted || (isCurrent && activeLead.stageIndex === 10) ? (
                          <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#17695A] text-white">
                            <Check aria-hidden="true" className="h-3 w-3 stroke-[3]" />
                          </span>
                        ) : isCurrent ? (
                          <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#17695A] bg-white">
                            <span className="h-2 w-2 rounded-full bg-[#17695A]" />
                          </span>
                        ) : (
                          <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#E7DFD4] bg-white" />
                        )}

                        <span
                          className={cn(
                            "mt-1.5 text-[10.5px] font-semibold",
                            isCompleted || isCurrent ? "text-[#1D1417]" : "text-[#A2979A]"
                          )}
                        >
                          {stageName}
                        </span>
                        <span className="text-[9px] text-[#6B5E62] tabular-nums">
                          {log?.date ?? "Pending"}
                        </span>
                        <span className="text-[9px] text-[#A2979A]">{log?.owner ?? "—"}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Active Leads List */}
            <p className="mt-3 mb-2 px-1 text-[11px] font-semibold text-[#6B5E62]">
              Active leads · {visibleLeads.length}
              <span className="font-normal text-[#A2979A]"> — tap a lead to see its stages</span>
            </p>

            <div className="space-y-2.5">
              {visibleLeads.length === 0 ? (
                <div className="rounded-2xl bg-white p-4 text-center text-[11px] text-[#8A7D81]">
                  No matching leads found.
                </div>
              ) : (
                visibleLeads.map((lead) => {
                  const isSelected = activeLead.id === lead.id;
                  const currentStageName = PIPELINE_STAGES[lead.stageIndex - 1] ?? "New";
                  const isSpinning = spinningId === lead.id;

                  return (
                    <div
                      key={lead.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(lead.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(lead.id);
                        }
                      }}
                      className={cn(
                        "block w-full cursor-pointer rounded-2xl bg-white p-3.5 text-left transition-shadow",
                        isSelected
                          ? "ring-2 ring-[#17695A]/70"
                          : "ring-1 ring-transparent hover:ring-black/[0.06]"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[12px] text-[#A2979A]">
                          ID: <span className="font-semibold text-[#1D1417]">{lead.id}</span>
                        </p>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F4EFE8]">
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#1D1417]" />
                        </span>
                      </div>

                      <dl className="mt-2 text-[11px]">
                        <div className="flex items-center justify-between border-b border-black/[0.05] py-1.5">
                          <dt className="text-[#A2979A]">Customer:</dt>
                          <dd className="font-medium text-[#1D1417]">{lead.customer}</dd>
                        </div>
                        <div className="flex items-center justify-between border-b border-black/[0.05] py-1.5">
                          <dt className="text-[#A2979A]">Stage:</dt>
                          <dd className="font-medium text-[#1D1417]">
                            <span className="rounded bg-[#DDEFEA] px-1.5 py-0.5 text-[10px] font-semibold text-[#17695A]">
                              {currentStageName}
                            </span>
                          </dd>
                        </div>
                        <div className="flex items-center justify-between border-b border-black/[0.05] py-1.5">
                          <dt className="text-[#A2979A]">Follow-up:</dt>
                          <dd className="font-medium text-[#1D1417]">
                            <span
                              className={cn(
                                "rounded px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums",
                                getFollowUpClasses(lead.followUpTone)
                              )}
                            >
                              {lead.followUp}
                            </span>
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-1.5">
                          <dt className="text-[#A2979A]">Assignee:</dt>
                          <dd className="font-medium text-[#1D1417]">
                            <span className="flex items-center gap-1.5">
                              <span
                                className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[7px] font-bold"
                                style={{
                                  backgroundColor: lead.avatarBg,
                                  color: lead.avatarFg,
                                }}
                              >
                                {lead.initials}
                              </span>
                              {lead.assignee}
                            </span>
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-1.5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#F4EFE8] text-[#8A7D81]">
                            {lead.attachmentType === "image" ? (
                              <ImageIcon aria-hidden="true" className="h-4 w-4" />
                            ) : (
                              <FileText aria-hidden="true" className="h-4 w-4" />
                            )}
                            {lead.attachmentMissing && (
                              <span className="absolute -right-0.5 -bottom-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#DC2626] text-[7px] font-bold text-white">
                                ×
                              </span>
                            )}
                          </span>
                          <div className="leading-tight">
                            <p className="text-[11px] font-medium text-[#1D1417]">
                              {lead.attachmentName}
                            </p>
                            <p className="text-[10px] text-[#A2979A] tabular-nums">
                              {lead.attachmentMeta}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-label={`Refresh status for ${lead.customer}`}
                          onClick={(e) => handleRefresh(e, lead.id)}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-black/[0.08] transition-colors hover:bg-[#F4EFE8]"
                        >
                          <RotateCw
                            aria-hidden="true"
                            className={cn(
                              "h-3.5 w-3.5 text-[#1D1417] transition-transform",
                              isSpinning && "animate-spin"
                            )}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Bottom Home Indicator Fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-10 items-end justify-center bg-gradient-to-t from-[#F4EFE8] to-transparent pb-2">
            <span className="h-1 w-28 rounded-full bg-[#4A1024]/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
