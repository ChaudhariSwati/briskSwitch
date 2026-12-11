import type { BUSINESS_TYPE_OPTIONS } from "@/lib/validators";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceWorkflowStep {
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
  timeline: string;
  timelineNote: string;
  startingPrice: string;
  priceNote: string;
  caseStudySlug: string;
  idealFor: string[];
  deliverables: ServiceDeliverable[];
  workflow: ServiceWorkflowStep[];
  faqs: { question: string; answer: string }[];
  defaultBusinessType: (typeof BUSINESS_TYPE_OPTIONS)[number];
}

export const services: ServiceConfig[] = [
  {
    slug: "custom-software",
    name: "Custom Software",
    h1: "Custom Business Software Built Around Your Team",
    seoTitle: "Custom Software Development in Nagpur — Tailored Business Systems",
    seoDescription:
      "Bespoke web applications, billing ledgers, inventory portals, and internal software built in Nagpur by Setu Solution. No per-seat SaaS lock-in.",
    keywords: [
      "custom software company Nagpur",
      "custom business software Nagpur",
      "business software developers Maharashtra",
    ],
    heroLead:
      "When spreadsheets slow your staff down and off-the-shelf software forces daily workarounds, we build fast, simple tools matched to how your business actually runs.",
    timeline: "3–6 weeks",
    timelineNote: "First working module goes live for your team in around 2 weeks.",
    startingPrice: "Starts at ₹45,000",
    priceNote: "One-time build scope based on modules and staff roles—zero per-seat fees.",
    caseStudySlug: "switchgear-inventory-dispatch",
    idealFor: [
      "Manufacturers and distributors tracking raw material, BOMs, and dispatch",
      "Multi-branch service businesses needing unified billing and owner dashboards",
      "Growing teams paying too much for per-seat software subscriptions they barely use",
    ],
    deliverables: [
      {
        title: "Role-Based Dashboards",
        description:
          "Clean screens for reception, field staff, accounts, and directors—showing each person only what they need.",
      },
      {
        title: "GST Billing & Custom PDFs",
        description:
          "Automated quotations, proforma invoices, challans, and branded certificates matching your exact letterhead.",
      },
      {
        title: "Inventory & Approval Flows",
        description:
          "Track stock movement, low-stock alerts, purchase approvals, and vendor ledgers with full history.",
      },
      {
        title: "Data Migration & Export",
        description:
          "Import existing Excel records cleanly and keep full ownership with one-click Excel/CSV exports anytime.",
      },
    ],
    workflow: [
      {
        title: "Workflow Audit",
        description: "We sit with your team in Nagpur or on a call to map your registers, Excel files, and bottlenecks.",
      },
      {
        title: "Screen Walkthrough",
        description: "Review clickable screens and approve every field before full engineering starts.",
      },
      {
        title: "Weekly Builds",
        description: "Test live updates every week so nothing feels unfamiliar at launch.",
      },
      {
        title: "Data Import & Training",
        description: "We import your existing sheets and train your staff in person.",
      },
      {
        title: "Same-Day Support",
        description: "Direct phone and WhatsApp access to our engineers whenever business rules change.",
      },
    ],
    faqs: [
      {
        question: "Do we own our data and have full export rights?",
        answer:
          "Yes. Your business data lives in your own dedicated database with regular backups and one-click Excel/CSV export access anytime.",
      },
      {
        question: "Can we start with one department and add more later?",
        answer:
          "Yes. Most clients launch one core bottleneck first—such as quotations or billing—and expand into inventory, attendance, or service tracking in phase two.",
      },
    ],
    defaultBusinessType: "Other Custom Software",
  },
  {
    slug: "websites",
    name: "Websites",
    h1: "Fast Business Websites Built to Win Local Enquiries",
    seoTitle: "Website Development Company in Nagpur — Fast, Google-Ready Sites",
    seoDescription:
      "Modern, fast-loading business websites engineered in Nagpur for speed, local Google search visibility, and direct WhatsApp and form enquiries.",
    keywords: [
      "website development Nagpur",
      "business website designer Nagpur",
      "fast business website India",
    ],
    heroLead:
      "Fast-loading, mobile-first websites built to rank on Google for local searches and turn visitors into WhatsApp conversations, calls, and qualified enquiries.",
    timeline: "1–2 weeks",
    timelineNote: "Includes page writing support, mobile speed checks, and launch.",
    startingPrice: "Starts at ₹18,000",
    priceNote: "Transparent one-time setup with no bloated plugins or surprise retainers.",
    caseStudySlug: "solar-epc-lead-website",
    idealFor: [
      "Solar EPCs, clinics, schools, and builders outgrowing slow template websites",
      "B2B manufacturers needing clear product catalogs and dealer enquiry flows",
      "Local brands targeting Nagpur and Vidarbha Google search visibility",
    ],
    deliverables: [
      {
        title: "Fast Mobile Loading",
        description:
          "Pages open quickly on any phone or slow mobile data, so buyers never leave before reading your offer.",
      },
      {
        title: "Local Google Search Setup",
        description:
          "Proper page titles, Nagpur & city service pages, Google-friendly business details, and clean site structure.",
      },
      {
        title: "Lead Capture & WhatsApp Routing",
        description:
          "Spam-protected enquiry forms with instant email alerts and one-tap WhatsApp messages pre-filled for sales.",
      },
      {
        title: "Easy Content Updates",
        description:
          "Update case studies, photos, and service offerings cleanly without needing a developer for small edits.",
      },
    ],
    workflow: [
      {
        title: "Offer & Page Plan",
        description: "We clarify what your buyers need to see in the first 10 seconds to trust you.",
      },
      {
        title: "Copy & Visual Design",
        description: "Clean layout, real client logos, and clear buttons built around enquiries.",
      },
      {
        title: "Mobile & Google Setup",
        description: "Every page is tuned for phone screens and local Google search terms.",
      },
      {
        title: "Speed & Form Testing",
        description: "We verify fast loading and test every WhatsApp and email enquiry path.",
      },
      {
        title: "Domain & Launch",
        description: "We connect your domain, security lock (HTTPS), and visitor tracking for you.",
      },
    ],
    faqs: [
      {
        question: "Why not use a generic drag-and-drop template?",
        answer:
          "Heavy templates often load slowly on phones, rely on dozens of fragile plugins, and look identical to competitors. Custom-built sites stay fast, secure, and tailored to your buyers.",
      },
      {
        question: "Do you handle domain, security lock, and hosting setup?",
        answer:
          "Yes. We connect your domain name, HTTPS security lock, and analytics so you do not have to manage any technical settings.",
      },
    ],
    defaultBusinessType: "Website / AI Automation",
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    h1: "AI Chatbots & Workflow Automation That Save Staff Hours",
    seoTitle: "AI Chatbots & Workflow Automation in Nagpur — WhatsApp & CRM",
    seoDescription:
      "Practical AI chatbots and WhatsApp workflow automation for Indian SMBs. Qualify leads, send payment and AMC reminders, and sync directly with your CRM.",
    keywords: [
      "AI chatbot development Nagpur",
      "WhatsApp workflow automation India",
      "business automation Nagpur",
    ],
    heroLead:
      "Practical automation that takes repetitive follow-up work off your staff—connecting WhatsApp enquiries, quotation PDFs, payment reminders, and smart assistants straight to your CRM.",
    timeline: "1–3 weeks",
    timelineNote: "Tested thoroughly on real customer questions before going live.",
    startingPrice: "Starts at ₹15,000",
    priceNote: "Scoped by the workflows and WhatsApp or CRM connections you need.",
    caseStudySlug: "whatsapp-lead-amc-automation",
    idealFor: [
      "Solar EPCs qualifying rooftop enquiries (monthly bill, city, roof type) automatically",
      "Clinics, gyms, and schools sending scheduled appointment, fee, or renewal nudges",
      "Sales teams routing Meta/Google ad leads straight into CRM pipelines without Excel exports",
    ],
    deliverables: [
      {
        title: "WhatsApp Lead Qualification",
        description:
          "Collect customer name, location, and requirement details automatically before handing warm leads to your sales desk.",
      },
      {
        title: "Approved Q&A Assistants",
        description:
          "Answer common pricing, product spec, or subsidy questions accurately from your approved company info—with human handoff anytime.",
      },
      {
        title: "Leads flow into your CRM automatically",
        description:
          "Website forms, ad leads, Google Sheets, and billing updates sync directly so nobody wastes time copy-pasting.",
      },
      {
        title: "Scheduled Reminder Workflows",
        description:
          "Automate AMC cleaning alerts, fee due reminders, or follow-up check-ins on predictable schedules.",
      },
    ],
    workflow: [
      {
        title: "Repetitive Work Audit",
        description: "Spot which daily WhatsApp replies, data entry, and reminders cost the most hours.",
      },
      {
        title: "Reply Rules & Safety Checks",
        description: "Define exact answers, lead questions, and clear rules so pricing stays accurate.",
      },
      {
        title: "Connect WhatsApp & CRM",
        description: "Link incoming enquiries, sheets, and reminders into one automatic flow.",
      },
      {
        title: "Real-World Testing",
        description: "Test tricky questions and verify smooth handover to your human staff.",
      },
      {
        title: "Go Live & Monitor",
        description: "Launch with activity logs so you can see every qualified lead and reminder sent.",
      },
    ],
    faqs: [
      {
        question: "Will an AI assistant give wrong prices or make fake promises?",
        answer:
          "No. We lock pricing and specs to your approved company rules, use step-by-step questions for estimates, and pass uncertain messages straight to your team.",
      },
      {
        question: "Can automation connect to our existing software or spreadsheets?",
        answer:
          "Yes. We connect with your existing CRM, billing tool, or Google Sheets so your current tools keep working together automatically.",
      },
    ],
    defaultBusinessType: "Website / AI Automation",
  },
];

export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  return services.find((s) => s.slug === slug);
}
