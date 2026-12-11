import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { JsonLd } from "@/components/layout/json-ld";
import { MdxContent } from "@/components/mdx/mdx-content";
import { WorkCaseStudyVisual } from "@/components/sections/work-case-study-visual";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getAllWorkStudies, getRealWorkImagePath, getWorkStudyBySlug } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

const INTERACTIVE_SLUGS = new Set([
  "solar-epc-operations-platform",
  "whatsapp-lead-amc-automation",
  "clinic-patient-queue-billing",
  "solar-epc-lead-website",
  "switchgear-inventory-dispatch",
]);

export function generateStaticParams() {
  return getAllWorkStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getWorkStudyBySlug(slug);
  if (!study) return {};

  return buildMetadata({
    title: `${study.frontmatter.title} — Case Study`,
    description: study.frontmatter.description,
    path: `/work/${study.slug}`,
  });
}

export default async function WorkStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getWorkStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  const pageUrl = `${siteConfig.url}/work/${study.slug}`;
  // TODO(asset): Add real PNG screenshot at /public/work/{slug}.png
  const realPng = getRealWorkImagePath(study.slug);
  const imageSrc = realPng ?? study.frontmatter.screenImage;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: siteConfig.url },
          { name: "Work", url: `${siteConfig.url}/work` },
          { name: study.frontmatter.title, url: pageUrl },
        ])}
      />

      <article className="py-12 sm:py-16">
        <div className="container-page max-w-4xl space-y-8">
          <Link
            href="/work"
            className="text-text-muted hover:text-text inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All case studies
          </Link>

          <header className="border-border space-y-4 border-b pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{study.frontmatter.sector}</Badge>
              <Badge variant="default">{study.frontmatter.location}</Badge>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {study.frontmatter.title}
            </h1>
            <p className="text-text-secondary text-lg">{study.frontmatter.description}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {study.frontmatter.deliverables.map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </div>
          </header>

          {INTERACTIVE_SLUGS.has(study.slug) ? (
            <figure className="border-border rounded-[var(--radius-xl)] border bg-[#fff8ee]/70 p-6 sm:p-8">
              <WorkCaseStudyVisual slug={study.slug} />
              <figcaption className="text-text-muted mt-6 text-center text-xs">
                Interactive workflow preview — click controls above to explore live states.
              </figcaption>
            </figure>
          ) : imageSrc ? (
            <figure className="border-border bg-surface relative overflow-hidden rounded-[var(--radius-xl)] border">
              {!realPng && (
                <Badge
                  variant="default"
                  className="bg-surface/90 absolute top-3 right-3 z-10 text-[10px]"
                >
                  Illustrative
                </Badge>
              )}
              <Image
                src={imageSrc}
                alt={study.frontmatter.screenCaption ?? study.frontmatter.title}
                width={960}
                height={540}
                className="h-auto w-full object-cover"
              />
              {study.frontmatter.screenCaption && (
                <figcaption className="border-border text-text-muted border-t px-4 py-3 text-xs">
                  {study.frontmatter.screenCaption}
                </figcaption>
              )}
            </figure>
          ) : null}

          <div className="border-accent/30 bg-accent-subtle/40 rounded-[var(--radius-lg)] border p-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Operational Outcome
            </p>
            <p className="text-text mt-1.5 text-sm leading-relaxed">
              {study.frontmatter.outcomeSummary}
            </p>
          </div>

          <MdxContent source={study.content} />

          {/* Honest quote block */}
          <div className="border-border bg-surface rounded-[var(--radius-lg)] border p-6">
            <div className="flex items-center justify-between gap-2">
              <Quote aria-hidden="true" className="text-accent-ink h-5 w-5" />
              <Badge variant={study.frontmatter.quoteVerified ? "success" : "default"}>
                {study.frontmatter.quoteVerified ? "Client Quote" : "Quote Pending Sign-Off"}
              </Badge>
            </div>
            {study.frontmatter.quoteVerified && study.frontmatter.quote ? (
              <blockquote className="text-text-secondary mt-3 text-base leading-relaxed">
                “{study.frontmatter.quote}”
                <footer className="text-text mt-2 text-xs font-semibold">
                  — {study.frontmatter.quoteAuthor ?? study.frontmatter.client}
                </footer>
              </blockquote>
            ) : (
              <p className="text-text-muted mt-3 text-sm">
                Signed client quote slot reserved for {study.frontmatter.client} pending review.
              </p>
            )}
          </div>

          <div className="border-border-strong bg-surface flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-xl)] border p-6 sm:p-8">
            <div className="space-y-1">
              <h2 className="text-text text-xl font-bold">Building something similar?</h2>
              <p className="text-text-secondary text-sm">
                Book a workflow review with Rishabh & Aditya in Nagpur or online.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/contact#lead-form">
                Book a demo <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          </div>
        </div>
      </article>
    </>
  );
}
