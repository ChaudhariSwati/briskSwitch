import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Dumbbell,
  GraduationCap,
  Hospital,
  Pill,
  Scissors,
  Stethoscope,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { industries, type IndustryConfig } from "@/data/industries";
import { cn } from "@/lib/utils";

const INDUSTRY_ICONS: Record<IndustryConfig["slug"], LucideIcon> = {
  "school-erp": GraduationCap,
  hospital: Hospital,
  clinic: Stethoscope,
  gym: Dumbbell,
  pharmacy: Pill,
  salon: Scissors,
  "restaurant-pos": UtensilsCrossed,
  "real-estate": Building2,
};

export function IndustriesBentoSection() {
  return (
    <section className="border-border border-b py-12 sm:py-20">
      <div className="container-page space-y-8 sm:space-y-10">
        <Reveal className="max-w-2xl space-y-3">
          <Badge variant="default">Also Built For</Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Tailored software for local &amp; regional industries.
          </h2>
          <p className="text-text-secondary text-sm sm:text-base">
            Alongside our flagship Solar EPC CRM, we build focused operational systems for schools,
            healthcare, retail, hospitality, and real estate teams in Nagpur and across India.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {industries.map((industry, idx) => {
            const Icon = INDUSTRY_ICONS[industry.slug];
            const isWide = industry.bentoSpan === "wide";
            return (
              <Reveal
                key={industry.slug}
                delay={idx * 0.03}
                className={cn(
                  isWide ? "md:col-span-6 lg:col-span-6" : "md:col-span-3 lg:col-span-3"
                )}
              >
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group border-border bg-surface hover:border-accent/60 flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-6 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="bg-surface-muted text-accent-ink group-hover:bg-accent-subtle flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] transition-colors">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="text-text-muted group-hover:text-accent-ink h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <div>
                      <h3 className="text-text text-lg font-semibold">{industry.shortName}</h3>
                      <p className="text-text-muted mt-1.5 text-sm leading-relaxed">
                        {industry.bentoSummary}
                      </p>
                    </div>
                  </div>
                  <p className="text-accent-ink mt-5 text-xs font-semibold">
                    View {industry.shortName} features
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
