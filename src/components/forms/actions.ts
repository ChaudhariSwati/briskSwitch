"use server";

import crypto from "crypto";
import { headers } from "next/headers";
import {
  checkLeadRateLimit,
  getLeadStore,
  sendLeadNotificationEmail,
  verifyTurnstileToken,
} from "@/lib/leads";
import { leadFormSchema, type LeadFormInput } from "@/lib/validators";

export interface SubmitLeadResult {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<
    Record<"name" | "phone" | "businessType" | "budgetRange" | "details", string>
  >;
  whatsappText?: string;
}

export async function submitLeadAction(rawInput: LeadFormInput): Promise<SubmitLeadResult> {
  // Honeypot silent acceptance to waste bot retries without leaking detection
  if (rawInput.companyWebsite && rawInput.companyWebsite.trim().length > 0) {
    return {
      ok: true,
      message: "Thank you. Our team will contact you shortly.",
    };
  }

  const parsed = leadFormSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: SubmitLeadResult["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        key === "name" ||
        key === "phone" ||
        key === "businessType" ||
        key === "budgetRange" ||
        key === "details"
      ) {
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
    }
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const reqHeaders = await headers();
  const forwardedFor = reqHeaders.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "local";
  const ipHash = crypto.createHash("sha256").update(clientIp).digest("hex").slice(0, 12);

  const { allowed } = await checkLeadRateLimit(ipHash);
  if (!allowed) {
    return {
      ok: false,
      message:
        "Too many enquiries submitted from this connection. Please call or WhatsApp +91 98348 56749 directly.",
    };
  }

  const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken, clientIp);
  if (!turnstileOk) {
    return {
      ok: false,
      message: "Verification failed. Please refresh and try again, or message us on WhatsApp.",
    };
  }

  const leadId = `SETU-${Date.now().toString(36).toUpperCase()}`;
  const createdAt = new Date().toISOString();
  const store = getLeadStore();

  const storedLead = {
    id: leadId,
    name: parsed.data.name,
    phone: parsed.data.phone,
    businessType: parsed.data.businessType,
    budgetRange: parsed.data.budgetRange,
    details: parsed.data.details,
    createdAt,
    sourceIpHash: ipHash,
  };

  await store.save(storedLead);
  await sendLeadNotificationEmail(storedLead);

  const whatsappText = `Hello Setu Solution, I just submitted enquiry ${leadId}.\nName: ${parsed.data.name}\nBusiness: ${parsed.data.businessType}\nBudget: ${parsed.data.budgetRange}\nRequirement: ${parsed.data.details}`;

  return {
    ok: true,
    message: `Enquiry received (${leadId}). Rishabh or Aditya will reach out within 1 business day.`,
    whatsappText,
  };
}
