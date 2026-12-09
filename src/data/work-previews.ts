export interface WorkPreview {
  slug: string;
  title: string;
  sector: string;
  summary: string;
  deliverables: string[];
  outcomeNote: string;
}

export const featuredWorkPreviews: WorkPreview[] = [
  {
    slug: "solar-epc-operations-platform",
    title: "End-to-End Solar EPC Pipeline & Subsidy Tracker",
    sector: "Solar EPC • Nagpur",
    summary:
      "Unified lead intake, mobile site survey checklists, BOM quotation PDFs, DCR serial logs, and DISCOM/PM Surya Ghar stage tracking into one shared workspace.",
    deliverables: ["Solar CRM", "BOM Generator", "Compliance Tracker"],
    outcomeNote:
      "Replaced disconnected spreadsheets and WhatsApp groups across sales and field teams.",
  },
  {
    slug: "clinic-patient-queue-billing",
    title: "OPD Queue, Digital Prescriptions & Follow-Up System",
    sector: "Healthcare • Clinic",
    summary:
      "Built a fast reception-to-doctor token queue with saved medicine templates, printable prescriptions, patient visit history, and automated review reminders.",
    deliverables: ["Token Queue", "Digital Rx", "Billing Ledger"],
    outcomeNote: "Streamlined daily reception handoffs and historical patient lookup.",
  },
  {
    slug: "switchgear-inventory-dispatch",
    title: "Order Tracking, BOM & Dispatch Workflow Portal",
    sector: "Manufacturing & Distribution",
    summary:
      "Custom order-to-dispatch portal linking customer POs, panel assembly milestones, stock alerts, and GST challan records for industrial teams.",
    deliverables: ["Order Portal", "Inventory Alerts", "Dispatch Logs"],
    outcomeNote: "Gave management real-time visibility from PO confirmation to final dispatch.",
  },
];
