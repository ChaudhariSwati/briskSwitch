export interface IndustryFeature {
  title: string;
  description: string;
}

export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface IndustryConfig {
  slug:
    | "school-erp"
    | "hospital"
    | "clinic"
    | "gym"
    | "pharmacy"
    | "salon"
    | "restaurant-pos"
    | "real-estate";
  name: string;
  shortName: string;
  bentoSpan: "wide" | "standard";
  bentoSummary: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroLead: string;
  painPoints: string[];
  features: IndustryFeature[];
  workflow: string[];
  faqs: IndustryFaq[];
}

export const industries: IndustryConfig[] = [
  {
    slug: "school-erp",
    name: "School ERP Software",
    shortName: "School ERP",
    bentoSpan: "wide",
    bentoSummary:
      "Admissions, fee installments, attendance, report cards, transport routes, and instant parent WhatsApp notices.",
    h1: "Custom School ERP Software in Nagpur",
    seoTitle: "School ERP Software in Nagpur — Fees, Attendance & Parent App",
    seoDescription:
      "Custom school ERP software built in Nagpur for CBSE, state board, and coaching institutes. Manage admissions, fee receipts, attendance, exams, and WhatsApp alerts.",
    keywords: [
      "school ERP Nagpur",
      "school management software Nagpur",
      "fee management software for schools Maharashtra",
    ],
    heroLead:
      "Replace fee registers and scattered class WhatsApp groups with a single school ERP tailored to your fee structure, report card format, and academic calendar.",
    painPoints: [
      "Manual fee reconciliation across cash, UPI, cheques, and transport slabs",
      "Chasing late fee reminders and generating duplicate receipts at the counter",
      "Preparing term-wise mark sheets in spreadsheets every exam cycle",
    ],
    features: [
      {
        title: "Admissions & Student Profiles",
        description:
          "Track enquiries, document uploads, TC generation, and class-section allotment in one student record.",
      },
      {
        title: "Flexible Fee & Receipt Ledger",
        description:
          "Configure monthly, quarterly, or annual installments, sibling concessions, bus fees, and instant GST/non-GST PDF receipts.",
      },
      {
        title: "Attendance & WhatsApp Alerts",
        description:
          "Teachers mark attendance in under two minutes; absent alerts and fee reminders go out cleanly.",
      },
      {
        title: "Exams & Custom Report Cards",
        description:
          "Publish CBSE or State Board marksheets matching your school's exact grading rules and letterhead.",
      },
    ],
    workflow: [
      "Enquiry & Admission Form",
      "Fee Slab Assignment & Receipts",
      "Daily Attendance & Parent Alerts",
      "Exam Marks & Printable Marksheets",
      "Year-End Promotion & TC",
    ],
    faqs: [
      {
        question: "Can the school ERP match our existing printed report card format?",
        answer:
          "Yes. Because we custom-build the output templates, your mark sheets, fee receipts, and transfer certificates match your school's exact layout and seal.",
      },
      {
        question: "Do you provide on-site staff training in Nagpur?",
        answer:
          "Yes. Our team visits your campus in and around Nagpur to train office clerks and teachers in person during rollout.",
      },
    ],
  },
  {
    slug: "hospital",
    name: "Hospital Management System",
    shortName: "Hospital",
    bentoSpan: "standard",
    bentoSummary:
      "OPD/IPD registration, bed occupancy, discharge summaries, lab sync, and billing.",
    h1: "Hospital Management Software in Nagpur",
    seoTitle: "Hospital Management Software in Nagpur — OPD, IPD & Billing",
    seoDescription:
      "Custom hospital management system (HMS) for nursing homes and multi-specialty hospitals in Nagpur. Manage OPD, IPD beds, pharmacy, lab reports, and billing.",
    keywords: [
      "hospital management software Nagpur",
      "HMS software Maharashtra",
      "nursing home billing software",
    ],
    heroLead:
      "Built for nursing homes and hospitals that need fast front-desk registration, clear IPD ward tracking, and clean billing without bloated enterprise complexity.",
    painPoints: [
      "Billing delays between ward nurses, pharmacy counter, and discharge desk",
      "No real-time view of occupied beds, ICU availability, or doctor rounds",
      "Manual discharge summaries re-typed from handwritten case sheets",
    ],
    features: [
      {
        title: "OPD & IPD Bed Management",
        description:
          "Track patient admissions, ward transfers, consultant visits, and bed charges in real time.",
      },
      {
        title: "Consolidated IPD Billing",
        description:
          "Combine room rent, nursing, procedures, diagnostics, and advance payments into clear itemized bills.",
      },
      {
        title: "Discharge Summary Templates",
        description:
          "Generate structured discharge summaries with vitals, diagnosis, and follow-up dates.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Separate views for reception, doctors, nursing stations, billing, and hospital owners.",
      },
    ],
    workflow: [
      "OPD / Emergency Registration",
      "Bed Allocation & Ward Notes",
      "Lab & Procedure Charges",
      "Advance & Final Settlement",
      "Discharge Summary & Follow-Up",
    ],
    faqs: [
      {
        question: "Can it run smoothly for a 15 to 100 bed hospital?",
        answer:
          "Yes. We size the interface specifically for small and mid-sized hospitals and nursing homes so front-desk staff are not slowed down by unused modules.",
      },
      {
        question: "Can we connect our existing pathology or pharmacy counter?",
        answer:
          "Yes, we can include integrated lab and pharmacy billing modules or sync data from your current setup.",
      },
    ],
  },
  {
    slug: "clinic",
    name: "Clinic Management Software",
    shortName: "Clinic",
    bentoSpan: "standard",
    bentoSummary:
      "Token queues, digital prescriptions, visit history, and automated follow-up nudges.",
    h1: "Clinic Management Software in Nagpur",
    seoTitle: "Clinic Software in Nagpur — Queue, Rx & Patient History",
    seoDescription:
      "Fast clinic software for doctors and polyclinics in Nagpur. Manage patient queues, digital prescriptions, visit history, and follow-up reminders.",
    keywords: [
      "clinic management software Nagpur",
      "doctor prescription software India",
      "OPD queue software",
    ],
    heroLead:
      "Keep waiting rooms calm and consultation notes searchable—built for busy single-doctor clinics and multi-consultant polyclinics.",
    painPoints: [
      "Paper slips getting lost when returning patients forget old prescriptions",
      "Crowded reception counters asking repeatedly for queue turn updates",
      "Missed follow-up visits for chronic care, dental, or ortho patients",
    ],
    features: [
      {
        title: "Live Token & Reception Queue",
        description:
          "Reception adds walk-ins or booked slots while doctors see the live next-patient list.",
      },
      {
        title: "30-Second Digital Prescriptions",
        description:
          "Saved medicine favorites, dosage presets, and clean branded PDF/print prescriptions.",
      },
      {
        title: "Complete Visit Timeline",
        description: "Pull up past vitals, complaints, lab attachments, and invoices in one click.",
      },
      {
        title: "Follow-Up Reminders",
        description: "Send automated WhatsApp reminders ahead of scheduled review appointments.",
      },
    ],
    workflow: [
      "Walk-In / Phone Booking",
      "Live Token Display",
      "Consultation & Digital Rx",
      "Consultation Fee Receipt",
      "Scheduled Follow-Up Reminder",
    ],
    faqs: [
      {
        question: "How fast can a doctor write a prescription in the system?",
        answer:
          "Common diagnoses and medicine combinations are saved as one-click templates, keeping consultation entry faster than handwriting.",
      },
      {
        question: "Does it support multiple doctors in one clinic?",
        answer:
          "Yes, each consultant gets their own schedule, queue, prescription header, and revenue summary.",
      },
    ],
  },
  {
    slug: "gym",
    name: "Gym & Fitness Software",
    shortName: "Gym & Fitness",
    bentoSpan: "standard",
    bentoSummary:
      "Membership plans, renewals, attendance check-in, PT batches, and overdue fee alerts.",
    h1: "Gym & Fitness Management Software in Nagpur",
    seoTitle: "Gym Management Software in Nagpur — Memberships & Renewals",
    seoDescription:
      "Custom gym and fitness studio software in Nagpur. Automate membership expiry reminders, personal training logs, attendance check-ins, and fee collection.",
    keywords: [
      "gym management software Nagpur",
      "fitness studio CRM India",
      "gym membership renewal software",
    ],
    heroLead:
      "Stop losing renewals to forgotten Excel expiry dates. Track active members, personal training packages, and daily collections in one place.",
    painPoints: [
      "Expired members continuing workouts unnoticed because registers aren't checked daily",
      "Manual follow-ups for quarterly and annual membership renewals",
      "Tracking trainer commissions and personal training session balances",
    ],
    features: [
      {
        title: "Plan & Freeze Management",
        description:
          "Handle monthly, quarterly, annual, couple, and freeze-enabled plans with accurate expiry dates.",
      },
      {
        title: "Automated Renewal Alerts",
        description:
          "Flag memberships expiring in 7 days, 3 days, and today with one-click WhatsApp renewal links.",
      },
      {
        title: "Check-In & Biometric Integration",
        description:
          "Log daily attendance via QR, member ID, or compatible biometric turnstile devices.",
      },
      {
        title: "PT & Supplement Ledger",
        description: "Track personal training sessions completed, trainer payouts, and side sales.",
      },
    ],
    workflow: [
      "Trial / Walk-In Enquiry",
      "Membership & Plan Onboarding",
      "Daily Check-In Tracking",
      "Pre-Expiry WhatsApp Nudge",
      "One-Click Renewal Receipt",
    ],
    faqs: [
      {
        question: "Can we manage multiple gym branches from one owner login?",
        answer:
          "Yes. Owners can view branch-wise collections, active members, and trainer performance from a single dashboard.",
      },
      {
        question: "Can it integrate with biometric access control?",
        answer:
          "Yes, we support common attendance device exports and push/pull APIs depending on your hardware model.",
      },
    ],
  },
  {
    slug: "pharmacy",
    name: "Pharmacy Billing & Stock Software",
    shortName: "Pharmacy",
    bentoSpan: "standard",
    bentoSummary:
      "Batch & expiry tracking, fast GST billing, low-stock alerts, and supplier ledger.",
    h1: "Pharmacy Billing & Inventory Software in Nagpur",
    seoTitle: "Pharmacy Software in Nagpur — GST Billing, Batch & Expiry",
    seoDescription:
      "Custom medical store and pharmacy billing software in Nagpur. Track medicine batches, near-expiry stock, GST invoices, and distributor payments.",
    keywords: [
      "pharmacy billing software Nagpur",
      "medical store software Maharashtra",
      "pharmacy inventory expiry software",
    ],
    heroLead:
      "Bill customers quickly at peak counter hours while keeping tight control over medicine batches, expiry dates, and distributor credit notes.",
    painPoints: [
      "Dead stock losses from medicines expiring unnoticed on back shelves",
      "Slow counter billing during evening rush hours",
      "Mismatch between distributor purchase bills, GST slabs, and stock quantities",
    ],
    features: [
      {
        title: "Batch & Expiry Alerts",
        description:
          "Automatic 30/60/90-day near-expiry alerts and FEFO (First-Expiry, First-Out) batch selection.",
      },
      {
        title: "Keyboard-First Counter Billing",
        description: "Search by molecule, brand, or barcode with strip/loose tablet conversion.",
      },
      {
        title: "Purchase & Supplier Ledger",
        description:
          "Record distributor invoices, free strips, GST input credit, and return notes.",
      },
      {
        title: "Schedule H & Doctor Records",
        description: "Maintain structured prescription logs when dispensing regulated medicines.",
      },
    ],
    workflow: [
      "Supplier Purchase Entry",
      "Batch & Rack Tagging",
      "Fast Counter GST Billing",
      "Near-Expiry Return List",
      "Daily Cash & UPI Tally",
    ],
    faqs: [
      {
        question: "Does it handle strip-to-loose-tablet conversions accurately?",
        answer:
          "Yes. Stock is tracked down to unit tablets while purchase entries can be made in boxes or strips.",
      },
      {
        question: "Can we migrate our existing medicine master list?",
        answer: "Yes, we import your current CSV/Excel item master and opening stock during setup.",
      },
    ],
  },
  {
    slug: "salon",
    name: "Salon & Spa Software",
    shortName: "Salon & Spa",
    bentoSpan: "standard",
    bentoSummary:
      "Appointment calendar, stylist commissions, service packages, and repeat visit nudges.",
    h1: "Salon & Spa Management Software in Nagpur",
    seoTitle: "Salon Management Software in Nagpur — Booking & Billing",
    seoDescription:
      "Custom salon and spa software in Nagpur. Manage stylist appointments, prepaid packages, staff commissions, and WhatsApp booking confirmations.",
    keywords: [
      "salon software Nagpur",
      "spa appointment software India",
      "salon billing and commission software",
    ],
    heroLead:
      "Keep chairs full, calculate staff commissions without arguments, and bring repeat clients back automatically.",
    painPoints: [
      "Double-booked weekend appointments on paper diaries",
      "Hours spent calculating stylist percentages and product deductions",
      "Clients forgetting prepaid package balances or sitting idle without follow-up",
    ],
    features: [
      {
        title: "Chair & Stylist Calendar",
        description:
          "Color-coded appointment slots per stylist with instant WhatsApp booking confirmations.",
      },
      {
        title: "Packages & Wallet Balances",
        description:
          "Track bridal packages, prepaid memberships, and remaining sitting counts cleanly.",
      },
      {
        title: "Automated Commission Splits",
        description:
          "Compute tiered service and retail product commissions automatically per billing cycle.",
      },
      {
        title: "Product Consumption Tracking",
        description: "Monitor retail shelf stock separately from back-bar salon usage.",
      },
    ],
    workflow: [
      "Slot Booking & Confirmation",
      "Service Check-In",
      "Bill & Package Redemption",
      "Stylist Commission Log",
      "Repeat Visit Reminder",
    ],
    faqs: [
      {
        question: "Can clients receive digital bills on WhatsApp instead of paper?",
        answer:
          "Yes, invoices and remaining package balances can be shared directly via WhatsApp or email.",
      },
      {
        question: "Can we set different commission percentages for senior and junior stylists?",
        answer: "Yes, commission rules can be configured per staff member and service category.",
      },
    ],
  },
  {
    slug: "restaurant-pos",
    name: "Restaurant POS & KOT System",
    shortName: "Restaurant POS",
    bentoSpan: "standard",
    bentoSummary:
      "Table KOT, split billing, GST invoices, recipe stock, and shift-end cash closure.",
    h1: "Restaurant POS & Billing Software in Nagpur",
    seoTitle: "Restaurant POS Software in Nagpur — KOT, Billing & Inventory",
    seoDescription:
      "Custom restaurant POS software for cafes, QSRs, and dine-in restaurants in Nagpur. Fast table KOT, split bills, GST reporting, and recipe inventory.",
    keywords: [
      "restaurant POS software Nagpur",
      "cafe billing software Maharashtra",
      "KOT restaurant system",
    ],
    heroLead:
      "Fast touch-friendly table billing and kitchen order tickets designed for rush-hour dine-in, takeaway, and counter service.",
    painPoints: [
      "Handwritten kitchen slips causing wrong orders or missed add-ons on the bill",
      "Slow table turnover when splitting bills or applying discounts",
      "Unclear raw material wastage and end-of-day cash discrepancies",
    ],
    features: [
      {
        title: "Instant Table & Counter KOT",
        description:
          "Route food and beverage items to separate kitchen or bar printers in one tap.",
      },
      {
        title: "Dine-In, Takeaway & Parcel Modes",
        description:
          "Handle table merges, split checks, packing charges, and custom GST rates smoothly.",
      },
      {
        title: "Ingredient & Recipe Stock",
        description:
          "Deduct raw ingredients automatically as menu items are billed to catch pilferage early.",
      },
      {
        title: "Shift-End Reconciliation",
        description: "Clear summary of cash, UPI, card, complimentary items, and voided KOTs.",
      },
    ],
    workflow: [
      "Table / Counter Order",
      "Kitchen KOT Print / KDS",
      "Add-Ons & Bill Print",
      "UPI / Cash / Card Settlement",
      "Day-End Stock & Cash Report",
    ],
    faqs: [
      {
        question: "Does it work with standard 80mm thermal receipt printers?",
        answer: "Yes, it works with standard USB, LAN, and Wi-Fi thermal KOT and bill printers.",
      },
      {
        question: "Can waitstaff take orders from a tablet at the table?",
        answer:
          "Yes, browser-based mobile/tablet ordering works on your local Wi-Fi without extra app-store lock-in.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate & Builder CRM",
    shortName: "Real Estate",
    bentoSpan: "wide",
    bentoSummary:
      "Site visit scheduling, live plot/flat availability map, payment milestones, demand letters & channel partner tracking.",
    h1: "Real Estate CRM Software in Nagpur",
    seoTitle: "Real Estate CRM Software in Nagpur — Plots, Flats & Leads",
    seoDescription:
      "Custom real estate CRM for builders, developers, and property consultants in Nagpur. Track enquiries, site visits, plot availability, payment schedules, and brokers.",
    keywords: [
      "real estate CRM Nagpur",
      "builder CRM software Maharashtra",
      "plot layout inventory management software",
    ],
    heroLead:
      "Built for Nagpur developers, layout promoters, and property teams who need live plot/flat availability, broker attribution, and construction-linked payment tracking.",
    painPoints: [
      "Sales teams quoting already-booked plots because layout sheets aren't updated live",
      "Missed site visit follow-ups across Meta ads, MagicBricks/99acres, and walk-ins",
      "Manual tracking of token amounts, agreement stages, and installment demand letters",
    ],
    features: [
      {
        title: "Live Plot & Flat Inventory",
        description:
          "Visual status board showing Available, Hold, Token Booked, and Registered units in real time.",
      },
      {
        title: "Lead & Site Visit Pipeline",
        description:
          "Capture ad and portal enquiries, assign telecallers, and log site visit feedback automatically.",
      },
      {
        title: "Payment Milestones & Demand Letters",
        description:
          "Track booking token, bank loan disbursement stages, overdue alerts, and receipt history.",
      },
      {
        title: "Channel Partner & Broker Portal",
        description: "Tag broker-referred leads transparently to avoid commission disputes.",
      },
    ],
    workflow: [
      "Enquiry & Telecalling Queue",
      "Scheduled Site Visit",
      "Plot / Flat Hold & Token",
      "Milestone Demand Letters & Receipts",
      "Sale Deed & Handover Docs",
    ],
    faqs: [
      {
        question: "Can we manage multiple layouts and residential projects in one CRM?",
        answer:
          "Yes. Each project or layout gets its own unit matrix, pricing per sq.ft., and payment schedule template.",
      },
      {
        question: "Can leads from Facebook/Instagram ads flow directly into the CRM?",
        answer:
          "Yes, we connect webhook integrations so ad leads appear in the sales queue within seconds.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryConfig | undefined {
  return industries.find((ind) => ind.slug === slug);
}
