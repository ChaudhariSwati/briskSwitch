export interface TestimonialItem {
  id: string;
  clientName: string;
  company: string;
  city: string;
  projectType: string;
  quote: string;
  /**
   * TODO: real quote — Replace placeholder slots with signed client quotes and set `verified: true`.
   */
  verified: boolean;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-solar-1",
    clientName: "Partner Team", // TODO: real quote — add spokesperson name
    company: "Jagdamba Solar",
    city: "Nagpur",
    projectType: "Solar EPC Workflow",
    quote:
      "TODO: real quote — Pending signed customer quote from Jagdamba Solar after production review.",
    verified: false,
  },
  {
    id: "testimonial-clinic-1",
    clientName: "Partner Team", // TODO: real quote — add doctor/spokesperson name
    company: "Anant Clinic",
    city: "Nagpur",
    projectType: "Clinic Operations",
    quote: "TODO: real quote — Pending signed customer quote from Anant Clinic.",
    verified: false,
  },
  {
    id: "testimonial-mfg-1",
    clientName: "Partner Team", // TODO: real quote — add spokesperson name
    company: "Brisk Switchgear",
    city: "Nagpur",
    projectType: "Custom Business Software",
    quote: "TODO: real quote — Pending signed customer quote from Brisk Switchgear.",
    verified: false,
  },
];
