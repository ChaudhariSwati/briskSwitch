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

      <section className="hero-mesh border-border border-b py-14 sm:py-20">
        <div className="container-page max-w-4xl space-y-6">
          <Badge variant="accent">Service • {service.name}</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{service.h1}</h1>
          <p className="text-text-secondary text-base leading-relaxed sm:text-lg">
            {service.heroLead}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#service-enquiry-form">
                Start a project <ArrowRight aria-hidden="true" className="h-4 w-4" />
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

      <section className="border-border border-b py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Best Fit
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Who this is built for</h2>
            <ul className="space-y-3 pt-2">
              {service.idealFor.map((item) => (
                <li
                  key={item}
                  className="border-border bg-surface text-text-secondary flex items-start gap-2.5 rounded-[var(--radius-md)] border p-4 text-sm"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-success mt-0.5 h-4 w-4 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Deliverables
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">What we engineer</h2>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <article
                  key={item.title}
                  className="border-border bg-surface rounded-[var(--radius-lg)] border p-5"
                >
                  <h3 className="text-text text-base font-bold">{item.title}</h3>
                  <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-border bg-surface/50 border-b py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              FAQs
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          </div>
          <div className="border-border bg-surface rounded-[var(--radius-xl)] border px-6 py-2 lg:col-span-7">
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

      <section id="service-enquiry-form" className="scroll-mt-20 py-16 sm:py-20">
        <div className="container-page">
          <div className="border-border-strong bg-surface mx-auto max-w-3xl rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-md)] sm:p-10">
            <div className="mb-6 space-y-2">
              <Badge variant="accent">Scope Your Project</Badge>
              <h2 className="text-2xl font-bold sm:text-3xl">Tell us what you want to build.</h2>
            </div>
            <LeadForm defaultBusinessType={service.defaultBusinessType} />
          </div>
        </div>
      </section>
    </>
  );
}
