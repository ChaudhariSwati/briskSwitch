import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms of use for Setu Solution's marketing website and software enquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-3xl space-y-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Terms of Service</h1>
        <p className="text-text-muted text-sm">Last updated: December 2026</p>

        <div className="text-text-secondary space-y-4 text-sm leading-relaxed">
          <p>
            By accessing {siteConfig.url}, you agree to these website terms of use for{" "}
            {siteConfig.name} ({siteConfig.location.display}).
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">1. Informational previews & quotes</h2>
          <p>
            Interactive product previews, sample pipeline records, and indicative delivery timelines
            shown on this website are illustrative. Final scope, pricing, and delivery milestones
            are confirmed in a written proposal signed by both parties.
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">2. Intellectual property</h2>
          <p>
            All Setu Solution branding, website copy, and software designs belong to{" "}
            {siteConfig.name}. Client trademarks shown in our partner roster remain the property of
            their respective owners.
          </p>
          <h2 className="text-text pt-2 text-xl font-bold">3. Governing law</h2>
          <p>
            Any disputes relating to software engagements are governed by applicable Indian law with
            jurisdiction in Nagpur, Maharashtra.
          </p>
        </div>
      </div>
    </section>
  );
}
