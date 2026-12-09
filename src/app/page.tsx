import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { CustomVsSaasSection } from "@/components/sections/custom-vs-saas";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturedWorkSection } from "@/components/sections/featured-work";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { FoundersBlockSection } from "@/components/sections/founders-block";
import { HeroSection } from "@/components/sections/hero";
import { IndustriesBentoSection } from "@/components/sections/industries-bento";
import { ProblemSolutionSection } from "@/components/sections/problem-solution";
import { ProcessTimelineSection } from "@/components/sections/process-timeline";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { buildMetadata } from "@/lib/seo";

const SolarStepperSection = dynamic(() =>
  import("@/components/sections/solar-stepper").then((mod) => mod.SolarStepperSection)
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
      {/* 3. Flagship: Solar CRM Lifecycle Horizontal Stepper */}
      <SolarStepperSection />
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
      {/* 10. FAQ Accordion + FAQPage JSON-LD */}
      <FaqSection />
      {/* 11. Final CTA + Lead Form */}
      <FinalCtaSection />
    </>
  );
}
