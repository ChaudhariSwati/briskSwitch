import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkCaseStudyVisual } from "@/components/sections/work-case-study-visual";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAllWorkStudies, getRealWorkImagePath } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

const INTERACTIVE_SLUGS = new Set([
  "solar-epc-operations-platform",
  "whatsapp-lead-amc-automation",
  "clinic-patient-queue-billing",
  "solar-epc-lead-website",
  "switchgear-inventory-dispatch",
]);

export const metadata: Metadata = buildMetadata({
  title: "Work & Case Studies — Custom Software & Solar CRM",
  description:
    "Explore how Setu Solution builds practical CRM, clinic queue, and order dispatch systems for businesses in Nagpur and across India.",
  path: "/work",
});

export default function WorkIndexPage() {
  const studies = getAllWorkStudies();

  return (
    <>
      <section className="hero-mesh border-border border-b py-14 sm:py-20">
        <div className="container-page max-w-3xl space-y-4">
          <Badge variant="accent">Case Studies</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Systems built for daily operations.
          </h1>
          <p className="text-text-secondary text-base sm:text-lg">
            A closer look at the problems, architecture choices, and operational outcomes behind our
            client platforms.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-8">
          {studies.map((study) => {
            // TODO(asset): Add real PNG screenshots at /public/work/{slug}.png
            const realPng = getRealWorkImagePath(study.slug);
            const imageSrc = realPng ?? study.frontmatter.screenImage;
            return (
              <article
                key={study.slug}
                className="border-border bg-surface grid gap-6 rounded-[var(--radius-xl)] border p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex h-full flex-col space-y-4 lg:col-span-7">
                  <p className="text-accent-strong font-mono text-xs font-semibold">
                    {study.frontmatter.sector} • {study.frontmatter.location}
                  </p>
                  <h2 className="text-text text-2xl font-bold sm:text-3xl">
                    <Link
                      href={`/work/${study.slug}`}
                      className="hover:text-accent-strong transition-colors"
                    >
                      {study.frontmatter.title}
                    </Link>
                  </h2>
                  <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
                    {study.frontmatter.description}
                  </p>
                  {study.frontmatter.outcomeSummary && (
                    <p className="text-text-muted text-xs">
                      <strong className="text-text">Outcome:</strong>{" "}
                      {study.frontmatter.outcomeSummary}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {study.frontmatter.deliverables.map((item) => (
                      <Badge key={item} variant="default">
                        {item}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-auto pt-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/work/${study.slug}`}>
                        View case study <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {INTERACTIVE_SLUGS.has(study.slug) ? (
                  <div className="lg:col-span-5">
                    <WorkCaseStudyVisual slug={study.slug} />
                  </div>
                ) : imageSrc ? (
                  <div className="border-border bg-bg relative overflow-hidden rounded-[var(--radius-lg)] border lg:col-span-5">
                    {!realPng && (
                      <Badge
                        variant="default"
                        className="bg-surface/90 absolute top-2.5 right-2.5 z-10 text-[10px]"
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
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
