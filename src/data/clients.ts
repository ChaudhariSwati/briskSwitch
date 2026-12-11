export type ClientCategory =
  "Solar Energy" | "Healthcare" | "Real Estate" | "Business" | "Fitness & Gym";

export interface ClientLogo {
  id: string;
  name: string;
  category: ClientCategory;
  badgeLabel: "SOLAR" | "HEALTHCARE" | "REAL ESTATE" | "BUSINESS" | "FITNESS";
  sector: string;
  logoPath: string;
  darkLogoSurface?: boolean;
  isPlaceholderLogo: boolean;
}

export const clients: ClientLogo[] = [
  {
    id: "jagdamba-solar",
    name: "Jagdamba Solar",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Solar EPC & CRM",
    logoPath: "/clients/jagdamba-solar.png",
    isPlaceholderLogo: false,
  },
  {
    id: "tarang-solar",
    name: "Tarang Solar System's",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Solar Systems",
    logoPath: "/clients/tarang-solar.png",
    isPlaceholderLogo: false,
  },
  {
    id: "green-energy-solutions",
    name: "Green Energy Solutions",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Rooftop Solar",
    logoPath: "/clients/green-energy-solutions.png",
    isPlaceholderLogo: false,
  },
  {
    id: "shams-eco-energy",
    name: "Shams Eco Energy",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Clean Energy",
    logoPath: "/clients/shams-eco-energy.jpg",
    isPlaceholderLogo: false,
  },
  {
    id: "arrow-sales-corporation",
    name: "Arrow Sales Corporation",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Solar Distribution",
    logoPath: "/clients/arrow-sales-corporation.png",
    isPlaceholderLogo: false,
  },
  {
    id: "anant-clinic",
    name: "Anant Clinic",
    category: "Healthcare",
    badgeLabel: "HEALTHCARE",
    sector: "Hospital & OPD",
    logoPath: "/clients/anant-clinic.png",
    isPlaceholderLogo: false,
  },
  {
    id: "om-sai-realties",
    name: "Om Sai Realties",
    category: "Real Estate",
    badgeLabel: "REAL ESTATE",
    sector: "Properties",
    logoPath: "/clients/om-sai-realties.png",
    isPlaceholderLogo: false,
  },
  {
    id: "brisk-switchgear",
    name: "Brisk Switchgear",
    category: "Business",
    badgeLabel: "BUSINESS",
    sector: "Staff & Quotation Ops",
    logoPath: "/clients/brisk-switchgear.png",
    isPlaceholderLogo: false,
  },
  {
    id: "x-olympia-fitness",
    name: "X Olympia Fitness",
    category: "Fitness & Gym",
    badgeLabel: "FITNESS",
    sector: "Gym & Fitness Club",
    logoPath: "/clients/x-olympia-fitness.png",
    isPlaceholderLogo: false,
  },
  {
    id: "my-solar-plant",
    name: "My Solar Plant",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Solar Rooftop EPC",
    logoPath: "/clients/my-solar-plant.png",
    isPlaceholderLogo: false,
  },
  {
    id: "ae-energy",
    name: "AE Energy",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Power & Solar Solutions",
    logoPath: "/clients/ae-energy.png",
    isPlaceholderLogo: false,
  },
  {
    id: "renew-light-energy",
    name: "Renew Light Energy",
    category: "Solar Energy",
    badgeLabel: "SOLAR",
    sector: "Solar Energy Systems",
    logoPath: "/clients/renew-light-energy.png",
    isPlaceholderLogo: false,
  },
];
