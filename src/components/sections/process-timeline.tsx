import { Compass, Hammer, PenTool, Rocket } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const processSteps = [
  {
    step: "01",
    title: "Map",
    timeline: "Indicative: Days 1–3",
    description:
      "We sit with your team (in person in Nagpur or on a call) to trace your real registers, Excel sheets, WhatsApp handoffs, and printouts.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Design",
    timeline: "Indicative: Days 4–7",
    description:
      "You review clickable screen flows, user roles, and PDF output formats before heavy engineering begins.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Build",
    timeline: "Indicative: Weeks 2–5*",
    description:
      "We build in weekly milestones so your team tests real forms, calculations, and reports early—not only at the end.",
    icon: Hammer,
  },
  {
    step: "04",
    title: "Launch",
    timeline: "Ongoing Local Support",
    description:
      "We import existing data, train your staff on-site, and stay available on WhatsApp and phone for updates as your business grows.",
    icon: Rocket,
  },
];

export function ProcessTimelineSection() {
  return (
    <section className="border-border bg-surface/50 border-b py-16 sm:py-20">
      <div className="container-page space-y-10">
        <Reveal className="max-w-2xl space-y-3">
          <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
            How We Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From workflow audit to live rollout—without guesswork.
          </h2>
          <p className="text-text-secondary text-base">
            Four focused stages designed so owners and staff stay in control at every milestone.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="border-border bg-surface flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-accent-ink font-mono text-xs font-semibold">
                        Step {item.step}
                      </span>
                      <Icon aria-hidden="true" className="text-text-muted h-4 w-4" />
                    </div>
                    <h3 className="text-text mt-3 text-xl font-bold">{item.title}</h3>
                    <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <p className="border-border text-text-muted mt-5 border-t pt-3 font-mono text-[11px]">
                    {item.timeline}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="text-text-muted text-xs">
          *Timelines are indicative placeholders; exact delivery schedules are locked after the
          discovery audit based on scope and integrations.
        </p>
      </div>
    </section>
  );
}
