import dynamic from "next/dynamic";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

const LeadForm = dynamic(() => import("@/components/forms/lead-form").then((mod) => mod.LeadForm));

export function FinalCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <section id="lead-form" className="scroll-mt-20 py-16 sm:py-20">
      <div className="container-page">
        <div className="border-border-strong bg-surface grid gap-10 rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-md)] sm:p-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <Badge variant="accent">Book a Free Demo</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              See how your workflow runs in a single system.
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Tell us what your team currently tracks on paper, Excel, or WhatsApp. We will walk you
              through a live Solar EPC CRM demo or scope a custom build—in person in Nagpur or on a
              screen-share call.
            </p>

            <div className="border-border text-text-secondary space-y-3 border-t pt-5 text-sm">
              <div className="flex items-center gap-2.5">
                <Phone aria-hidden="true" className="text-accent-ink h-4 w-4" />
                <a
                  href={`tel:${siteConfig.contact.primaryPhoneE164}`}
                  className="hover:text-text font-medium"
                >
                  {siteConfig.contact.primaryPhone}
                </a>
                <span className="text-text-muted">/</span>
                <a
                  href={`tel:${siteConfig.contact.secondaryPhoneE164}`}
                  className="hover:text-text"
                >
                  {siteConfig.contact.secondaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="text-accent-ink h-4 w-4" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-text">
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="text-accent-ink mt-0.5 h-4 w-4 shrink-0" />
                <span>{siteConfig.location.display}</span>
              </div>
            </div>

            <Button asChild variant="outline" size="md">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="text-success h-4 w-4" />
                Or chat directly on WhatsApp
              </a>
            </Button>
          </div>

          <div className="border-border bg-bg/60 rounded-[var(--radius-lg)] border p-5 sm:p-7 lg:col-span-7">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
