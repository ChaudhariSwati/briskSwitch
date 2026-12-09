import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, PhoneCall, Users } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FoundersBlockSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    "Hello Rishabh & Aditya, I would like to schedule an in-person / video software discussion."
  );

  return (
    <section className="border-border border-b py-16 sm:py-20">
      <div className="container-page">
        <div className="border-border bg-surface grid gap-8 rounded-[var(--radius-xl)] border p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="space-y-5 lg:col-span-7">
            <Badge variant="accent">
              <MapPin aria-hidden="true" className="h-3 w-3" />
              Founder-Led • Wadi, Nagpur
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Direct engineering support—not an outsourced ticket queue.
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Setu Solution is led directly by founders{" "}
              <strong className="text-text">Rishabh Tripathi</strong> and{" "}
              <strong className="text-text">Aditya Mishra</strong> from Wadi, Nagpur. When your
              staff has a question or your business rules change, we visit your office or jump on a
              call the same day.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="md">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Message the founders
                </a>
              </Button>
              <Button asChild variant="outline" size="md">
                <Link href="/about">
                  About our team <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {siteConfig.founders.map((founder, idx) => (
              <Reveal key={founder.name} delay={idx * 0.06}>
                <div className="border-border bg-bg/70 rounded-[var(--radius-lg)] border p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-text text-base font-bold">{founder.name}</h3>
                      <p className="text-accent-ink text-xs font-semibold">{founder.role}</p>
                    </div>
                    <Users aria-hidden="true" className="text-text-muted h-4 w-4" />
                  </div>
                  <p className="text-text-secondary mt-2.5 text-sm">{founder.focus}</p>
                </div>
              </Reveal>
            ))}

            <div className="border-border bg-surface-muted/60 text-text-secondary flex items-center justify-between rounded-[var(--radius-lg)] border px-5 py-3.5 text-xs">
              <span className="inline-flex items-center gap-2 font-medium">
                <PhoneCall aria-hidden="true" className="text-accent-ink h-4 w-4" />
                {siteConfig.contact.primaryPhone}
              </span>
              <span>Nagpur 440023</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
