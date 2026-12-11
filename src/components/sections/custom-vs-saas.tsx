import { Reveal } from "@/components/motion/reveal";

interface ComparisonRow {
  dimension: string;
  customSetu: string;
  genericSaas: string;
}

const comparisonRows: ComparisonRow[] = [
  {
    dimension: "Workflow Fit",
    customSetu:
      "Built around your exact stages, approvals, and PDF formats (DCR/WCR, receipts, BOMs).",
    genericSaas: "Fixed fields and pipelines; staff often fall back to side spreadsheets.",
  },
  {
    dimension: "Pricing Model",
    customSetu: "Scoped one-time build + predictable support/hosting—no per-seat tax as you hire.",
    genericSaas: "Recurring monthly per-user subscriptions that rise every time you add staff.",
  },
  {
    dimension: "Onboarding & Support",
    customSetu: "In-person rollout in Nagpur and direct WhatsApp/phone access to engineers.",
    genericSaas: "Self-serve docs, ticket queues, or generic call centers.",
  },
  {
    dimension: "Data & Ownership",
    customSetu: "Your database, clean export rights, and freedom to add custom reports anytime.",
    genericSaas: "Vendor lock-in, export limits, or higher-tier paywalls for API access.",
  },
  {
    dimension: "When SaaS Makes Sense",
    customSetu:
      "When you have standard needs and 1–2 users on a tight ₹500/month budget, generic SaaS is fine.",
    genericSaas: "Quick to trial on day one if you are willing to change how your team operates.",
  },
];

export function CustomVsSaasSection() {
  return (
    <section className="border-border bg-surface/50 border-b py-12 sm:py-20">
      <div className="container-page space-y-8 sm:space-y-10">
        <Reveal className="max-w-2xl space-y-3">
          <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
            Honest Comparison
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Custom software vs. off-the-shelf SaaS.
          </h2>
          <p className="text-text-secondary text-sm sm:text-base">
            We will tell you upfront if a ready-made tool is enough. Custom software earns its keep
            when your workflow, compliance paperwork, or team size outgrows generic templates.
          </p>
        </Reveal>

        {/* Mobile Stacked Comparison Cards (no horizontal table scroll) */}
        <div className="space-y-3 md:hidden">
          {comparisonRows.map((row) => (
            <div
              key={row.dimension}
              className="border-border bg-surface rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-sm)]"
            >
              <h3 className="text-text text-sm font-bold">{row.dimension}</h3>
              <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-xl bg-[#fff8ee] p-3">
                  <p className="text-accent-strong inline-flex items-center gap-1.5 font-semibold">
                    <span className="bg-accent h-2 w-2 rounded-full" aria-hidden="true" />
                    Custom by Setu Solution
                  </p>
                  <p className="text-text-secondary mt-1">{row.customSetu}</p>
                </div>
                <div className="bg-surface-muted/70 rounded-xl p-3">
                  <p className="text-text-muted font-semibold">Off-the-Shelf SaaS</p>
                  <p className="text-text-muted mt-1">{row.genericSaas}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Comparison Table */}
        <div className="border-border bg-surface hidden overflow-x-auto rounded-[var(--radius-xl)] border shadow-[var(--shadow-sm)] md:block">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-border bg-surface-muted/70 border-b">
                <th scope="col" className="text-text-muted px-6 py-4 font-semibold">
                  Criteria
                </th>
                <th scope="col" className="text-text px-6 py-4 font-semibold">
                  <span className="inline-flex items-center gap-2">
                    <span className="bg-accent h-2 w-2 rounded-full" aria-hidden="true" />
                    Custom by Setu Solution
                  </span>
                </th>
                <th scope="col" className="text-text-muted px-6 py-4 font-semibold">
                  Off-the-Shelf SaaS
                </th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {comparisonRows.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <th scope="row" className="text-text px-6 py-4 font-semibold whitespace-nowrap">
                    {row.dimension}
                  </th>
                  <td className="text-text-secondary px-6 py-4 leading-relaxed">
                    {row.customSetu}
                  </td>
                  <td className="text-text-muted px-6 py-4 leading-relaxed">{row.genericSaas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
