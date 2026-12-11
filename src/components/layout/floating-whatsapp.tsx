import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Setu Solution on WhatsApp"
      className="border-border-strong bg-surface-elevated text-text fixed right-4 bottom-16 z-40 inline-flex items-center gap-2 rounded-full border p-2 shadow-[var(--shadow-lg)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#ff7a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a00] md:right-6 md:bottom-6 md:px-4 md:py-2.5 md:text-sm md:font-semibold"
    >
      <span className="bg-success flex h-8 w-8 items-center justify-center rounded-full text-white md:h-6 md:w-6">
        <MessageCircle aria-hidden="true" className="h-4 w-4 md:h-3.5 md:w-3.5" />
      </span>
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  );
}
