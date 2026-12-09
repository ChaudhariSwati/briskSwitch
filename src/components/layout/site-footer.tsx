import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { navigation, siteConfig } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-surface border-t pb-20 md:pb-0">
      <div className="container-page py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Nagpur Contact */}
          <div className="space-y-4 md:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo showSubtitle />
            </Link>
            <p className="text-text-muted max-w-sm text-sm leading-relaxed">
              100% custom-built business software, Solar EPC CRM, websites, and AI workflow
              automation—engineered in Nagpur with direct, founder-led local support.
            </p>
            <ul className="text-text-secondary space-y-2 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="text-accent-ink mt-0.5 h-4 w-4 shrink-0" />
                <span>{siteConfig.location.display}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden="true" className="text-accent-ink h-4 w-4 shrink-0" />
                <span>
                  <a
                    href={`tel:${siteConfig.contact.primaryPhoneE164}`}
                    className="hover:text-text underline-offset-4 hover:underline"
                  >
                    {siteConfig.contact.primaryPhone}
                  </a>{" "}
                  /{" "}
                  <a
                    href={`tel:${siteConfig.contact.secondaryPhoneE164}`}
                    className="hover:text-text underline-offset-4 hover:underline"
                  >
                    {siteConfig.contact.secondaryPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="text-accent-ink h-4 w-4 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-text underline-offset-4 hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="text-text-muted text-xs font-semibold tracking-wider uppercase">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navigation.footerColumns.solutions.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-text-muted text-xs font-semibold tracking-wider uppercase">
                Industries
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navigation.footerColumns.industries.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-text-muted text-xs font-semibold tracking-wider uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navigation.footerColumns.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-border text-text-muted mt-12 flex flex-col gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Built in Nagpur, Maharashtra.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text"
            >
              Instagram ({siteConfig.socials.instagram.handle})
            </a>
            <a
              href={siteConfig.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.socials.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text"
            >
              X ({siteConfig.socials.x.handle})
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
