import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { navigation, siteConfig } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-accent/20 relative overflow-hidden border-t bg-gradient-to-br from-[#fff8ee] via-[#fff4e3] to-[#ffebd2]/80 pb-24 md:pb-20">
      <div className="container-page relative z-10 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Nagpur Contact */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo showSubtitle />
            </Link>
            <p className="text-text-secondary max-w-sm text-sm leading-relaxed">
              100% custom-built business software, Solar EPC CRM, websites, and AI workflow
              automation—engineered in Nagpur with direct, founder-led local support.
            </p>
            <ul className="text-text-secondary space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                <span>{siteConfig.location.display}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden="true" className="text-accent h-4 w-4 shrink-0" />
                <span>
                  <a
                    href={`tel:${siteConfig.contact.primaryPhoneE164}`}
                    className="hover:text-accent-strong font-medium underline-offset-4 hover:underline"
                  >
                    {siteConfig.contact.primaryPhone}
                  </a>{" "}
                  /{" "}
                  <a
                    href={`tel:${siteConfig.contact.secondaryPhoneE164}`}
                    className="hover:text-accent-strong font-medium underline-offset-4 hover:underline"
                  >
                    {siteConfig.contact.secondaryPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="text-accent h-4 w-4 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-accent-strong font-medium underline-offset-4 hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h3 className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.footerColumns.solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-accent-strong underline-offset-4 transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div>
            <h3 className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
              Industries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.footerColumns.industries.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-accent-strong underline-offset-4 transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.footerColumns.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-accent-strong underline-offset-4 transition-colors hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-accent/20 text-text-muted mt-12 flex flex-col gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Built in Nagpur, Maharashtra.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong underline-offset-4 transition-colors hover:underline"
            >
              Instagram ({siteConfig.socials.instagram.handle})
            </a>
            <a
              href={siteConfig.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong underline-offset-4 transition-colors hover:underline"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.socials.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong underline-offset-4 transition-colors hover:underline"
            >
              X ({siteConfig.socials.x.handle})
            </a>
          </div>
        </div>
      </div>

      {/* Oversized subtle brand watermark anchored to bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-2 flex w-full justify-center overflow-hidden select-none"
      >
        <p className="font-display translate-y-[14%] text-[clamp(2.5rem,14.5vw,32rem)] leading-[0.84] font-extrabold tracking-normal whitespace-nowrap text-[#ff7a00]/[0.09] sm:text-[clamp(4.25rem,15.25vw,32rem)]">
          Setu Solution
        </p>
      </div>
    </footer>
  );
}
