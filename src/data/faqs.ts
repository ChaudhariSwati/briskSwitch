export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    question: "How is Setu Solution different from off-the-shelf SaaS CRMs?",
    answer:
      "Off-the-shelf CRMs charge per user every month and force your staff to adapt to generic fields. We build software around your exact workflow—such as DCR/WCR tracking and PM Surya Ghar stages for solar EPCs—with no recurring per-seat markup and direct local support in Nagpur.",
  },
  {
    question: "Who is the Solar EPC CRM built for?",
    answer:
      "It is built for residential and commercial rooftop solar EPC contractors across Nagpur, Vidarbha, and India who manage enquiries, site surveys, shadow checks, BOM quotations, DISCOM feasibility, PM Surya Ghar subsidies, and AMC schedules.",
  },
  {
    question: "Can you visit our office in Nagpur for requirement mapping and training?",
    answer:
      "Yes. Our office is in Wadi, Nagpur, and founders Rishabh Tripathi and Aditya Mishra handle workflow discovery, rollout, and in-person team training directly for Nagpur and nearby Vidarbha businesses.",
  },
  {
    question: "How long does it take to launch a custom software project?",
    answer:
      "Business websites typically launch in 1 to 2 weeks, configured industry modules (such as Solar EPC CRM or Clinic software) take 2 to 4 weeks, and fully bespoke multi-department ERPs take 4 to 8+ weeks depending on scope.",
  },
  {
    question: "Do we own our data and can the software grow later?",
    answer:
      "Yes. Your business data stays cleanly structured in your database with full export access, and new modules—like WhatsApp notifications, GST billing, or extra branch dashboards—can be added without rebuilding from scratch.",
  },
  {
    question: "What happens if we need changes or support after launch?",
    answer:
      "You get direct phone and WhatsApp access to our engineering team—no ticket queues or distant call centers—so workflow adjustments and staff questions are resolved quickly.",
  },
];
