import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function MobileActionBar() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="border-border bg-surface/95 fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="divide-border grid grid-cols-3 divide-x">
        <a
          href={`tel:${siteConfig.contact.primaryPhoneE164}`}
          className="text-text hover:bg-surface-muted flex min-h-[48px] items-center justify-center gap-1.5 py-3 text-xs font-semibold"
        >
          <Phone aria-hidden="true" className="text-accent-ink h-4 w-4 shrink-0" />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-text hover:bg-surface-muted flex min-h-[48px] items-center justify-center gap-1.5 py-3 text-xs font-semibold"
        >
          <MessageCircle aria-hidden="true" className="text-success h-4 w-4 shrink-0" />
          WhatsApp
        </a>
        <Link
          href="/contact#lead-form"
          className="bg-accent text-accent-foreground hover:bg-accent-hover flex min-h-[48px] items-center justify-center gap-1.5 py-3 text-xs font-semibold"
        >
          <CalendarCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
          Enquire
        </Link>
      </div>
    </div>
  );
}
