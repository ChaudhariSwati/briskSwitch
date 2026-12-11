import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/layout/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Contact Setu Solution — Book a Demo in Nagpur",
  description:
    "Contact Setu Solution in Wadi, Nagpur (+91 98348 56749 / official@setusolution.in) to book a Solar EPC CRM demo or scope custom business software.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: siteConfig.url },
          { name: "Contact", url: `${siteConfig.url}/contact` },
        ])}
      />

      <section className="hero-mesh border-b border-[#e5e7eb] py-12 md:py-24">
        <div className="container-page">
          <div className="max-w-[760px] space-y-4">
            <Badge variant="accent">Nagpur • In-Person or Video Call</Badge>
            <h1 className="max-w-[760px] text-4xl font-extrabold tracking-tight sm:text-5xl">
              Let&apos;s map your workflow.
            </h1>
            <p className="text-text-secondary max-w-[760px] text-base sm:text-lg">
              Book a Solar EPC CRM demo or share what your team needs built. We respond within one
              business day.
            </p>
          </div>
        </div>
      </section>

      <section id="lead-form" className="mt-16 scroll-mt-24 pb-12 md:pb-24">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="bg-surface space-y-6 rounded-2xl border border-[#e5e7eb] p-6 transition-colors hover:border-[#ff7a00]">
              <h2 className="text-text text-xl font-bold">Direct Contact</h2>
              <ul className="text-text-secondary space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="text-accent-ink mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-text font-semibold">Office Address</p>
                    <p>{siteConfig.location.display}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone aria-hidden="true" className="text-accent-ink mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-text font-semibold">Phone & WhatsApp</p>
                    <p>
                      <a
                        href={`tel:${siteConfig.contact.primaryPhoneE164}`}
                        className="hover:text-text"
                      >
                        {siteConfig.contact.primaryPhone}
                      </a>{" "}
                      (Primary / WhatsApp)
                    </p>
                    <p>
                      <a
                        href={`tel:${siteConfig.contact.secondaryPhoneE164}`}
                        className="hover:text-text"
                      >
                        {siteConfig.contact.secondaryPhone}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail aria-hidden="true" className="text-accent-ink mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-text font-semibold">Email</p>
                    <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-text">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              </ul>

              <Button asChild variant="outline" className="w-full">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="text-success h-4 w-4" />
                  Start WhatsApp chat
                </a>
              </Button>
            </div>

            {/* Map Embed */}
            <div className="bg-surface overflow-hidden rounded-2xl border border-[#e5e7eb]">
              <iframe
                title="Setu Solution location — Wadi, Nagpur, Maharashtra"
                src="https://maps.google.com/maps?q=Wadi,Nagpur,Maharashtra%20440023&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-surface mx-auto w-full max-w-[680px] rounded-2xl border border-[#e5e7eb] p-5 shadow-[var(--shadow-md)] sm:p-10 lg:col-span-7">
            <h2 className="text-text mb-2 text-2xl font-bold">Request a demo or quote</h2>
            <p className="text-text-secondary mb-6 text-sm">
              Tell us a little about your business and preferred budget range.
            </p>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
