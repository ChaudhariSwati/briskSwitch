"use client";

import * as React from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Sun,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  sampleAmcSchedule,
  sampleComplianceChecklist,
  samplePipelineLeads,
  sampleSurveyData,
  type SamplePipelineLead,
} from "@/data/solar-crm";
import { cn } from "@/lib/utils";

const STAGE_FILTERS: Array<"All" | SamplePipelineLead["stage"]> = [
  "All",
  "Survey",
  "Quotation",
  "Subsidy",
  "Install",
];

function getStageColor(stage: SamplePipelineLead["stage"]) {
  switch (stage) {
    case "Subsidy":
      return "border-accent/35 bg-accent-subtle text-accent-ink";
    case "Install":
      return "border-success/30 bg-success-subtle text-success";
    case "Quotation":
      return "border-warning/30 bg-warning-subtle text-warning";
    default:
      return "border-border bg-surface-muted text-text-secondary";
  }
}

const PREVIEW_TABS = [
  { id: "pipeline", label: "Pipeline" },
  { id: "survey", label: "Survey" },
  { id: "compliance", label: "DCR-WCR" },
  { id: "amc", label: "AMC" },
] as const;

type PreviewTabId = (typeof PREVIEW_TABS)[number]["id"];

export function SolarCrmPreview() {
  const [activeTab, setActiveTab] = React.useState<PreviewTabId>("pipeline");
  const [stageFilter, setStageFilter] = React.useState<"All" | SamplePipelineLead["stage"]>("All");

  const visibleLeads = React.useMemo(() => {
    if (stageFilter === "All") return samplePipelineLeads;
    return samplePipelineLeads.filter((lead) => lead.stage === stageFilter);
  }, [stageFilter]);

  return (
    <div
      aria-label="Interactive Solar EPC CRM preview using sample pipeline data"
      className="border-border bg-surface/95 overflow-hidden rounded-[var(--radius-xl)] border shadow-[var(--shadow-lg)] backdrop-blur-xs"
    >
      {/* Window chrome */}
      <div className="border-border bg-surface-muted/70 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="bg-border-strong h-2.5 w-2.5 rounded-full" />
            <span className="bg-border-strong h-2.5 w-2.5 rounded-full" />
            <span className="bg-accent h-2.5 w-2.5 rounded-full" />
          </div>
          <span className="text-text-secondary font-mono text-xs font-medium">
            setu-solar-crm.app
          </span>
        </div>
        <Badge variant="accent" className="font-mono text-[11px]">
          Interactive Preview • Sample Data
        </Badge>
      </div>

      {/* Interactive Tabs */}
      <div className="p-4 sm:p-5">
        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as PreviewTabId)}
          className="w-full"
        >
          <TabsList className="w-full flex-nowrap justify-start overflow-x-auto whitespace-nowrap">
            <TabsTrigger value="pipeline" className="shrink-0">
              <Sun aria-hidden="true" className="h-3.5 w-3.5" />
              Pipeline
            </TabsTrigger>
            <TabsTrigger value="survey" className="shrink-0">
              <Compass aria-hidden="true" className="h-3.5 w-3.5" />
              Survey
            </TabsTrigger>
            <TabsTrigger value="compliance" className="shrink-0">
              <FileCheck2 aria-hidden="true" className="h-3.5 w-3.5" />
              DCR-WCR
            </TabsTrigger>
            <TabsTrigger value="amc" className="shrink-0">
              <Wrench aria-hidden="true" className="h-3.5 w-3.5" />
              AMC
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Pipeline */}
          <TabsContent value="pipeline" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-text-muted text-xs font-medium">
                Filter active sample projects by stage:
              </p>
              <div className="flex flex-wrap gap-1">
                {STAGE_FILTERS.map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setStageFilter(stage)}
                    aria-pressed={stageFilter === stage}
                    className={cn(
                      "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                      stageFilter === stage
                        ? "bg-accent text-accent-foreground"
                        : "bg-surface-muted text-text-secondary hover:text-text"
                    )}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {visibleLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="border-border bg-bg/60 flex flex-col gap-2 rounded-[var(--radius-md)] border p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-accent-ink font-mono text-[11px] font-semibold">
                        {lead.id}
                      </span>
                      <span className="text-text text-sm font-semibold">{lead.customer}</span>
                      <span className="text-text-muted text-xs">• {lead.capacityKw}</span>
                    </div>
                    <div className="text-text-muted flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <MapPin aria-hidden="true" className="h-3 w-3" />
                        {lead.area}
                      </span>
                      <span>{lead.nextAction}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                        getStageColor(lead.stage)
                      )}
                    >
                      {lead.stage}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Tab 2: Survey & Shadow */}
          <TabsContent value="survey" className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text text-sm font-semibold">
                  Site Survey Sheet — {sampleSurveyData.projectCode}
                </p>
                <p className="text-text-muted text-xs">
                  Logged on-site by survey engineer before BOM quotation
                </p>
              </div>
              <Badge variant="success">Shadow Checked</Badge>
            </div>
            <dl className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="border-border bg-bg/60 rounded-[var(--radius-md)] border p-2.5">
                <dt className="text-text-muted">Roof Structure</dt>
                <dd className="text-text mt-0.5 font-semibold">{sampleSurveyData.roofType}</dd>
              </div>
              <div className="border-border bg-bg/60 rounded-[var(--radius-md)] border p-2.5">
                <dt className="text-text-muted">Shadow-Free Area</dt>
                <dd className="text-text mt-0.5 font-semibold">
                  {sampleSurveyData.usableAreaSqFt}
                </dd>
              </div>
              <div className="border-border bg-bg/60 rounded-[var(--radius-md)] border p-2.5">
                <dt className="text-text-muted">Azimuth & Tilt</dt>
                <dd className="text-text mt-0.5 font-semibold">
                  {sampleSurveyData.azimuth} / {sampleSurveyData.tiltAngle}
                </dd>
              </div>
              <div className="border-border bg-bg/60 rounded-[var(--radius-md)] border p-2.5">
                <dt className="text-text-muted">Recommended Spec</dt>
                <dd className="text-accent-ink mt-0.5 font-semibold">
                  {sampleSurveyData.recommendedSize}
                </dd>
              </div>
            </dl>
            <div className="border-warning/30 bg-warning-subtle text-text-secondary rounded-[var(--radius-md)] border px-3 py-2 text-xs">
              <strong className="text-text">Shadow Note:</strong> {sampleSurveyData.obstructionNote}
            </div>
          </TabsContent>

          {/* Tab 3: DCR / WCR & Subsidy */}
          <TabsContent value="compliance" className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-text-muted text-xs font-medium">
                PM Surya Ghar & DISCOM Compliance Packet (Sample)
              </p>
              <ShieldCheck aria-hidden="true" className="text-accent-ink h-4 w-4" />
            </div>
            {sampleComplianceChecklist.map((row) => (
              <div
                key={row.code}
                className="border-border bg-bg/60 flex items-start justify-between gap-3 rounded-[var(--radius-md)] border p-3"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-text-muted font-mono text-[10px] font-semibold">
                      {row.code}
                    </span>
                    <span className="text-text text-xs font-semibold">{row.item}</span>
                  </div>
                  <p className="text-text-muted text-[11px]">{row.detail}</p>
                </div>
                <Badge
                  variant={
                    row.status === "Verified" || row.status === "Ready" ? "success" : "accent"
                  }
                >
                  {row.status}
                </Badge>
              </div>
            ))}
          </TabsContent>

          {/* Tab 4: AMC Schedule */}
          <TabsContent value="amc" className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-text-muted text-xs font-medium">
                Automated Post-Install Maintenance & Cleaning Queue (Sample)
              </p>
              <ClipboardCheck aria-hidden="true" className="text-success h-4 w-4" />
            </div>
            {sampleAmcSchedule.map((item) => (
              <div
                key={item.site}
                className="border-border bg-bg/60 flex items-center justify-between gap-3 rounded-[var(--radius-md)] border p-3"
              >
                <div className="space-y-0.5">
                  <p className="text-text text-xs font-semibold">{item.site}</p>
                  <p className="text-text-muted text-[11px]">{item.task}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-accent-ink font-mono text-[11px] font-semibold">{item.due}</p>
                  <p className="text-text-muted inline-flex items-center gap-1 text-[11px]">
                    <CheckCircle2 aria-hidden="true" className="text-success h-3 w-3" />
                    {item.status}
                  </p>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Card Footer with indicator dots */}
      <div className="border-border bg-surface-muted/40 flex items-center justify-between border-t px-4 py-2.5">
        <span className="text-text-muted text-[11px]">Sample Solar EPC Workspace</span>
        <div className="flex items-center gap-1.5" role="group" aria-label="Preview view switcher">
          {PREVIEW_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-label={`Show ${tab.label} tab`}
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all",
                  isActive ? "bg-accent w-5" : "bg-border-strong hover:bg-text-muted w-2"
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
