import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/layout/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getIndustryBySlug, industries, type IndustryConfig } from "@/data/industries";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { BUSINESS_TYPE_OPTIONS } from "@/lib/validators";

const INDUSTRY_TO_BUSINESS_TYPE: Record<
  IndustryConfig["slug"],
  (typeof BUSINESS_TYPE_OPTIONS)[number]
> = {
  "school-erp": "School / Coaching",
  hospital: "Hospital / Clinic",
  clinic: "Hospital / Clinic",
  gym: "Gym / Fitness",
  pharmacy: "Pharmacy",
  salon: "Salon / Spa",
  "restaurant-pos": "Restaurant / Cafe",
  "real-estate": "Real Estate",
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
    keywords: industry.keywords,
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    notFound();
  }

  const pageUrl = `${siteConfig.url}/industries/${industry.slug}`;
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello Setu Solution, I would like to see a demo of your ${industry.name}.`
  );

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: industry.name,
            description: industry.seoDescription,
            url: pageUrl,
            serviceType: industry.name,
          }),
          faqPageJsonLd(industry.faqs),
          breadcrumbJsonLd([
            { name: "Home", url: siteConfig.url },
            { name: industry.shortName, url: pageUrl },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="hero-mesh border-border border-b py-14 sm:py-20">
        <div className="container-page max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">Also Built For • {industry.shortName}</Badge>
            <Badge variant="default">Nagpur & India</Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{industry.h1}</h1>
          <p className="text-text-secondary text-base leading-relaxed sm:text-lg">
            {industry.heroLead}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#industry-demo-form">
                Request {industry.shortName} demo{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="text-success h-4 w-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Pain points & Features */}
      <section className="border-border border-b py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Problems Solved
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Built to remove daily manual bottlenecks.
            </h2>
            <ul className="space-y-3 pt-2">
              {industry.painPoints.map((pain) => (
                <li
                  key={pain}
                  className="border-border bg-surface text-text-secondary rounded-[var(--radius-md)] border p-4 text-sm"
                >
                  {pain}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Core Capabilities
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              What your {industry.shortName} system includes.
            </h2>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {industry.features.map((feat) => (
                <article
                  key={feat.title}
                  className="border-border bg-surface rounded-[var(--radius-lg)] border p-5"
                >
                  <h3 className="text-text text-base font-bold">{feat.title}</h3>
                  <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                    {feat.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-border bg-surface/50 border-b py-16 sm:py-20">
        <div className="container-page space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Typical Flow
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Step-by-step daily workflow</h2>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industry.workflow.map((step, index) => (
              <li
                key={step}
                className="border-border bg-surface rounded-[var(--radius-lg)] border p-5"
              >
                <span className="text-accent-ink font-mono text-xs font-semibold">
                  0{index + 1}
                </span>
                <p className="text-text mt-2 flex items-start gap-2 text-sm font-semibold">
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-success mt-0.5 h-4 w-4 shrink-0"
                  />
                  <span>{step}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industry FAQs */}
      <section className="border-border border-b py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              FAQs
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Questions about {industry.shortName} software
            </h2>
          </div>
          <div className="border-border bg-surface rounded-[var(--radius-xl)] border px-6 py-2 lg:col-span-7">
            <Accordion type="single" collapsible>
              {industry.faqs.map((faq, idx) => (
                <AccordionItem key={faq.question} value={`ind-faq-${idx}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section id="industry-demo-form" className="scroll-mt-20 py-16 sm:py-20">
        <div className="container-page">
          <div className="border-border-strong bg-surface mx-auto max-w-3xl rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-md)] sm:p-10">
            <div className="mb-6 space-y-2">
              <Badge variant="accent">Custom Demo • {industry.shortName}</Badge>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Scope your {industry.shortName} software in Nagpur or remotely.
              </h2>
            </div>
            <LeadForm defaultBusinessType={INDUSTRY_TO_BUSINESS_TYPE[industry.slug]} />
          </div>
        </div>
      </section>
    </>
  );
}
