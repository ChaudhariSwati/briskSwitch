/**
 * Verified claims registry.
 * Rule: Never render unverified numbers, multipliers, or uptime figures in the UI.
 * Any claim with `verified: false` is omitted from rendered counters and copy.
 */
export interface ClaimRecord {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  unit?: string;
  verified: boolean;
  sourceNote: string;
}

export const claims: Record<string, ClaimRecord> = {
  solarLifecycleStages: {
    id: "solarLifecycleStages",
    label: "Solar EPC lifecycle stages tracked end-to-end",
    value: 8,
    verified: true,
    sourceNote:
      "Lead, Site Survey, Shadow Analysis, BOM/Quotation, DCR/WCR Compliance, DISCOM/PM Surya Ghar, Installation, AMC.",
  },
  industryVerticals: {
    id: "industryVerticals",
    label: "Specialized industry verticals supported",
    value: 9,
    verified: true,
    sourceNote:
      "Solar EPC plus 8 vertical modules: School ERP, Hospital, Clinic, Gym, Pharmacy, Salon, Restaurant POS, Real Estate.",
  },
  nagpurClientsListed: {
    id: "nagpurClientsListed",
    label: "Active client logos showcased",
    value: 12,
    verified: true,
    sourceNote: "Matches the 12 named client partners provided by Setu Solution.",
  },
  // Unverified stats remain gated so they never appear as fabricated marketing numbers
  projectsDelivered: {
    id: "projectsDelivered",
    label: "Projects delivered",
    value: 0,
    suffix: "+",
    verified: false,
    sourceNote: "TODO: Add verified project count before enabling counter.",
  },
  timeSavedPercent: {
    id: "timeSavedPercent",
    label: "Admin time saved",
    value: 0,
    suffix: "%",
    verified: false,
    sourceNote: "TODO: Replace with measured client benchmark before publishing.",
  },
};

export function getVerifiedClaim(id: keyof typeof claims): ClaimRecord | null {
  const record = claims[id];
  if (!record || !record.verified) {
    return null;
  }
  return record;
}
