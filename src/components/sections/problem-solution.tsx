import { AlertTriangle, CheckCircle2, FileSpreadsheet, Layers } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const chaosPoints = [
  "Customer enquiries buried inside personal WhatsApp chats and forwarded voice notes",
  "Multiple versions of Excel quotations floating around with outdated panel or GST rates",
  "Lost site survey photos, missed DISCOM deadlines, and forgotten AMC renewals",
];

const systemPoints = [
  "Every lead, survey sheet, BOM quotation, and invoice linked to one project ID",
  "Role-based views for owners, field engineers, office clerks, and service staff",
  "Automated reminders for follow-ups, subsidy milestones, fees, or AMC cleaning",
];

export function ProblemSolutionSection() {
  return (
    <section className="border-border border-b py-12 sm:py-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
            Why Businesses Switch
          </p>
          <h2 className="text-2xl font-semibold sm:text-4xl">
            Replace the Excel-and-WhatsApp juggling
          </h2>
          <p className="text-text-secondary text-sm sm:text-base">
            Move out of scattered spreadsheets and chat screenshots into one reliable system your
            staff actually opens every morning.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="border-border bg-surface h-full rounded-[var(--radius-lg)] border p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="bg-surface-muted text-text-muted flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)]">
                  <FileSpreadsheet aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-text text-lg font-semibold">
                    The Spreadsheet &amp; Chat Trap
                  </h3>
                  <p className="text-text-muted text-xs">Common daily friction</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3.5">
                {chaosPoints.map((point) => (
                  <li key={point} className="text-text-secondary flex items-start gap-3 text-sm">
                    <AlertTriangle
                      aria-hidden="true"
                      className="text-text-muted mt-0.5 h-4 w-4 shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-accent/45 bg-surface h-full rounded-[var(--radius-lg)] border p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <div className="flex items-center gap-3">
                <div className="bg-accent-subtle text-accent-strong flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)]">
                  <Layers aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-text text-lg font-semibold">One Custom Operational System</h3>
                  <p className="text-text-muted text-xs">Designed around your team</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3.5">
                {systemPoints.map((point) => (
                  <li key={point} className="text-text-secondary flex items-start gap-3 text-sm">
                    <CheckCircle2
                      aria-hidden="true"
                      className="text-success mt-0.5 h-4 w-4 shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
