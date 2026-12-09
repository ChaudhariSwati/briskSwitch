import type { BUSINESS_TYPE_OPTIONS } from "@/lib/validators";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceConfig {
  slug: "custom-software" | "websites" | "ai-automation";
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroLead: string;
  idealFor: string[];
  deliverables: ServiceDeliverable[];
  workflow: string[];
  faqs: { question: string; answer: string }[];
  defaultBusinessType: (typeof BUSINESS_TYPE_OPTIONS)[number];
}

export const services: ServiceConfig[] = [
  {
    slug: "custom-software",
    name: "Custom Software & ERP",
    h1: "Custom Business Software & ERP Development in Nagpur",
    seoTitle: "Custom Software Development in Nagpur — Tailored ERP & Portals",
    seoDescription:
      "Bespoke web applications, billing ledgers, inventory portals, and internal ERPs built in Nagpur by Setu Solution. No per-seat SaaS lock-in.",
    keywords: [
      "custom software company Nagpur",
      "custom ERP development Nagpur",
      "business software developers Maharashtra",
    ],
    heroLead:
      "When spreadsheets slow your team down and generic SaaS forces workarounds, we build fast, role-based software matched to how your business actually runs.",
    idealFor: [
      "Manufacturers and distributors tracking raw material, BOMs, and dispatch",
      "Multi-branch service businesses needing unified billing and owner dashboards",
      "Growing teams paying too much for per-seat SaaS subscriptions they barely use",
    ],
    deliverables: [
      {
        title: "Role-Based Dashboards",
        description:
          "Clean interfaces for reception, field technicians, accounts, and directors—showing each person only what they need.",
      },
      {
        title: "GST Billing & Custom PDFs",
        description:
          "Automated quotations, proforma invoices, challans, and branded certificates matching your exact letterhead.",
      },
      {
        title: "Inventory & Approval Flows",
        description:
          "Track stock movement, reorder levels, purchase approvals, and vendor ledgers with full audit history.",
      },
      {
        title: "Data Migration & Export",
        description:
          "Import existing Excel/CSV records cleanly and keep full ownership with one-click exports anytime.",
      },
    ],
    workflow: [
      "On-Site / Video Workflow Audit",
      "Database & Screen Prototype",
      "Weekly Build Milestones",
      "Data Import & Staff Training",
      "Post-Launch Support",
    ],
    faqs: [
      {
        question: "Do we own the database and have full export rights?",
        answer:
          "Yes. Your business data resides in a dedicated database with structured backups and full CSV/SQL export access.",
      },
      {
        question: "Can we start with one department and add modules later?",
        answer:
          "Yes. Most clients launch one core bottleneck first—such as quotations or billing—and expand into inventory, HR, or service tracking in phase two.",
      },
    ],
    defaultBusinessType: "Other Custom Software",
  },
  {
    slug: "websites",
    name: "High-Converting Business Websites",
    h1: "Business Website Design & Development in Nagpur",
    seoTitle: "Website Development Company in Nagpur — Fast, SEO-Ready Sites",
    seoDescription:
      "Modern Next.js business websites engineered in Nagpur for speed, local Google SEO, and direct WhatsApp and form enquiries.",
    keywords: [
      "website development Nagpur",
      "business website designer Nagpur",
      "Next.js web development India",
    ],
    heroLead:
      "Fast-loading, mobile-first websites engineered to rank for local searches and turn visitors into WhatsApp conversations, calls, and qualified enquiries.",
    idealFor: [
      "Solar EPCs, clinics, schools, and builders outgrowing slow WordPress templates",
      "B2B manufacturers needing clear product catalogs and dealer enquiry flows",
      "Local brands targeting Nagpur and Vidarbha search visibility",
    ],
    deliverables: [
      {
        title: "Mobile-First Speed & Core Web Vitals",
        description:
          "Built with modern static generation, optimized images, and clean markup so pages open quickly even on mobile data.",
      },
      {
        title: "Local SEO & Structured Data",
        description:
          "Per-page metadata, LocalBusiness JSON-LD, semantic headings, sitemaps, and clean regional service pages.",
      },
      {
        title: "Lead Capture & WhatsApp Routing",
        description:
          "Validated enquiry forms with spam protection, instant email delivery, and prefilled WhatsApp follow-ups.",
      },
      {
        title: "Easy Content Updates",
        description:
          "Structured CMS/MDX setup so adding case studies, blogs, or new service offerings stays straightforward.",
      },
    ],
    workflow: [
      "Positioning & Page Architecture",
      "Copy & Visual System",
      "Responsive Build & SEO Schema",
      "Speed & Accessibility Audit",
      "Domain & Analytics Launch",
    ],
    faqs: [
      {
        question: "Why not use a generic drag-and-drop template?",
        answer:
          "Bloated templates often load slowly on phones, rely on dozens of fragile plugins, and look identical to competitors. Custom-built sites stay fast, secure, and tailored to your buyers.",
      },
      {
        question: "Do you handle domain, SSL, and hosting setup?",
        answer:
          "Yes. We configure DNS, HTTPS certificates, analytics, and automated deployments so you do not have to manage server settings.",
      },
    ],
    defaultBusinessType: "Website / AI Automation",
  },
  {
    slug: "ai-automation",
    name: "AI Chatbots & Workflow Automation",
    h1: "AI Chatbots & Business Workflow Automation in Nagpur",
    seoTitle: "AI Chatbots & Workflow Automation in Nagpur — WhatsApp & CRM",
    seoDescription:
      "Practical AI chatbots and WhatsApp workflow automation for Indian SMBs. Qualify leads, send payment/AMC reminders, and sync directly with your CRM.",
    keywords: [
      "AI chatbot development Nagpur",
      "WhatsApp workflow automation India",
      "business automation Nagpur",
    ],
    heroLead:
      "Practical automation that saves your staff repetitive follow-up work—connecting WhatsApp enquiries, quotation PDFs, payment reminders, and AI assistants directly to your CRM.",
    idealFor: [
      "Solar EPCs qualifying rooftop enquiries (monthly bill, city, roof type) automatically",
      "Clinics, gyms, and schools sending scheduled appointment, fee, or renewal nudges",
      "Sales teams syncing Meta/Google ad leads straight into CRM pipelines without CSV exports",
    ],
    deliverables: [
      {
        title: "WhatsApp Lead Qualification",
        description:
          "Collect customer name, location, and requirement details automatically before handing warm leads to your sales desk.",
      },
      {
        title: "Knowledge-Base Q&A Assistants",
        description:
          "Answer common pricing, product spec, or subsidy questions accurately from your verified documents—with human handoff anytime.",
      },
      {
        title: "CRM & Webhook Pipelines",
        description:
          "Connect website forms, ad leads, Google Sheets, and billing triggers so nothing needs manual copy-pasting.",
      },
      {
        title: "Scheduled Reminder Workflows",
        description:
          "Automate AMC cleaning alerts, fee due reminders, or follow-up check-ins on predictable schedules.",
      },
    ],
    workflow: [
      "Repetitive Task Audit",
      "Prompt & Guardrail Design",
      "CRM / WhatsApp API Wiring",
      "Edge-Case & Handoff Testing",
      "Live Monitoring",
    ],
    faqs: [
      {
        question: "Will an AI chatbot hallucinate wrong prices or fake promises?",
        answer:
          "We enforce strict document grounding and deterministic form steps for pricing and specs, and automatically route uncertain queries to your human team.",
      },
      {
        question: "Can automation connect to our existing software or spreadsheets?",
        answer:
          "Yes. We build connectors via webhooks, REST APIs, or scheduled syncs so your current tools keep working together.",
      },
    ],
    defaultBusinessType: "Website / AI Automation",
  },
];

export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  return services.find((s) => s.slug === slug);
}
