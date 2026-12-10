import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { MagneticWrapper } from "@/components/motion/magnetic-button";
import { SolarModulesShowcase } from "@/components/sections/solar-modules-showcase";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <section className="border-border relative border-b">
      {/* Compact Hero Banner extending behind the transparent navbar */}
      <div className="relative -mt-[74px] overflow-hidden bg-[#fff8ee] pt-[74px] dark:bg-[#0c0e14]">
        <div className="pointer-events-none absolute inset-y-2 right-0 w-full lg:w-[64%] xl:w-[60%]">
          <Image
            src="/image.png"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-contain object-right"
          />
        </div>
        {/* Readability scrim: preserves smaller team graphic on right while keeping left copy crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fff8ee] via-[#fff8ee]/85 to-transparent md:via-[#fff8ee]/40 lg:to-transparent dark:from-[#0c0e14]/96 dark:via-[#0c0e14]/84 dark:to-[#0c0e14]/45"
        />

        <div className="container-page relative z-10 py-8 sm:py-12 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Copy & Pill CTAs */}
            <div className="space-y-6 lg:col-span-6">
              <div className="text-accent-strong inline-flex items-center gap-2 text-sm font-medium">
                <MapPin aria-hidden="true" className="text-accent h-4 w-4" />
                <span>Custom software studio · Nagpur</span>
              </div>

              <h1 className="text-text text-4xl font-semibold sm:text-5xl lg:text-[3.35rem]">
                Software your solar team will{" "}
                <span className="text-accent-strong font-bold">actually use.</span>
              </h1>

              <p className="text-text-secondary max-w-lg text-base leading-relaxed">
                Setu builds a Solar EPC CRM, from survey to subsidy to AMC, plus tailored portals
                for schools, clinics, gyms and local businesses.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticWrapper>
                  <Button asChild size="lg">
                    <Link href="#lead-form">
                      Book a free demo
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </Button>
                </MagneticWrapper>

                <Button asChild variant="outline" size="lg">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" className="text-success h-4 w-4" />
                    WhatsApp us
                  </a>
                </Button>
              </div>

              <div className="text-text-muted flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck aria-hidden="true" className="text-accent-ink h-4 w-4" />
                  Zero per-seat SaaS fees
                </span>
                <span>Founder-led support by Rishabh &amp; Aditya</span>
              </div>
            </div>

            {/* Right column kept open so the compact /image.png team visual remains clear */}
            <div className="hidden min-h-[240px] lg:col-span-6 lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Dynamic Interactive 21-Module Solar EPC CRM Grid */}
      <SolarModulesShowcase />

      {/* Trusted by Businesses Grid */}
      <TrustStrip />
    </section>
  );
}
