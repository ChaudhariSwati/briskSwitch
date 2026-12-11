import { Quote } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="border-border bg-surface/50 border-b py-12 sm:py-20">
      <div className="container-page space-y-8 sm:space-y-10">
        <Reveal className="max-w-2xl space-y-3">
          <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
            Client Feedback
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Built alongside local business owners.
          </h2>
          <p className="text-text-secondary text-sm sm:text-base">
            We only publish real, signed client quotes. Verified partner stories are being added as
            each rollout completes.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="border-border bg-surface flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote aria-hidden="true" className="text-accent-ink h-5 w-5" />
                    <Badge variant={item.verified ? "success" : "default"}>
                      {item.verified ? "Verified Quote" : "Client Partner • Quote Pending"}
                    </Badge>
                  </div>

                  {item.verified ? (
                    <blockquote className="text-text-secondary text-sm leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                  ) : (
                    <p className="text-text-muted text-sm leading-relaxed">
                      Active delivery engagement in{" "}
                      <span className="text-text-secondary font-medium">{item.projectType}</span>.
                      Written review slot reserved pending client sign-off.
                    </p>
                  )}
                </div>

                <div className="border-border mt-6 border-t pt-4">
                  <p className="text-text text-sm font-semibold">{item.company}</p>
                  <p className="text-text-muted text-xs">
                    {item.verified ? `${item.clientName} • ` : ""}
                    {item.city} • {item.projectType}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
