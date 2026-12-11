import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { CustomVsSaasSection } from "@/components/sections/custom-vs-saas";
import { FeaturedWorkSection } from "@/components/sections/featured-work";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { FoundersBlockSection } from "@/components/sections/founders-block";
import { HeroSection } from "@/components/sections/hero";
import { IndustriesBentoSection } from "@/components/sections/industries-bento";
import { ProblemSolutionSection } from "@/components/sections/problem-solution";
import { ProcessTimelineSection } from "@/components/sections/process-timeline";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { buildMetadata } from "@/lib/seo";

const SdlcWorkflowSection = dynamic(() =>
  import("@/components/sections/sdlc-workflow").then((mod) => mod.SdlcWorkflowSection)
);

export const metadata: Metadata = buildMetadata({
  title: "Setu Solution — Custom Software Company & Solar EPC CRM in Nagpur",
  description:
    "Nagpur-based custom software company building Solar EPC CRM (lead to DISCOM/PM Surya Ghar & AMC), School ERP, Healthcare, Gym, Real Estate, websites, and AI automation.",
  path: "/",
  keywords: [
    "custom software company Nagpur",
    "solar CRM India",
    "solar EPC CRM",
    "school ERP Nagpur",
    "Setu Solution Nagpur",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero + Interactive Solar CRM Preview + Trust Strip */}
      <HeroSection />
      {/* 2. Problem -> Solution Strip */}
      <ProblemSolutionSection />
      {/* 3. Setu Solution 6-Stage SDLC Workflow */}
      <SdlcWorkflowSection />
      {/* 4. Industries Bento Grid */}
      <IndustriesBentoSection />
      {/* 5. Why Custom vs SaaS Comparison */}
      <CustomVsSaasSection />
      {/* 6. Featured Case Studies */}
      <FeaturedWorkSection />
      {/* 7. Process Timeline */}
      <ProcessTimelineSection />
      {/* 8. Founders / Local Support Block */}
      <FoundersBlockSection />
      {/* 9. Testimonials */}
      <TestimonialsSection />
      {/* 10. Final CTA + Lead Form */}
      <FinalCtaSection />
    </>
  );
}
