import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, IndianRupee, MessageCircle } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/layout/json-ld";
import { ServiceHeroProof } from "@/components/sections/service-hero-proof";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { getWorkStudyBySlug } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const caseStudy = getWorkStudyBySlug(service.caseStudySlug);
  const pageUrl = `${siteConfig.url}/services/${service.slug}`;
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello Setu Solution, I would like to discuss ${service.name}.`
  );

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: service.name,
            description: service.seoDescription,
            url: pageUrl,
            serviceType: service.name,
          }),
          faqPageJsonLd(service.faqs),
          breadcrumbJsonLd([
            { name: "Home", url: siteConfig.url },
            { name: service.name, url: pageUrl },
          ]),
        ]}
      />

      {/* Hero with Proof Visual */}
      <section className="hero-mesh border-b border-[#e5e7eb] py-12 md:py-24">
        <div className="container-page grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-[760px] space-y-6 lg:col-span-6">
            <Badge variant="accent">Service • {service.name}</Badge>
            <h1 className="max-w-[760px] text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {service.h1}
            </h1>
            <p className="text-text-secondary max-w-[760px] text-base leading-relaxed sm:text-lg">
              {service.heroLead}
            </p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="h-12 w-full sm:w-[200px]">
                <Link href="#service-enquiry-form">
                  Start a project <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 w-full sm:w-[200px]">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="text-success h-4 w-4 shrink-0" />
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ServiceHeroProof slug={service.slug} />
          </div>
        </div>
      </section>

      {/* Best Fit & Deliverables */}
      <section className="border-b border-[#e5e7eb] py-12 md:py-24">
        <div className="container-page grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Best Fit
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Who this is built for</h2>
          </div>

          <ul className="grid h-full auto-rows-fr gap-4 lg:col-span-5 lg:col-start-1 lg:row-start-2">
            {service.idealFor.map((item) => (
              <li
                key={item}
                className="bg-surface text-text-secondary flex h-full items-start gap-3 rounded-2xl border border-[#e5e7eb] p-6 text-sm leading-relaxed transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff7a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a00] sm:text-[15px]"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="text-success mt-[3px] h-4 w-4 shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-0 lg:self-end">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Deliverables
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">What you get</h2>
          </div>

          <div className="grid h-full auto-rows-fr gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:row-start-2">
            {service.deliverables.map((item) => (
              <article
                key={item.title}
                className="bg-surface flex h-full flex-col rounded-2xl border border-[#e5e7eb] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff7a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a00]"
              >
                <h3 className="text-text text-base font-bold">{item.title}</h3>
                <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works, Timeline & Starting Price */}
      <section className="bg-surface-muted/60 border-b border-[#e5e7eb] py-12 md:py-24">
        <div className="container-page space-y-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
                How It Works
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Clear steps, timeline, and starting investment.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:min-w-[460px]">
              <div className="bg-surface rounded-2xl border border-[#e5e7eb] p-5">
                <div className="text-accent-strong flex items-center gap-2 font-mono text-xs font-semibold uppercase">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  Typical Timeline
                </div>
                <p className="text-text mt-1.5 text-xl font-extrabold">{service.timeline}</p>
                <p className="text-text-muted mt-1 text-xs leading-relaxed">
                  {service.timelineNote}
                </p>
              </div>
              <div className="bg-surface rounded-2xl border border-[#e5e7eb] p-5">
                <div className="text-accent-strong flex items-center gap-2 font-mono text-xs font-semibold uppercase">
                  <IndianRupee aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  Starting Price
                </div>
                <p className="text-text mt-1.5 text-xl font-extrabold">{service.startingPrice}</p>
                <p className="text-text-muted mt-1 text-xs leading-relaxed">
                  {service.priceNote}
                </p>
              </div>
            </div>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {service.workflow.map((step, idx) => (
              <li
                key={step.title}
                className="bg-surface flex flex-col rounded-2xl border border-[#e5e7eb] p-5"
              >
                <span className="text-accent-ink font-mono text-xs font-bold">0{idx + 1}</span>
                <h3 className="text-text mt-2 text-base font-bold">{step.title}</h3>
                <p className="text-text-secondary mt-1.5 text-xs leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Relevant Case Study */}
      {caseStudy && (
        <section className="border-b border-[#e5e7eb] py-12 md:py-20">
          <div className="container-page">
            <div className="bg-surface grid gap-6 rounded-2xl border border-[#e5e7eb] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-8">
                <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
                  Relevant Case Study • {caseStudy.frontmatter.sector}
                </p>
                <h2 className="text-text text-2xl font-bold sm:text-3xl">
                  {caseStudy.frontmatter.title}
                </h2>
                <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
                  {caseStudy.frontmatter.description}
                </p>
                {caseStudy.frontmatter.outcomeSummary && (
                  <p className="text-text-muted text-xs leading-relaxed">
                    <strong className="text-text">Outcome:</strong>{" "}
                    {caseStudy.frontmatter.outcomeSummary}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {caseStudy.frontmatter.deliverables.map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Button asChild variant="outline" size="lg">
                  <Link href={`/work/${caseStudy.slug}`}>
                    Read case study <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="bg-surface/50 border-b border-[#e5e7eb] py-12 md:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              FAQs
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          </div>
          <div className="bg-surface rounded-2xl border border-[#e5e7eb] p-6 lg:col-span-7">
            <Accordion type="single" collapsible>
              {service.faqs.map((faq, idx) => (
                <AccordionItem key={faq.question} value={`svc-faq-${idx}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="service-enquiry-form" className="mt-16 scroll-mt-24 py-12 md:py-24">
        <div className="container-page">
          <div className="bg-surface mx-auto max-w-[680px] rounded-2xl border border-[#e5e7eb] p-5 shadow-[var(--shadow-md)] sm:p-10">
            <div className="mb-6 space-y-2">
              <Badge variant="accent">Start a Project</Badge>
              <h2 className="text-2xl font-bold sm:text-3xl">Tell us what you want to build.</h2>
            </div>
            <LeadForm
              defaultBusinessType={service.defaultBusinessType}
              submitLabel="Start a project"
            />
          </div>
        </div>
      </section>
    </>
  );
}
