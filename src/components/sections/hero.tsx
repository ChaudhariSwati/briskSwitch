import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { MagneticWrapper } from "@/components/motion/magnetic-button";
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
        {/* Readability scrim: blends image left edge seamlessly into #fff8ee cream canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fff8ee] via-[#fff8ee] via-[44%] to-transparent dark:from-[#0c0e14] dark:via-[#0c0e14]/90 dark:via-[46%] dark:to-[#0c0e14]/45"
        />

        <div className="container-page relative z-10 py-8 sm:py-12 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Copy & Pill CTAs */}
            <div className="space-y-6 lg:col-span-6">
              <div className="text-accent-strong inline-flex items-center gap-2 text-sm font-medium">
                <MapPin aria-hidden="true" className="text-accent h-4 w-4" />
                <span>Custom software studio · Nagpur</span>
              </div>

              {/* Overlapping client logo cluster matching reference strip */}
              <div className="flex flex-wrap items-center gap-3.5">
                <div className="flex -space-x-2.5">
                  {heroLogoStack.map((client) => (
                    <div
                      key={client.id}
                      title={client.name}
                      className="border-border relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 bg-white p-1 shadow-xs ring-2 ring-[#fff8ee] dark:ring-[#0c0e14]"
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
