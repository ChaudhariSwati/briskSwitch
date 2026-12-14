import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { MagneticWrapper } from "@/components/motion/magnetic-button";
import { FaqSection } from "@/components/sections/faq-section";
import { SolarModulesShowcase } from "@/components/sections/solar-modules-showcase";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Button } from "@/components/ui/button";
import { getVerifiedClaim } from "@/data/claims";
import { clients } from "@/data/clients";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function HeroSection() {
  const verifiedClientClaim = getVerifiedClaim("nagpurClientsListed");
  const heroLogoStack = clients.slice(0, 5);
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <section className="border-border relative border-b">
      {/* Hero Banner extending behind the transparent navbar */}
      <div className="relative -mt-[74px] overflow-hidden bg-[#fff8ee] pt-[74px] lg:flex lg:min-h-[min(100svh,820px)] lg:items-center">
        {/* Mobile background team visual + readability scrim (lg:hidden so desktop is untouched) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden">
          <Image
            src="/image.png"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-cover object-[82%_center] opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#fff8ee]/95 via-[#fff8ee]/75 via-[48%] to-[#fff8ee]/55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#fff8ee]/80 via-[#fff8ee]/45 to-transparent"
          />
        </div>

        {/* Desktop background team visual */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-full lg:block lg:w-[64%] xl:w-[62%]"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.5) 18%, black 38%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.5) 18%, black 38%)",
          }}
        >
          <Image
            src="/image.png"
            alt=""
            fill
            priority
            aria-hidden="true"
            className="object-contain object-right"
          />
        </div>
        {/* Desktop readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#fff8ee] via-[#fff8ee]/95 via-[44%] to-transparent lg:block"
        />

        <div className="container-page relative z-10 w-full py-7 sm:py-12 md:py-16 lg:py-20">
          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Pill CTAs */}
            <div className="max-w-[760px] space-y-5 sm:space-y-6 lg:col-span-6">
              <div className="text-accent-strong inline-flex items-center gap-2 text-xs font-medium sm:text-sm">
                <MapPin aria-hidden="true" className="text-accent h-4 w-4 shrink-0" />
                <span>Custom software studio · Nagpur</span>
              </div>

              {/* Overlapping client logo cluster matching reference strip */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex -space-x-2.5">
                  {heroLogoStack.map((client) => (
                    <div
                      key={client.id}
                      title={client.name}
                      className="border-border relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 bg-white p-1 shadow-xs ring-2 ring-[#fff8ee] sm:h-10 sm:w-10"
                    >
                      <Image
                        src={client.logoPath}
                        alt={client.name}
                        width={36}
                        height={36}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-xs leading-snug">
                  <p className="text-text font-semibold">
                    {verifiedClientClaim
                      ? `Trusted by ${verifiedClientClaim.value} Nagpur teams`
                      : "Trusted by Indian Solar EPC teams"}
                  </p>
                  <p className="text-text-muted">Solar EPCs, clinics, real estate &amp; SMBs</p>
                </div>
              </div>

              <h1 className="text-text text-[2rem] leading-[1.1] font-semibold sm:text-5xl lg:text-[3.35rem]">
                Software your solar team will{" "}
                <span className="text-accent-strong font-bold">actually use.</span>
              </h1>

              <p className="text-text-secondary max-w-[760px] text-[15px] leading-relaxed sm:text-base">
                Setu builds a Solar EPC CRM, from survey to subsidy to AMC, plus tailored portals
                for schools, clinics, gyms and local businesses.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-4 sm:pt-2">
                <MagneticWrapper className="w-full sm:w-auto">
                  <Button asChild size="lg" className="h-12 w-full sm:w-[200px]">
                    <Link href="#lead-form">
                      Book a demo
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                    </Link>
                  </Button>
                </MagneticWrapper>

                <Button asChild variant="outline" size="lg" className="h-12 w-full sm:w-[200px]">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" className="text-success h-4 w-4 shrink-0" />
                    WhatsApp us
                  </a>
                </Button>
              </div>

              <div className="text-text-muted flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:pt-2 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck aria-hidden="true" className="text-accent-ink h-4 w-4 shrink-0" />
                  Zero per-seat SaaS fees
                </span>
              </div>
            </div>

            {/* Right column kept open on desktop so the /image.png team visual remains clear */}
            <div className="hidden min-h-[240px] lg:col-span-6 lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Dynamic Interactive 21-Module Solar EPC CRM Grid */}
      <SolarModulesShowcase />

      {/* Trusted by Businesses Grid */}
      <TrustStrip />

      {/* Common Queries / FAQ Accordion */}
      <FaqSection />
    </section>
  );
}
