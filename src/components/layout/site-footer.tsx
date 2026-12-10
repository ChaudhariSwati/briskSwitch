import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { navigation, siteConfig } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-accent/20 dark:border-border relative overflow-hidden border-t bg-gradient-to-br from-[#fff8ee] via-[#fff4e3] to-[#ffebd2]/80 pb-20 md:pb-0 dark:from-[#0c0e14] dark:via-[#11141d] dark:to-[#1a130d]">
      {/* Subtle orange/peach wave & dot accents matching the hero visual */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 160"
        className="pointer-events-none absolute -bottom-2 -left-4 h-36 w-72 text-[#ff7a00]/20 dark:text-[#ff7a00]/12"
      >
        <path d="M0 40C75 30 120 95 215 110C280 120 320 140 360 160H0V40Z" fill="currentColor" />
        <path
          d="M0 78C68 72 118 122 195 135C245 144 278 152 315 160H0V78Z"
          fill="#ff7a00"
          fillOpacity="0.45"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 280 180"
        className="pointer-events-none absolute -top-2 -right-4 hidden h-40 w-64 text-[#ff7a00]/18 sm:block dark:text-[#ff7a00]/10"
      >
        <path d="M280 0H110C155 48 190 95 280 132V0Z" fill="currentColor" />
        <path d="M280 0H165C200 42 232 76 280 100V0Z" fill="#ff7a00" fillOpacity="0.4" />
      </svg>

      <div className="container-page relative z-10 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Nagpur Contact */}
          <div className="space-y-4 md:col-span-4">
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

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navigation.footerColumns.solutions.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-accent-strong transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
                Industries
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navigation.footerColumns.industries.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-accent-strong transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-accent-strong font-mono text-xs font-semibold tracking-wider uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navigation.footerColumns.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-accent-strong transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-accent/20 text-text-muted dark:border-border mt-12 flex flex-col gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Built in Nagpur, Maharashtra.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong transition-colors"
            >
              Instagram ({siteConfig.socials.instagram.handle})
            </a>
            <a
              href={siteConfig.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.socials.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong transition-colors"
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
        <p className="font-display translate-y-[14%] text-[clamp(3.2rem,13.2vw,10.5rem)] leading-[0.84] font-extrabold tracking-tight whitespace-nowrap text-[#ff7a00]/[0.09] dark:text-white/[0.045]">
          Setu Solution
        </p>
      </div>
    </footer>
  );
}
