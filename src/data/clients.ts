export interface ClientLogo {
  id: string;
  name: string;
  sector: string;
  logoPath: string;
  /** Placeholder SVGs are provided until official client vector/PNG files are placed in /public/clients */
  isPlaceholderLogo: boolean;
}

export const clients: ClientLogo[] = [
  {
    id: "jagdamba-solar",
    name: "Jagdamba Solar",
    sector: "Solar EPC",
    logoPath: "/clients/jagdamba-solar.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "tarang-solar",
    name: "Tarang Solar System's",
    sector: "Solar EPC",
    logoPath: "/clients/tarang-solar.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "green-energy-solutions",
    name: "Green Energy Solutions",
    sector: "Solar EPC",
    logoPath: "/clients/green-energy-solutions.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "shams-eco-energy",
    name: "Shams Eco Energy",
    sector: "Solar EPC",
    logoPath: "/clients/shams-eco-energy.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "arrow-sales-corporation",
    name: "Arrow Sales Corporation",
    sector: "Distribution & Sales",
    logoPath: "/clients/arrow-sales-corporation.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "anant-clinic",
    name: "Anant Clinic",
    sector: "Healthcare",
    logoPath: "/clients/anant-clinic.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "om-sai-realties",
    name: "Om Sai Realties",
    sector: "Real Estate",
    logoPath: "/clients/om-sai-realties.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "brisk-switchgear",
    name: "Brisk Switchgear",
    sector: "Electrical Manufacturing",
    logoPath: "/clients/brisk-switchgear.svg",
    isPlaceholderLogo: true,
  },
  {
    id: "x-olympia-fitness",
    name: "X Olympia Fitness",
    sector: "Fitness & Gym",
    logoPath: "/clients/x-olympia-fitness.svg",
    isPlaceholderLogo: true,
  },
];
