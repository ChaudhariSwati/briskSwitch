import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  Sun,
  Users,
} from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/layout/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { SolarCrmPreview } from "@/components/sections/solar-crm-preview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { solarCrmFaqs, solarCrmRoles, solarLifecycleStages } from "@/data/solar-crm";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Solar EPC CRM India — Lead, Site Survey, DCR/WCR & PM Surya Ghar",
  description:
    "Flagship Solar EPC CRM built in Nagpur for Indian rooftop solar contractors. Manage leads, site surveys, shadow checks, BOM quotes, DCR/WCR compliance, DISCOM/PM Surya Ghar tracking, and AMC.",
  path: "/solutions/solar-crm",
  keywords: [
    "solar CRM India",
    "solar EPC CRM",
    "PM Surya Ghar CRM software",
    "solar site survey software",
    "DCR WCR solar compliance software",
    "solar CRM Nagpur",
  ],
});

export default function SolarCrmPage() {
  const pageUrl = `${siteConfig.url}/solutions/solar-crm`;
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    "Hello Setu Solution, I would like a live walkthrough of the Solar EPC CRM."
  );

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Setu Solar EPC CRM",
            description:
              "End-to-end CRM for solar EPC businesses covering leads, site survey, shadow analysis, BOM quotation, DCR/WCR compliance, DISCOM/PM Surya Ghar tracking, installation, and AMC.",
            url: pageUrl,
            serviceType: "Solar EPC CRM Software",
          }),
          faqPageJsonLd(solarCrmFaqs),
          breadcrumbJsonLd([
            { name: "Home", url: siteConfig.url },
            { name: "Solar EPC CRM", url: pageUrl },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="hero-mesh border-border border-b py-14 sm:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">
                  <Sun aria-hidden="true" className="h-3 w-3" />
                  Flagship Product • Built for Indian Solar EPCs
                </Badge>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                One Solar EPC CRM from site survey to PM Surya Ghar & AMC.
              </h1>
              <p className="text-text-secondary text-base leading-relaxed sm:text-lg">
                Stop juggling lead spreadsheets, WhatsApp roof photos, BOM Excel sheets, and DISCOM
                folders. Track every residential and commercial rooftop project in one clean system
                built around Indian solar compliance.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="#solar-demo-form">
                    Book a Solar CRM demo <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" className="text-success h-4 w-4" />
                    WhatsApp for pricing
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SolarCrmPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Stage Breakdown */}
      <section className="border-border border-b py-16 sm:py-20">
        <div className="container-page space-y-10">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              End-to-End Solar Lifecycle
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              All 8 stages engineered into one connected pipeline.
            </h2>
            <p className="text-text-secondary text-base">
              Each stage hands structured data to the next—so field survey measurements feed your
              BOM, and inverter/panel serials flow straight into WCR paperwork.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solarLifecycleStages.map((stage, idx) => (
              <Reveal key={stage.id} delay={idx * 0.03}>
                <article className="border-border bg-surface flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-accent-ink font-mono text-xs font-semibold">
                        {stage.stepNumber}
                      </span>
                      <span className="text-text-muted text-[11px] font-medium">
                        {stage.ownerRole}
                      </span>
                    </div>
                    <h3 className="text-text mt-2.5 text-lg font-bold">{stage.title}</h3>
                    <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="border-border mt-4 space-y-1.5 border-t pt-3">
                    {stage.keyOutputs.map((out) => (
                      <li key={out} className="text-text-muted flex items-center gap-2 text-xs">
                        <CheckCircle2
                          aria-hidden="true"
                          className="text-success h-3.5 w-3.5 shrink-0"
                        />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Compliance + Role Breakdown */}
      <section className="border-border bg-surface/50 border-b py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Badge variant="default">
              <FileCheck2 aria-hidden="true" className="text-accent-ink h-3.5 w-3.5" />
              Compliance & Subsidy Control
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight">
              Built for DCR, WCR, DISCOM & PM Surya Ghar reality.
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Generic global CRMs have no concept of Indian rooftop solar documentation. Setu Solar
              EPC CRM keeps compliance packets organized per customer so subsidies do not stall over
              a missing serial log or inspection photo.
            </p>
            <div className="space-y-3">
              <div className="border-border bg-surface rounded-[var(--radius-md)] border p-4">
                <h3 className="text-text flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck aria-hidden="true" className="text-accent-ink h-4 w-4" />
                  DCR & Non-DCR Separation
                </h3>
                <p className="text-text-muted mt-1 text-sm">
                  Separate residential subsidy-eligible DCR stock from commercial Non-DCR inventory
                  with module serial number logs per project.
                </p>
              </div>
              <div className="border-border bg-surface rounded-[var(--radius-md)] border p-4">
                <h3 className="text-text flex items-center gap-2 text-sm font-semibold">
                  <FileCheck2 aria-hidden="true" className="text-accent-ink h-4 w-4" />
                  WCR & DISCOM Milestone Tracker
                </h3>
                <p className="text-text-muted mt-1 text-sm">
                  Track consumer number, technical feasibility, net-meter application, sealing
                  status, and portal upload dates in one checklist.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="text-text-muted flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
              <Users aria-hidden="true" className="text-accent-ink h-4 w-4" />
              Role-Based Access Across Your EPC Team
            </div>
            <div className="space-y-3">
              {solarCrmRoles.map((item) => (
                <div
                  key={item.role}
                  className="border-border bg-surface rounded-[var(--radius-lg)] border p-4"
                >
                  <h3 className="text-text text-sm font-bold">{item.role}</h3>
                  <p className="text-text-secondary mt-1 text-sm">{item.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solar FAQs */}
      <section className="border-border border-b py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Solar EPC FAQs
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Common questions from solar EPC founders.
            </h2>
          </div>
          <div className="border-border bg-surface rounded-[var(--radius-xl)] border px-6 py-2 lg:col-span-7">
            <Accordion type="single" collapsible>
              {solarCrmFaqs.map((faq, idx) => (
                <AccordionItem key={faq.question} value={`solar-faq-${idx}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Demo Lead Form */}
      <section id="solar-demo-form" className="scroll-mt-20 py-16 sm:py-20">
        <div className="container-page">
          <div className="border-border-strong bg-surface mx-auto max-w-3xl rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-md)] sm:p-10">
            <div className="mb-6 space-y-2">
              <Badge variant="accent">Live Solar CRM Walkthrough</Badge>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Book a demo tailored to your rooftop solar team.
              </h2>
              <p className="text-text-secondary text-sm">
                Share your monthly installation volume and current bottlenecks. We will show you how
                the pipeline fits your DISCOM and quotation workflow.
              </p>
            </div>
            <LeadForm defaultBusinessType="Solar EPC" />
          </div>
        </div>
      </section>
    </>
  );
}
