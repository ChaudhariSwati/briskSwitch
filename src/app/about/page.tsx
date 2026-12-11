

import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MousePointerClick, Scale } from "lucide-react";
import { JsonLd } from "@/components/layout/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { clients } from "@/data/clients";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Setu Solution — Founders & Custom Software Team in Nagpur",
  description:
    "Meet Rishabh Tripathi and Aditya Mishra, co-founders of Setu Solution in Wadi, Nagpur. Learn how we design, build, and support custom business software in person.",
  path: "/about",
});

const values = [
  {
    icon: MousePointerClick,
    title: "Built for the staff who actually click the buttons",
    description:
      "Software fails when it feels like extra homework for receptionists or site engineers. We design screens around how your team already works.",
  },
  {
    icon: Scale,
    title: "Honest scoping without inflated claims",
    description:
      "If a ready-made spreadsheet or off-the-shelf tool solves your problem for ₹500/month, we tell you directly instead of selling unnecessary custom builds.",
  },
  {
    icon: MapPin,
    title: "Founder accountability in Nagpur",
    description:
      "You talk directly to Rishabh and Aditya from discovery through post-launch support—including on-site visits across Nagpur (Wadi, Hingna and nearby).",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: siteConfig.url },
          { name: "About", url: `${siteConfig.url}/about` },
        ])}
      />

      <section className="hero-mesh border-border border-b py-14 sm:py-20">
        <div className="container-page max-w-4xl space-y-5">
          <Badge variant="accent">
            <MapPin aria-hidden="true" className="h-3 w-3" />
            Wadi, Nagpur, Maharashtra
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Bridging everyday business operations with reliable software.
          </h1>
          <p className="text-text-secondary text-base leading-relaxed sm:text-lg">
            “Setu” means bridge. We started Setu Solution in Nagpur so local SMB owners, solar EPC
            contractors, clinics, schools, and manufacturers could get custom software tailored to
            their workflow—with real people nearby to train and support their teams.
          </p>
        </div>
      </section>

      {/* Founders */}
      <section className="border-border border-b py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Leadership
            </p>
            <h2 className="text-3xl font-bold tracking-tight">Founder-led from day one.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {siteConfig.founders.map((founder) => {
              // TODO(asset): Add founder headshots at /public/team/{slug}.jpg
              const hasPhoto = fs.existsSync(
                path.join(process.cwd(), "public", "team", `${founder.slug}.jpg`)
              );
              return (
                <div
                  key={founder.name}
                  className="border-border bg-surface flex h-full flex-col justify-between space-y-4 rounded-[var(--radius-xl)] border p-6 sm:p-8"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-text text-xl font-bold">{founder.name}</h3>
                        <p className="text-accent-strong text-sm font-semibold">{founder.role}</p>
                      </div>
                      {hasPhoto ? (
                        <Image
                          src={`/team/${founder.slug}.jpg`}
                          alt={founder.name}
                          width={52}
                          height={52}
                          className="border-border h-13 w-13 shrink-0 rounded-full border object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="bg-surface-muted border-border text-text flex h-12 w-12 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-bold"
                        >
                          {founder.initials}
                        </span>
                      )}
                    </div>
                    <p className="text-text-secondary text-sm leading-relaxed">{founder.focus}</p>
                  </div>
                  {founder.linkedin ? (
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-strong text-xs font-semibold hover:underline"
                    >
                      LinkedIn profile
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values & Process */}
      <section className="border-border bg-surface/50 border-b py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              How We Operate
            </p>
            <h2 className="text-3xl font-bold tracking-tight">Three principles we stick to.</h2>
          </div>

          <div className="grid auto-rows-fr gap-6 md:grid-cols-3">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="border-border bg-surface flex h-full flex-col space-y-3 rounded-[var(--radius-lg)] border p-6"
                >
                  <Icon aria-hidden="true" className="text-accent h-5 w-5" />
                  <h3 className="text-text text-lg font-bold">{val.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Roster */}
      <section className="py-16 sm:py-20">
        <div className="container-page space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
                Clients We Serve
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Trusted across solar, healthcare, real estate, and manufacturing.
              </h2>
            </div>
            <Button asChild>
              <Link href="/contact#lead-form">
                Work with us <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {clients.map((client) => (
              <li
                key={client.id}
                className="border-border bg-surface flex items-center justify-between rounded-[var(--radius-md)] border px-4 py-3.5"
              >
                <div>
                  <p className="text-text text-sm font-semibold">{client.name}</p>
                  <p className="text-text-muted text-xs">{client.sector}</p>
                </div>
                <CheckCircle2 aria-hidden="true" className="text-success h-4 w-4" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
