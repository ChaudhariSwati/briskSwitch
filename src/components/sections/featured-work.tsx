import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { featuredWorkPreviews } from "@/data/work-previews";

export function FeaturedWorkSection() {
  return (
    <section className="border-border border-b py-12 sm:py-20">
      <div className="container-page space-y-8 sm:space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Selected Work
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              Practical systems built for real operations.
            </h2>
            <p className="text-text-secondary text-sm sm:text-base">
              See how we structure problem-solving across Solar EPC teams, healthcare clinics, and
              industrial distributors.
            </p>
          </Reveal>

          <Button asChild variant="outline" className="self-start sm:self-auto">
            <Link href="/work">
              All case studies <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredWorkPreviews.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <article className="border-border bg-surface hover:border-border-strong flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-6 transition-colors">
                <div className="space-y-4">
                  <p className="text-accent-ink font-mono text-xs font-semibold">
                    {project.sector}
                  </p>
                  <h3 className="text-text text-xl leading-snug font-semibold">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-accent-ink transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{project.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.deliverables.map((tag) => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="border-border mt-auto border-t pt-4">
                  {project.outcomeNote ? (
                    <p className="text-text-muted text-xs">
                      <strong className="text-text">Outcome:</strong> {project.outcomeNote}
                    </p>
                  ) : null}
                  <Link
                    href={`/work/${project.slug}`}
                    className="text-accent-strong mt-3 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                  >
                    Read case study <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
