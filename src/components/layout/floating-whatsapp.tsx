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
      className="border-border-strong bg-surface-elevated text-text fixed right-6 bottom-6 z-40 hidden items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold shadow-[var(--shadow-lg)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#ff7a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a00] md:inline-flex"
    >
      <span className="bg-success flex h-6 w-6 items-center justify-center rounded-full text-white">
        <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
      </span>
      <span>WhatsApp</span>
    </a>
  );
}
