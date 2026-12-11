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
import { getServiceBySlug, services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd, faqPageJsonLd, serviceJsonLd } from "@/lib/jsonld";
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

      <section className="hero-mesh border-b border-[#e5e7eb] py-12 md:py-24">
        <div className="container-page grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-[760px] space-y-6 lg:col-span-7">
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
                  Start a project <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 w-full sm:w-[200px]">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="text-success h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Interactive Dashboard Mockup Placeholder */}
          <div className="lg:col-span-5">
            <div
              aria-label={`${service.name} dashboard preview`}
              className="bg-surface rounded-2xl border border-[#e5e7eb] p-6 shadow-[var(--shadow-md)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff7a00]"
            >
              <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a00]" />
                  <span className="text-text-muted ml-2 font-mono text-xs">{service.slug}.app</span>
                </div>
                <span className="bg-accent-subtle text-accent-strong rounded-full px-2.5 py-0.5 text-xs font-semibold">
                  Workspace Preview
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {service.deliverables.slice(0, 4).map((item, idx) => (
                  <div
                    key={item.title}
                    className="bg-surface-muted/60 flex items-center justify-between gap-4 rounded-xl border border-[#e5e7eb] px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-text truncate text-sm font-semibold">{item.title}</p>
                      <div className="mt-1.5 h-1.5 w-32 max-w-full rounded-full bg-[#e5e7eb]">
                        <div
                          className="h-1.5 rounded-full bg-[#ff7a00]"
                          style={{ width: `${85 - idx * 12}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-accent-strong shrink-0 font-mono text-xs font-semibold">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
            <h2 className="text-2xl font-bold sm:text-3xl">What we engineer</h2>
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

      <section id="service-enquiry-form" className="mt-16 scroll-mt-24 py-12 md:py-24">
        <div className="container-page">
          <div className="bg-surface mx-auto max-w-[680px] rounded-2xl border border-[#e5e7eb] p-8 shadow-[var(--shadow-md)] sm:p-10">
            <div className="mb-6 space-y-2">
              <Badge variant="accent">Scope Your Project</Badge>
              <h2 className="text-2xl font-bold sm:text-3xl">Tell us what you want to build.</h2>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
