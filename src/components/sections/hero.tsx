import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { MagneticWrapper } from "@/components/motion/magnetic-button";
import { SolarCrmPreview } from "@/components/sections/solar-crm-preview";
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
    <section className="hero-mesh border-border relative overflow-hidden border-b">
      {/* Subtle geometric "+" pattern in bottom-left matching editorial design */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="text-border-strong/60 pointer-events-none absolute -bottom-2 left-4 hidden h-28 w-28 lg:block"
      >
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const cx = 14 + col * 24 + row * 4;
            const cy = 20 + row * 24 - col * 4;
            return (
              <g key={`${row}-${col}`} stroke="currentColor" strokeWidth="1.4">
                <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} />
                <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} />
              </g>
            );
          })
        )}
      </svg>

      <div className="container-page relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & Pill CTAs */}
          <div className="space-y-6 lg:col-span-6">
            <div className="text-text-secondary inline-flex items-center gap-2 text-sm font-medium">
              <MapPin aria-hidden="true" className="text-accent-ink h-4 w-4" />
              <span>We Develop in Wadi, Nagpur</span>
            </div>

            <h1 className="text-text text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Custom <span className="text-accent font-bold">Software</span> for{" "}
              <span className="text-accent font-bold">Solar EPCs &amp; Growing</span> Businesses
            </h1>

            <p className="text-text-secondary max-w-lg text-base leading-relaxed">
              Software your team will actually use—led by our flagship{" "}
              <Link
                href="/solutions/solar-crm"
                className="text-text decoration-accent hover:text-accent-ink font-semibold underline decoration-2 underline-offset-4"
              >
                Solar EPC CRM
              </Link>{" "}
              plus tailored portals for schools, clinics, gyms, and local enterprises.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticWrapper>
                <Button asChild size="lg">
                  <Link href="#lead-form">
                    Get Started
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

          {/* Right Interactive Product Preview framed with concentric rings & dot matrix */}
          <div className="relative lg:col-span-6">
            {/* Concentric thin architectural rings */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="text-border/80 pointer-events-none absolute -top-12 left-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2"
            >
              {[75, 110, 145, 180, 208].map((r) => (
                <circle
                  key={r}
                  cx="210"
                  cy="210"
                  r={r}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              ))}
            </svg>

            {/* 3x4 warm dot matrix accent bottom-right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 60 80"
              className="pointer-events-none absolute right-2 -bottom-5 z-10 hidden h-20 w-14 sm:block"
            >
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2].map((col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={10 + col * 18}
                    cy={10 + row * 18}
                    r="3.2"
                    fill={col === 2 ? "#ff7a00" : "#d8d1c9"}
                  />
                ))
              )}
            </svg>

            <div className="relative z-10">
              <SolarCrmPreview />
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip */}
      <TrustStrip />
    </section>
  );
}
