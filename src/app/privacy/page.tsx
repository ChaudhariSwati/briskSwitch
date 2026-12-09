import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Setu Solution handles enquiry data, cookies, and analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-3xl space-y-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Privacy Policy</h1>
        <p className="text-text-muted text-sm">Last updated: December 2026</p>

        <div className="text-text-secondary space-y-4 text-sm leading-relaxed">
          <p>
            {siteConfig.name} ({siteConfig.location.display}) respects your privacy. This policy
            explains what information we collect when you browse {siteConfig.url} or submit a demo
            enquiry.
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">1. Information you provide</h2>
          <p>
            When you submit our contact or demo form, we collect your name, phone number, business
            type, estimated budget range, and project details solely to respond to your enquiry and
            prepare a product demo or proposal.
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">2. How we use & protect data</h2>
          <p>
            We do not sell, rent, or trade your phone number or project information to third-party
            marketers. Enquiry notifications are delivered to {siteConfig.contact.email}.
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">3. Analytics & spam prevention</h2>
          <p>
            We use privacy-friendly performance telemetry (Vercel Analytics / Speed Insights) and
            rate-limiting safeguards to keep the site fast and prevent automated spam submissions.
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">4. Contact</h2>
          <p>
            To update or delete your submitted enquiry details, write to{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-accent-ink underline">
              {siteConfig.contact.email}
            </a>{" "}
            or call {siteConfig.contact.primaryPhone}.
          </p>
        </div>
      </div>
    </section>
  );
}
