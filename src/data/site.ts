import { env } from "@/env";

export type Locale = "en";

export interface NavDropdownItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
}

export const siteConfig = {
  locale: "en" as Locale,
  name: "Setu Solution",
  tagline: "Custom Software Development",
  legalName: "Setu Solution",
  url: env.NEXT_PUBLIC_SITE_URL,
  description:
    "Nagpur-based custom software company building Solar EPC CRM, industry ERPs, business websites, and AI workflow automation for growing Indian businesses.",
  location: {
    streetAddress: "Wadi",
    city: "Nagpur",
    state: "Maharashtra",
    postalCode: "440023",
    country: "IN",
    countryName: "India",
    display: "Wadi, Nagpur, Maharashtra 440023, India",
    geo: {
      latitude: 21.1458,
      longitude: 79.0882,
    },
  },
  founders: [
    {
      slug: "rishabh-tripathi",
      name: "Rishabh Tripathi",
      initials: "RT",
      role: "Co-Founder",
      focus: "Architecture, product engineering & client systems",
      // TODO(asset): Add /public/team/rishabh-tripathi.jpg and LinkedIn URL if public
      linkedin: "",
    },
    {
      slug: "aditya-mishra",
      name: "Aditya Mishra",
      initials: "AM",
      role: "Co-Founder",
      focus: "Operations, solar EPC workflows & on-site onboarding",
      // TODO(asset): Add /public/team/aditya-mishra.jpg and LinkedIn URL if public
      linkedin: "",
    },
  ],
  contact: {
    email: "official@setusolution.in",
    primaryPhone: "+91 98348 56749",
    primaryPhoneE164: "+919834856749",
    secondaryPhone: "+91 75179 13795",
    secondaryPhoneE164: "+917517913795",
    whatsappNumber: "919834856749",
    defaultWhatsappMessage:
      "Hello Setu Solution team, I would like to book a demo for custom software / Solar EPC CRM.",
  },
  socials: {
    instagram: {
      handle: "@setusolution",
      url: "https://instagram.com/setusolution",
    },
    linkedin: {
      handle: "company/setu-solution",
      url: "https://www.linkedin.com/company/setu-solution",
    },
    x: {
      handle: "@setusolution",
      url: "https://x.com/setusolution",
    },
  },
  brand: {
    accentHex: "#ff7a00",
    logoMarkPath: "/brand/logo-mark.svg",
  },
} as const;

export const navigation = {
  solutionsMegaMenu: [
    {
      title: "Solar EPC CRM",
      description:
        "Flagship end-to-end CRM from lead & site survey to DCR/WCR, PM Surya Ghar tracking & AMC.",
      href: "/solutions/solar-crm",
      badge: "Flagship",
    },
    {
      title: "Custom Software & ERP",
      description:
        "Tailored internal tools, billing, inventory, and role-based portals built around your process.",
      href: "/services/custom-software",
    },
    {
      title: "Business Websites",
      description:
        "Fast, SEO-structured websites built to convert local enquiries via WhatsApp and forms.",
      href: "/services/websites",
    },
    {
      title: "AI Chatbots & Automation",
      description:
        "WhatsApp qualification bots, invoice alerts, and automated follow-ups connected to your CRM.",
      href: "/services/ai-automation",
    },
  ] satisfies NavDropdownItem[],
  industriesMegaMenu: [
    {
      title: "School ERP",
      description: "Admissions, fee collection, attendance, report cards & parent WhatsApp alerts.",
      href: "/industries/school-erp",
    },
    {
      title: "Hospital Management",
      description: "OPD/IPD registration, bed occupancy, billing, lab reports & pharmacy sync.",
      href: "/industries/hospital",
    },
    {
      title: "Clinic Software",
      description:
        "Fast token queues, digital prescriptions, patient history & follow-up reminders.",
      href: "/industries/clinic",
    },
    {
      title: "Gym & Fitness",
      description:
        "Membership renewals, biometric check-ins, trainer slots & automated fee nudges.",
      href: "/industries/gym",
    },
    {
      title: "Pharmacy Billing",
      description: "Batch/expiry tracking, GST billing, reorder alerts & supplier ledger.",
      href: "/industries/pharmacy",
    },
    {
      title: "Salon & Spa",
      description: "Appointment booking, staff commission tracking, packages & repeat reminders.",
      href: "/industries/salon",
    },
    {
      title: "Restaurant POS",
      description: "Table KOT, GST billing, inventory recipes & day-end cash reconciliation.",
      href: "/industries/restaurant-pos",
    },
    {
      title: "Real Estate CRM",
      description:
        "Site visit scheduling, plot/flat inventory, payment milestones & channel partners.",
      href: "/industries/real-estate",
    },
  ] satisfies NavDropdownItem[],
  topLinks: [
    { label: "Work", href: "/work" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerColumns: {
    solutions: [
      { label: "Solar EPC CRM", href: "/solutions/solar-crm" },
      { label: "Custom Software", href: "/services/custom-software" },
      { label: "Websites", href: "/services/websites" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    industries: [
      { label: "School ERP", href: "/industries/school-erp" },
      { label: "Hospital & Clinic", href: "/industries/hospital" },
      { label: "Gym & Fitness", href: "/industries/gym" },
      { label: "Pharmacy", href: "/industries/pharmacy" },
      { label: "Salon & Spa", href: "/industries/salon" },
      { label: "Restaurant POS", href: "/industries/restaurant-pos" },
      { label: "Real Estate CRM", href: "/industries/real-estate" },
    ],
    company: [
      { label: "Case Studies", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "About Setu Solution", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Admin Login", href: "/admin/login" },
    ],
  },
} as const;
