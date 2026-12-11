"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { ArrowRight, CheckCircle2, ChevronDown, Menu, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { navigation, siteConfig } from "@/data/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const isHome = pathname === "/";

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        isTransparent
          ? "border-b border-transparent bg-transparent"
          : "border-border/70 bg-bg/95 border-b shadow-xs backdrop-blur-md"
      )}
    >
      <div className="container-page flex h-[74px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Setu Solution home"
          className="focus-visible:outline-accent rounded-md focus-visible:outline-2"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation: 6 top-level items max */}
        <NavigationMenu.Root className="relative hidden items-center lg:flex">
          <NavigationMenu.List className="flex items-center gap-1">
            {/* 1. Solutions mega-menu */}
            <NavigationMenu.Item className="relative">
              <NavigationMenu.Trigger className="group text-text-secondary hover:bg-surface-muted hover:text-text data-[state=open]:bg-surface-muted data-[state=open]:text-text focus-visible:outline-accent inline-flex h-9 cursor-pointer items-center gap-1 rounded-[var(--radius-md)] px-3 text-sm font-medium transition-colors focus-visible:outline-2">
                Solutions
                <ChevronDown
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="border-border bg-surface-elevated absolute top-full left-0 mt-2 w-[620px] rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-lg)]">
                <div className="grid grid-cols-12 gap-4">
                  {/* Left: Wide featured product panel */}
                  <div className="col-span-6">
                    <p className="text-text-muted mb-2 px-1 text-xs font-semibold tracking-wider uppercase">
                      Product
                    </p>
                    <NavigationMenu.Link asChild>
                      <Link
                        href={navigation.solutionsFeaturedProduct.href}
                        className={cn(
                          "border-accent/30 bg-accent-subtle/35 hover:border-accent flex h-[calc(100%-1.5rem)] flex-col justify-between rounded-[var(--radius-md)] border p-4 transition-colors",
                          pathname === navigation.solutionsFeaturedProduct.href &&
                            "border-accent bg-accent-subtle/60"
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-text text-base font-bold">
                              {navigation.solutionsFeaturedProduct.title}
                            </span>
                            {navigation.solutionsFeaturedProduct.badge && (
                              <span className="bg-accent text-accent-foreground rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                                {navigation.solutionsFeaturedProduct.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-text-secondary mt-1.5 text-xs leading-relaxed">
                            {navigation.solutionsFeaturedProduct.description}
                          </p>
                          <ul className="mt-3 space-y-1.5">
                            {navigation.solutionsFeaturedProduct.highlights.map((point) => (
                              <li
                                key={point}
                                className="text-text-secondary flex items-center gap-1.5 text-xs"
                              >
                                <CheckCircle2
                                  aria-hidden="true"
                                  className="text-accent-strong h-3.5 w-3.5 shrink-0"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <span className="text-accent-ink mt-4 inline-flex items-center gap-1 text-xs font-semibold">
                          Explore Solar EPC CRM <ArrowRight aria-hidden="true" className="h-3 w-3" />
                        </span>
                      </Link>
                    </NavigationMenu.Link>
                  </div>

                  {/* Right: Services list */}
                  <div className="col-span-6">
                    <p className="text-text-muted mb-2 px-2 text-xs font-semibold tracking-wider uppercase">
                      Services
                    </p>
                    <ul className="space-y-1.5">
                      {navigation.solutionsServicesMenu.map((item) => (
                        <li key={item.href}>
                          <NavigationMenu.Link asChild>
                            <Link
                              href={item.href}
                              className={cn(
                                "hover:border-border hover:bg-surface-muted block rounded-[var(--radius-md)] border border-transparent p-2.5 transition-colors",
                                pathname === item.href && "border-accent/40 bg-accent-subtle/40"
                              )}
                            >
                              <div className="text-text text-sm font-semibold">{item.title}</div>
                              <p className="text-text-muted mt-0.5 text-xs leading-snug">
                                {item.description}
                              </p>
                            </Link>
                          </NavigationMenu.Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            {/* 2. Industries mega-menu */}
            <NavigationMenu.Item className="relative">
              <NavigationMenu.Trigger className="group text-text-secondary hover:bg-surface-muted hover:text-text data-[state=open]:bg-surface-muted data-[state=open]:text-text focus-visible:outline-accent inline-flex h-9 cursor-pointer items-center gap-1 rounded-[var(--radius-md)] px-3 text-sm font-medium transition-colors focus-visible:outline-2">
                Industries
                <ChevronDown
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="border-border bg-surface-elevated absolute top-full left-0 mt-2 w-[620px] rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-lg)]">
                <div className="mb-2 px-2">
                  <span className="text-text-muted text-xs font-semibold tracking-wider uppercase">
                    Also Built For Local & Regional Businesses
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-1.5">
                  {navigation.industriesMegaMenu.map((item) => (
                    <li key={item.href}>
                      <NavigationMenu.Link asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            "hover:border-border hover:bg-surface-muted block rounded-[var(--radius-md)] border border-transparent p-2.5 transition-colors",
                            pathname === item.href && "border-accent/40 bg-accent-subtle/40"
                          )}
                        >
                          <div className="text-text text-sm font-semibold">{item.title}</div>
                          <p className="text-text-muted mt-0.5 text-xs leading-snug">
                            {item.description}
                          </p>
                        </Link>
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            {/* 3-6: Work, About, FAQ, Contact */}
            {navigation.topLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <NavigationMenu.Item key={link.href}>
                  <NavigationMenu.Link asChild>
                    <Link
                      href={link.href}
                      className={cn(
                        "inline-flex h-9 items-center rounded-[var(--radius-md)] px-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-surface-muted text-text"
                          : "text-text-secondary hover:bg-surface-muted hover:text-text"
                      )}
                    >
                      {link.label}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Button asChild variant="outline-accent" size="sm" className="hidden px-5 sm:inline-flex">
            <Link href="/contact#lead-form">Book a demo</Link>
          </Button>

          {/* Mobile Drawer */}
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="border-border bg-surface text-text inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border lg:hidden"
              >
                <Menu aria-hidden="true" className="h-5 w-5" />
              </button>
            </DialogTrigger>
            <DialogContent className="overflow-y-auto pb-10">
              <DialogTitle className="sr-only">Site navigation</DialogTitle>
              <div className="mb-6 pr-8">
                <BrandLogo showSubtitle />
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
                <div>
                  <p className="text-text-muted mb-2 text-xs font-semibold tracking-wider uppercase">
                    Product
                  </p>
                  <Link
                    href={navigation.solutionsFeaturedProduct.href}
                    className="border-accent/30 bg-accent-subtle/35 text-text flex items-center justify-between rounded-[var(--radius-md)] border px-3 py-2.5 text-sm font-semibold"
                  >
                    <span>{navigation.solutionsFeaturedProduct.title}</span>
                    {navigation.solutionsFeaturedProduct.badge && (
                      <span className="bg-accent text-accent-foreground rounded-full px-2 py-0.5 text-[10px] font-bold">
                        {navigation.solutionsFeaturedProduct.badge}
                      </span>
                    )}
                  </Link>
                </div>

                <div>
                  <p className="text-text-muted mb-2 text-xs font-semibold tracking-wider uppercase">
                    Services
                  </p>
                  <ul className="space-y-1">
                    {navigation.solutionsServicesMenu.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-text hover:bg-surface-muted flex items-center justify-between rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium"
                        >
                          <span>{item.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-text-muted mb-2 text-xs font-semibold tracking-wider uppercase">
                    Industries
                  </p>
                  <ul className="grid grid-cols-1 gap-1 min-[360px]:grid-cols-2">
                    {navigation.industriesMegaMenu.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-text-secondary hover:bg-surface-muted hover:text-text block rounded-[var(--radius-md)] px-3 py-2 text-sm"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-border border-t pt-4">
                  <ul className="space-y-1">
                    {navigation.topLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-text hover:bg-surface-muted block rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-border mt-2 flex flex-col gap-2 border-t pt-4">
                  <Button asChild size="md" className="w-full">
                    <Link href="/contact#lead-form">Book a demo</Link>
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button asChild variant="outline" size="sm">
                      <a href={`tel:${siteConfig.contact.primaryPhoneE164}`}>
                        <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                        Call
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
