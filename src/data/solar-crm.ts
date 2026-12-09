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
