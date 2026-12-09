import { z } from "zod";

export const BUSINESS_TYPE_OPTIONS = [
  "Solar EPC",
  "School / Coaching",
  "Hospital / Clinic",
  "Gym / Fitness",
  "Pharmacy",
  "Salon / Spa",
  "Restaurant / Cafe",
  "Real Estate",
  "Manufacturing / Distribution",
  "Website / AI Automation",
  "Other Custom Software",
] as const;

export const BUDGET_RANGE_OPTIONS = ["Under ₹25k", "₹25k–50k", "₹50k–1L", "₹1L+"] as const;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const leadFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be under 80 characters."),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhone)
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: "Enter a valid 10-digit Indian mobile number (e.g. +91 98348 56749).",
    }),
  businessType: z.enum(BUSINESS_TYPE_OPTIONS, {
    message: "Please select your business type.",
  }),
  budgetRange: z.enum(BUDGET_RANGE_OPTIONS, {
    message: "Please select an estimated budget range.",
  }),
  details: z
    .string()
    .trim()
    .min(10, "Please share a brief note about what you need (at least 10 characters).")
    .max(1500, "Details must be under 1500 characters."),
  // Honeypot field — must stay empty for real visitors
  companyWebsite: z.string().max(0).optional().default(""),
  // Optional Cloudflare Turnstile response token
  turnstileToken: z.string().optional().default(""),
});

export type LeadFormInput = z.input<typeof leadFormSchema>;
export type LeadFormValues = z.output<typeof leadFormSchema>;
