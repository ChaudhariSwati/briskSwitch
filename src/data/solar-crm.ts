export interface SolarStage {
  id: string;
  stepNumber: string;
  title: string;
  shortTitle: string;
  summary: string;
  keyOutputs: string[];
  ownerRole: string;
}

export const solarLifecycleStages: SolarStage[] = [
  {
    id: "lead",
    stepNumber: "01",
    title: "Lead Capture & Qualification",
    shortTitle: "Lead",
    summary:
      "Capture WhatsApp, call, referral, and web enquiries in one queue with monthly electricity bill, roof type, and kW interest.",
    keyOutputs: ["Lead source & city tag", "Sanctioned load & avg. bill", "Assigned sales rep"],
    ownerRole: "Sales Desk",
  },
  {
    id: "survey",
    stepNumber: "02",
    title: "Mobile Site Survey",
    shortTitle: "Survey",
    summary:
      "Field engineers log roof dimensions, earthing points, cable routing, and geotagged site photos straight from the site.",
    keyOutputs: ["Roof measurements (sq ft)", "Earthing & ACDB/DCDB notes", "Site photo checklist"],
    ownerRole: "Survey Engineer",
  },
  {
    id: "shadow",
    stepNumber: "03",
    title: "Shadow & Layout Analysis",
    shortTitle: "Shadow",
    summary:
      "Record nearby water tanks, parapet walls, and trees before locking panel placement and string configuration.",
    keyOutputs: ["Obstruction height & azimuth", "Usable shadow-free kW", "Structure height spec"],
    ownerRole: "Design Engineer",
  },
  {
    id: "quote",
    stepNumber: "04",
    title: "BOM & Branded Quotation",
    shortTitle: "Quote",
    summary:
      "Generate itemized Bills of Materials with panel wattage, inverter make, structure type, GST, and subsidy breakdown.",
    keyOutputs: ["Auto-calculated BOM", "PDF proposal with ROI sheet", "Revision history"],
    ownerRole: "Estimation Team",
  },
  {
    id: "compliance",
    stepNumber: "05",
    title: "DCR / WCR Compliance",
    shortTitle: "DCR / WCR",
    summary:
      "Track Domestic Content Requirement (DCR) module serial numbers, inverter certificates, and Work Completion Reports without missing files.",
    keyOutputs: ["Panel barcode/serial log", "DCR & ALMM declarations", "Signed WCR packet"],
    ownerRole: "Compliance Desk",
  },
  {
    id: "subsidy",
    stepNumber: "06",
    title: "DISCOM & PM Surya Ghar",
    shortTitle: "Subsidy",
    summary:
      "Monitor feasibility approval, net-metering inspection, CEIG/DISCOM milestones, and PM Surya Ghar portal stages per customer.",
    keyOutputs: [
      "Feasibility & net-meter status",
      "Portal application ID",
      "Disbursement follow-up",
    ],
    ownerRole: "Liaison Team",
  },
  {
    id: "install",
    stepNumber: "07",
    title: "Installation & Handover",
    shortTitle: "Install",
    summary:
      "Assign fabrication and wiring crews, verify safety checklist items, capture handover sign-off, and close final invoice.",
    keyOutputs: ["Crew schedule & material issue", "Commissioning checklist", "Customer sign-off"],
    ownerRole: "Site Supervisor",
  },
  {
    id: "amc",
    stepNumber: "08",
    title: "AMC & Cleaning Reminders",
    shortTitle: "AMC",
    summary:
      "Automate quarterly module cleaning reminders, inverter warranty tracking, and annual maintenance renewals.",
    keyOutputs: ["Cleaning & service calendar", "Ticket & fault log", "AMC renewal alerts"],
    ownerRole: "Service Team",
  },
];

export interface SamplePipelineLead {
  id: string;
  customer: string;
  area: string;
  capacityKw: string;
  stage: "Lead" | "Survey" | "Quotation" | "Subsidy" | "Install";
  scheme: string;
  nextAction: string;
  updated: string;
}

export const samplePipelineLeads: SamplePipelineLead[] = [
  {
    id: "SOL-241",
    customer: "Deshmukh Residence",
    area: "Hingna Road, Nagpur",
    capacityKw: "5 kW On-Grid",
    stage: "Subsidy",
    scheme: "PM Surya Ghar (DCR)",
    nextAction: "MSEDCL net-meter inspection scheduled",
    updated: "Sample • Today",
  },
  {
    id: "SOL-242",
    customer: "Vidarbha Cold Storage",
    area: "MIDC Hingna, Nagpur",
    capacityKw: "45 kW Commercial",
    stage: "Quotation",
    scheme: "Non-DCR / Captive",
    nextAction: "Send revised BOM with 3-phase inverter",
    updated: "Sample • 2h ago",
  },
  {
    id: "SOL-243",
    customer: "Patil Bungalow",
    area: "Wadi, Nagpur",
    capacityKw: "3 kW On-Grid",
    stage: "Survey",
    scheme: "PM Surya Ghar (DCR)",
    nextAction: "Upload shadow check for south parapet",
    updated: "Sample • Yesterday",
  },
  {
    id: "SOL-244",
    customer: "Kulkarni Nursing Home",
    area: "Dharampeth, Nagpur",
    capacityKw: "15 kW Hybrid",
    stage: "Install",
    scheme: "Commercial Rooftop",
    nextAction: "DC earthing test & WCR photo upload",
    updated: "Sample • 2d ago",
  },
];

export const sampleComplianceChecklist = [
  {
    code: "DCR-MOD",
    item: "DCR Solar Module Serial Numbers (10 × 540Wp)",
    status: "Verified",
    detail: "Sample batch #IND-DCR-88410..88419 scanned",
  },
  {
    code: "WCR-PDF",
    item: "Work Completion Report (WCR) + Customer Sign-off",
    status: "Ready",
    detail: "Auto-filled from site survey & inverter serial",
  },
  {
    code: "DISCOM",
    item: "DISCOM Net-Metering & Technical Feasibility",
    status: "In Review",
    detail: "MSEDCL sub-division file submitted",
  },
  {
    code: "SUBSIDY",
    item: "PM Surya Ghar Portal Bank & Claim Sync",
    status: "Pending Meter",
    detail: "Waiting for net-meter sealing certificate",
  },
] as const;

export const sampleSurveyData = {
  projectCode: "SOL-243 (Sample)",
  roofType: "RCC Flat Slab",
  usableAreaSqFt: "420 sq ft",
  azimuth: "180° True South",
  tiltAngle: "21° (Nagpur Latitude)",
  obstructionNote: "Overhead water tank on NW corner — keep 1.8m setback",
  sanctionedLoad: "4 kW Single Phase",
  recommendedSize: "3 kW (6 × 540Wp DCR)",
};

export const sampleAmcSchedule = [
  {
    site: "Deshmukh Residence (5 kW)",
    due: "Due in 4 days",
    task: "Q2 Module Cleaning & DC Voltage Check",
    status: "Scheduled",
  },
  {
    site: "Mehta Agro Warehouse (25 kW)",
    due: "Due Next Week",
    task: "Inverter Firmware & Earthing Resistance Audit",
    status: "Reminder Sent",
  },
  {
    site: "Joshi Clinic (8 kW)",
    due: "Renewal in 18 days",
    task: "Annual AMC Contract Renewal",
    status: "Pending Quote",
  },
] as const;

export const solarCrmFaqs = [
  {
    question: "Does the CRM support PM Surya Ghar and MSEDCL / state DISCOM workflows?",
    answer:
      "Yes. You can track consumer numbers, sanctioned load, technical feasibility, DCR panel serial numbers, Work Completion Reports (WCR), net-meter installation, and subsidy disbursement milestones per customer.",
  },
  {
    question: "Can our site survey engineers use it on mobile phones in the field?",
    answer:
      "Yes. The survey checklist, roof measurement fields, shadow obstruction notes, and photo uploads are mobile-friendly so field teams can submit data straight from the rooftop.",
  },
  {
    question: "How are BOMs and customer quotations generated?",
    answer:
      "Your estimation team selects kW capacity, panel wattage, DCR/Non-DCR category, inverter make, and structure type to generate an itemized BOM and branded PDF quotation with your company terms.",
  },
  {
    question: "Is pricing per user like generic CRMs?",
    answer:
      "No. We structure Setu Solar EPC CRM around your company deployment rather than charging high per-seat SaaS fees every time you hire a new sales rep or site engineer.",
  },
  {
    question: "Can we customize stages or add WhatsApp notifications for our team?",
    answer:
      "Yes. Because we engineer the platform ourselves in Nagpur, we tailor approval rules, PDF layouts, and WhatsApp milestone alerts to your exact EPC process.",
  },
];

export const solarCrmRoles = [
  {
    role: "EPC Owner / Director",
    focus:
      "Live funnel visibility, pending subsidy cashflow, margin & BOM checks, and overdue AMC alerts.",
  },
  {
    role: "Sales & Telecalling Desk",
    focus:
      "New enquiry intake, monthly bill qualification, quotation follow-up reminders, and conversion status.",
  },
  {
    role: "Survey & Design Engineer",
    focus:
      "Roof measurements, shadow notes, earthing route photos, and recommended kW / string spec.",
  },
  {
    role: "DISCOM & Compliance Team",
    focus:
      "DCR serial verification, WCR packets, net-metering inspection dates, and PM Surya Ghar portal status.",
  },
  {
    role: "Installation & AMC Crew",
    focus:
      "Material dispatch checklists, commissioning sign-off photos, and scheduled cleaning/service visits.",
  },
] as const;

export type SolarModuleCategory =
  "Sales & CRM" | "Field & Design" | "Compliance & Ops" | "Reports & Security";

export interface SolarCrmModule {
  id: string;
  title: string;
  subtitle: string;
  category: SolarModuleCategory;
  description: string;
  highlights: string[];
  iconKey:
    | "filter"
    | "bell"
    | "fileCheck"
    | "boxes"
    | "truck"
    | "users"
    | "userCheck"
    | "mapPin"
    | "navigation"
    | "checkSquare"
    | "fingerprint"
    | "receipt"
    | "sun"
    | "box"
    | "cart"
    | "message"
    | "barChart"
    | "shield"
    | "pieChart"
    | "gitBranch"
    | "database";
}

export const solarCrmModules: SolarCrmModule[] = [
  {
    id: "lead-management",
    title: "Lead Management",
    subtitle: "SALES & CRM",
    category: "Sales & CRM",
    description:
      "Centralize incoming rooftop enquiries from phone calls, WhatsApp, Meta ads, and referrals with kW interest and sanctioned load.",
    highlights: ["Source & city tagging", "Duplicate phone check", "Owner assignment"],
    iconKey: "filter",
  },
  {
    id: "lead-followup",
    title: "Lead Follow-up & Reminder",
    subtitle: "AUTOMATED ALERTS",
    category: "Sales & CRM",
    description:
      "Schedule call-backs and quotation follow-ups so warm leads never go cold in personal phone reminders.",
    highlights: ["Daily due queue", "Missed follow-up flags", "Rep activity log"],
    iconKey: "bell",
  },
  {
    id: "dcr-wcr",
    title: "DCR & WCR Management",
    subtitle: "COMPLIANCE & DISCOM",
    category: "Compliance & Ops",
    description:
      "Keep DCR panel serial numbers, inverter certificates, Work Completion Reports, and PM Surya Ghar files linked to each project.",
    highlights: ["DCR serial tracking", "Signed WCR packet", "DISCOM stage log"],
    iconKey: "fileCheck",
  },
  {
    id: "inventory-stock",
    title: "Inventory & Stock Management",
    subtitle: "SUPPLY CHAIN",
    category: "Compliance & Ops",
    description:
      "Track panels, inverters, structures, and balance-of-system items separately across DCR and Non-DCR stock.",
    highlights: ["Serial-level tracking", "Low-stock alerts", "Warehouse balance"],
    iconKey: "boxes",
  },
  {
    id: "delivery-challan",
    title: "Delivery Challan",
    subtitle: "DISPATCH & LOGISTICS",
    category: "Compliance & Ops",
    description:
      "Issue site-wise material dispatch challans from warehouse to installation crews with quantity verification.",
    highlights: ["BOM-to-challan sync", "Crew sign-off", "Return material log"],
    iconKey: "truck",
  },
  {
    id: "customer-management",
    title: "Customer Management",
    subtitle: "CLIENT PORTAL",
    category: "Sales & CRM",
    description:
      "Maintain a complete lifetime profile per homeowner or commercial buyer including consumer number, bills, and AMC history.",
    highlights: ["Unified document vault", "Consumer ID record", "Service history"],
    iconKey: "users",
  },
  {
    id: "employee-management",
    title: "Employee Management",
    subtitle: "HR & PROFILES",
    category: "Compliance & Ops",
    description:
      "Manage sales reps, survey engineers, fabricators, and service technicians with department roles and documents.",
    highlights: ["Department mapping", "KYC & ID records", "Active status"],
    iconKey: "userCheck",
  },
  {
    id: "field-visit",
    title: "Field Visit Tracking",
    subtitle: "SITE AUDITS",
    category: "Field & Design",
    description:
      "Log mobile site surveys with roof dimensions, earthing notes, cable run distance, and geotagged rooftop photos.",
    highlights: ["Mobile survey checklist", "Site photo uploads", "Sanctioned load check"],
    iconKey: "mapPin",
  },
  {
    id: "live-tracking",
    title: "Employee Live Tracking",
    subtitle: "GPS COORDINATES",
    category: "Field & Design",
    description:
      "Verify on-site check-ins and field visit coordinates for survey engineers and installation supervisors.",
    highlights: ["Check-in timestamps", "Site visit proof", "Route summary"],
    iconKey: "navigation",
  },
  {
    id: "task-activity",
    title: "Task & Activity Management",
    subtitle: "WORK DELEGATION",
    category: "Compliance & Ops",
    description:
      "Assign fabrication, wiring, net-meter submission, and inspection tasks with due dates and clear ownership.",
    highlights: ["Stage-triggered tasks", "Due date alerts", "Completion log"],
    iconKey: "checkSquare",
  },
  {
    id: "attendance-tracking",
    title: "Attendance Tracking",
    subtitle: "BIOMETRIC & GEO-FENCE",
    category: "Field & Design",
    description:
      "Capture office biometric punches and geo-fenced site check-ins for field engineers and installation teams.",
    highlights: ["Geo-fenced check-in", "Shift & leave log", "Monthly summary"],
    iconKey: "fingerprint",
  },
  {
    id: "payment-collection",
    title: "Payment & Collection Tracking",
    subtitle: "BILLING & INVOICES",
    category: "Sales & CRM",
    description:
      "Track booking advances, milestone tranches, loan disbursements, and pending receivables per solar project.",
    highlights: ["Milestone invoicing", "Pending dues list", "Receipt history"],
    iconKey: "receipt",
  },
  {
    id: "shadow-analysis",
    title: "Shadow Analysis",
    subtitle: "SOLAR CAD & SURVEY",
    category: "Field & Design",
    description:
      "Record parapet heights, water tanks, and tree obstructions during survey before finalizing panel layout.",
    highlights: ["Azimuth & tilt notes", "Obstruction setbacks", "Usable roof area"],
    iconKey: "sun",
  },
  {
    id: "design-3d",
    title: "3D Design Management",
    subtitle: "LAYOUT & BLUEPRINTS",
    category: "Field & Design",
    description:
      "Attach string layouts, elevated structure drawings, and single-line diagrams directly to the customer record.",
    highlights: ["SLD & layout vault", "Revision versioning", "Approval sign-off"],
    iconKey: "box",
  },
  {
    id: "sales-order",
    title: "Sales & Order Management",
    subtitle: "DEAL PIPELINE",
    category: "Sales & CRM",
    description:
      "Convert approved BOM quotations into confirmed sales orders with locked wattage, inverter make, and delivery schedule.",
    highlights: ["BOM quote builder", "Order confirmation", "Margin visibility"],
    iconKey: "cart",
  },
  {
    id: "automated-notifications",
    title: "Automated Notifications",
    subtitle: "WHATSAPP, SMS & EMAIL",
    category: "Sales & CRM",
    description:
      "Trigger automatic status updates for survey dates, quotation PDFs, DISCOM approvals, and AMC cleaning visits.",
    highlights: ["WhatsApp templates", "Email & SMS alerts", "Event triggers"],
    iconKey: "message",
  },
  {
    id: "reports-analytics",
    title: "Reports & Analytics",
    subtitle: "REAL-TIME GRAPHS",
    category: "Reports & Security",
    description:
      "Monitor monthly kW installed, conversion rates by lead source, and average stage turnaround times.",
    highlights: ["kW pipeline charts", "Source ROI view", "Stage bottleneck alerts"],
    iconKey: "barChart",
  },
  {
    id: "role-based-access",
    title: "Role-Based Access",
    subtitle: "GRANULAR PERMISSIONS",
    category: "Reports & Security",
    description:
      "Control exactly which screens, pricing margins, and export tools each department or staff member can access.",
    highlights: ["Role presets", "Margin protection", "Audit trails"],
    iconKey: "shield",
  },
  {
    id: "mis-reports",
    title: "MIS Reports",
    subtitle: "EXECUTIVE DASHBOARD",
    category: "Reports & Security",
    description:
      "Give directors a clean weekly and monthly summary of collections, pending subsidies, stock value, and AMC renewals.",
    highlights: ["Owner KPI summary", "Cashflow view", "One-click export"],
    iconKey: "pieChart",
  },
  {
    id: "project-workflow",
    title: "Project & Workflow Management",
    subtitle: "MILESTONE ENGINE",
    category: "Compliance & Ops",
    description:
      "Enforce your 8-stage rooftop EPC sequence so no installation proceeds without survey and BOM approvals.",
    highlights: ["Custom stage rules", "Checklist gates", "Live progress board"],
    iconKey: "gitBranch",
  },
  {
    id: "secure-cloud",
    title: "Secure Cloud Data Management",
    subtitle: "ENCRYPTED BACKUPS",
    category: "Reports & Security",
    description:
      "Keep customer records, invoices, and compliance PDFs backed up with clean export rights and zero vendor lock-in.",
    highlights: ["Encrypted storage", "Automated backups", "Full data export"],
    iconKey: "database",
  },
];
