import { promises as fs } from "fs";
import path from "path";
import { Resend } from "resend";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { env } from "@/env";
import type { LeadFormValues } from "@/lib/validators";

export interface StoredLead extends Omit<LeadFormValues, "companyWebsite" | "turnstileToken"> {
  id: string;
  createdAt: string;
  sourceIpHash?: string;
}

export interface LeadStore {
  save(lead: StoredLead): Promise<void>;
}

/**
 * Local JSON file adapter for development / single-node deployments.
 * Writes inside `.data/leads.json` (gitignored). In serverless read-only environments
 * like Vercel without a DB, falls back gracefully to structured log output.
 */
export class JsonFileLeadStore implements LeadStore {
  private readonly filePath: string;

  constructor(filePath = path.join(process.cwd(), ".data", "leads.json")) {
    this.filePath = filePath;
  }

  async save(lead: StoredLead): Promise<void> {
    try {
      await fs.mkdir(path.dirname(this.filePath), { recursive: true });
      let existing: StoredLead[] = [];
      try {
        const raw = await fs.readFile(this.filePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed as StoredLead[];
        }
      } catch {
        // File does not exist yet
      }
      existing.unshift(lead);
      await fs.writeFile(this.filePath, JSON.stringify(existing, null, 2), "utf-8");
    } catch {
      // Read-only filesystem (e.g. serverless runtime without Postgres configured)
      console.info(
        "[LeadStore:fallback]",
        JSON.stringify({ id: lead.id, businessType: lead.businessType })
      );
    }
  }
}

/**
 * Postgres / Supabase LeadStore stub.
 * Wire `pg` or `@supabase/supabase-js` here when `env.DATABASE_URL` is configured.
 */
export class PostgresLeadStoreStub implements LeadStore {
  constructor(private readonly databaseUrl: string) {}

  async save(lead: StoredLead): Promise<void> {
    // TODO: Execute parameterized INSERT INTO leads (id, name, phone, business_type, budget_range, details, created_at)
    // using `this.databaseUrl` via `postgres` or `@supabase/supabase-js`.
    void this.databaseUrl;
    const fallback = new JsonFileLeadStore();
    await fallback.save(lead);
  }
}

export function getLeadStore(): LeadStore {
  if (env.DATABASE_URL) {
    return new PostgresLeadStoreStub(env.DATABASE_URL);
  }
  return new JsonFileLeadStore();
}

// --- Sliding-window Rate Limiter (Upstash with in-memory fallback) ---

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();

export async function checkLeadRateLimit(identifier: string): Promise<{ allowed: boolean }> {
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    const redis = new Redis({
      url: env.UPSTASH_REDIS_REST_URL,
      token: env.UPSTASH_REDIS_REST_TOKEN,
    });
    const ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "setu:lead",
    });
    const { success } = await ratelimit.limit(identifier);
    return { allowed: success };
  }

  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 5;
  const current = memoryBuckets.get(identifier);

  if (!current || current.resetAt <= now) {
    memoryBuckets.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (current.count >= maxRequests) {
    return { allowed: false };
  }

  current.count += 1;
  return { allowed: true };
}

export async function verifyTurnstileToken(token: string, remoteIp?: string): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) {
    return true;
  }
  if (!token) {
    return false;
  }

  try {
    const body = new URLSearchParams({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    });

    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function sendLeadNotificationEmail(lead: StoredLead): Promise<{ sent: boolean }> {
  if (!env.RESEND_API_KEY) {
    console.info("[Resend:skipped — RESEND_API_KEY not set]", {
      to: env.LEAD_RECIPIENT_EMAIL,
      leadId: lead.id,
    });
    return { sent: false };
  }

  const resend = new Resend(env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: [env.LEAD_RECIPIENT_EMAIL],
    subject: `New Demo Enquiry: ${lead.businessType} — ${lead.name}`,
    text: [
      `New enquiry received on Setu Solution website`,
      ``,
      `Lead ID: ${lead.id}`,
      `Name: ${lead.name}`,
      `Phone: +91 ${lead.phone}`,
      `Business Type: ${lead.businessType}`,
      `Budget Range: ${lead.budgetRange}`,
      `Submitted: ${lead.createdAt}`,
      ``,
      `Project Details:`,
      lead.details,
    ].join("\n"),
  });

  if (error) {
    console.error("[Resend:error]", error);
    return { sent: false };
  }

  return { sent: true };
}
