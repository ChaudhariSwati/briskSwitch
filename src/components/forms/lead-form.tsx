"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, CheckCircle2, Copy, Loader2, MessageCircle, Send } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import {
  BUDGET_RANGE_OPTIONS,
  BUSINESS_TYPE_OPTIONS,
  leadFormSchema,
  normalizeIndianPhone,
  type LeadFormInput,
} from "@/lib/validators";

interface LeadFormProps {
  defaultBusinessType?: (typeof BUSINESS_TYPE_OPTIONS)[number];
  submitLabel?: string;
}

export function LeadForm({
  defaultBusinessType,
  submitLabel = "Book a demo",
}: LeadFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [successState, setSuccessState] = React.useState<{
    message: string;
    whatsappUrl: string;
    summaryText: string;
  } | null>(null);
  const successRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    setFocus,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      businessType: defaultBusinessType,
      budgetRange: undefined,
      details: "",
      companyWebsite: "",
      turnstileToken: "",
    },
  });

  React.useEffect(() => {
    if (successState && successRef.current) {
      successRef.current.focus();
    }
  }, [successState]);

  const handleTurnstileVerify = React.useCallback(
    (token: string) => setValue("turnstileToken", token),
    [setValue]
  );

  const directWhatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsappMessage
  );

  const onInvalid = () => {
    const firstKey = (["name", "phone", "businessType", "budgetRange", "details"] as const).find(
      (k) => Boolean(errors[k])
    );
    if (firstKey === "businessType") {
      document.getElementById("lead-business-type")?.focus();
    } else if (firstKey === "budgetRange") {
      document.getElementById("lead-budget")?.focus();
    } else if (firstKey) {
      setFocus(firstKey);
    }
  };

  const onSubmit = async (values: LeadFormInput) => {
    setServerError(null);

    // Silent honeypot check
    if (values.companyWebsite && values.companyWebsite.trim().length > 0) {
      setSuccessState({
        message: "Thank you. Our team will contact you shortly.",
        whatsappUrl: buildWhatsAppUrl(
          siteConfig.contact.whatsappNumber,
          siteConfig.contact.defaultWhatsappMessage
        ),
        summaryText: "",
      });
      reset();
      return;
    }

    // Simple client-side cooldown check to prevent rapid accidental double-submits
    try {
      const lastSent = Number(sessionStorage.getItem("setu_last_enquiry_ts") || "0");
      if (lastSent && Date.now() - lastSent < 15_000) {
        setServerError(
          "Please wait a few seconds before sending another enquiry, or message us directly on WhatsApp."
        );
        return;
      }
    } catch {
      // Ignore storage restrictions
    }

    const leadId = `SETU-${Date.now().toString(36).toUpperCase()}`;
    const cleanPhone = normalizeIndianPhone(values.phone);
    const summaryText = [
      `Ref: ${leadId}`,
      `Name: ${values.name.trim()}`,
      `Phone: +91 ${cleanPhone}`,
      `Business: ${values.businessType}`,
      `Budget: ${values.budgetRange ?? "Not specified"}`,
      `Requirement: ${values.details.trim()}`,
    ].join("\n");

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    let submittedToBackend = false;

    try {
      const fb = await import("@/lib/firebase");
      if (fb.isFirebaseConfigured()) {
        await fb.createFirestoreLead({
          leadRef: leadId,
          name: values.name.trim(),
          phone: `+91 ${cleanPhone}`,
          businessType: values.businessType,
          budgetRange: values.budgetRange ?? "Not specified",
          details: values.details.trim(),
          source: "website-form",
        });
        submittedToBackend = true;
      }
    } catch {
      // Fall back to external endpoint or WhatsApp handoff if Firestore write is blocked
    }

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            id: leadId,
            name: values.name.trim(),
            phone: `+91 ${cleanPhone}`,
            businessType: values.businessType,
            budgetRange: values.budgetRange ?? "Not specified",
            details: values.details.trim(),
            turnstileToken: values.turnstileToken || undefined,
          }),
        });
        if (!res.ok) {
          throw new Error("Form endpoint returned an error");
        }
        submittedToBackend = true;
      } catch {
        if (!submittedToBackend) {
          setServerError(
            "Could not reach the form server right now. Please tap WhatsApp below or call +91 98348 56749."
          );
          return;
        }
      }
    }

    try {
      sessionStorage.setItem("setu_last_enquiry_ts", String(Date.now()));
    } catch {
      // Ignore storage errors
    }

    const whatsappUrl = buildWhatsAppUrl(
      siteConfig.contact.whatsappNumber,
      `Hello Setu Solution, I would like to book a demo.\n${summaryText}`
    );

    setSuccessState({
      message: submittedToBackend
        ? `Enquiry received (${leadId}). Rishabh or Aditya will reach out within 1 business day.`
        : `Enquiry prepared (${leadId}). Tap "Continue on WhatsApp" below to send these details straight to Rishabh & Aditya.`,
      whatsappUrl,
      summaryText,
    });
    reset();
  };

  if (successState) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="border-success/30 bg-success-subtle text-text rounded-[var(--radius-lg)] border p-6 focus:outline-none"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 aria-hidden="true" className="text-success mt-0.5 h-6 w-6 shrink-0" />
          <div className="space-y-3">
            <h3 className="text-text text-lg font-semibold">Demo enquiry ready</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{successState.message}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="md">
                <a href={successState.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Continue on WhatsApp
                </a>
              </Button>
              {successState.summaryText && (
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(successState.summaryText);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    } catch {
                      // Clipboard blocked
                    }
                  }}
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="text-success h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-4 w-4" />
                      Copy details
                    </>
                  )}
                </Button>
              )}
              <Button type="button" variant="ghost" size="md" onClick={() => setSuccessState(null)}>
                New enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      noValidate
      className="space-y-4"
      aria-describedby={serverError ? "lead-form-server-error" : undefined}
    >
      {/* Honeypot field — hidden from humans & screen readers */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      {serverError && (
        <div
          id="lead-form-server-error"
          role="alert"
          aria-live="polite"
          className="border-danger/30 bg-danger-subtle text-danger rounded-[var(--radius-md)] border px-4 py-3 text-sm"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="lead-name" className="text-text block text-sm font-medium">
            Your Name <span className="text-accent-ink">*</span>
          </label>
          <Input
            id="lead-name"
            placeholder="e.g. Rajesh Deshmukh"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "lead-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="lead-name-error" role="alert" aria-live="polite" className="text-danger text-sm">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="lead-phone" className="text-text block text-sm font-medium">
            Mobile / WhatsApp (India) <span className="text-accent-ink">*</span>
          </label>
          <div
            className={`bg-surface flex h-12 w-full items-center overflow-hidden rounded-[var(--radius-md)] border transition-colors focus-within:border-[#ff7a00] focus-within:ring-2 focus-within:ring-[#ff7a00]/25 ${
              errors.phone
                ? "border-danger focus-within:border-danger focus-within:ring-danger/25"
                : "border-border-strong"
            }`}
          >
            <span className="border-border-strong bg-surface-muted text-text-secondary flex h-full shrink-0 items-center border-r px-3.5 text-base font-medium select-none">
              +91
            </span>
            <input
              id="lead-phone"
              type="tel"
              inputMode="tel"
              placeholder="98XXX XXXXX"
              autoComplete="tel-national"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "lead-phone-error" : undefined}
              className="text-text placeholder:text-text-muted h-full w-full min-w-0 bg-transparent px-3.5 text-base focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              {...register("phone")}
            />
          </div>
          {errors.phone && (
            <p
              id="lead-phone-error"
              role="alert"
              aria-live="polite"
              className="text-danger text-sm"
            >
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="lead-business-type" className="text-text block text-sm font-medium">
            Business Type <span className="text-accent-ink">*</span>
          </label>
          <Controller
            control={control}
            name="businessType"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger
                  id="lead-business-type"
                  aria-invalid={Boolean(errors.businessType)}
                  aria-describedby={errors.businessType ? "lead-business-error" : undefined}
                >
                  <SelectValue placeholder="Select…" />
                </SelectTrigger>
                <SelectContent>
                  {BUSINESS_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.businessType && (
            <p
              id="lead-business-error"
              role="alert"
              aria-live="polite"
              className="text-danger text-sm"
            >
              {errors.businessType.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="lead-budget" className="text-text block text-sm font-medium">
            Estimated Budget <span className="text-text-muted font-normal">(optional)</span>
          </label>
          <Controller
            control={control}
            name="budgetRange"
            render={({ field }) => (
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger
                  id="lead-budget"
                  aria-invalid={Boolean(errors.budgetRange)}
                  aria-describedby={errors.budgetRange ? "lead-budget-error" : undefined}
                >
                  <SelectValue placeholder="Select…" />
                </SelectTrigger>
                <SelectContent>
                  {BUDGET_RANGE_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.budgetRange && (
            <p
              id="lead-budget-error"
              role="alert"
              aria-live="polite"
              className="text-danger text-sm"
            >
              {errors.budgetRange.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="lead-details" className="text-text block text-sm font-medium">
          What do you want to streamline? <span className="text-accent-ink">*</span>
        </label>
        <Textarea
          id="lead-details"
          placeholder="Tell us about your team size, current Excel/WhatsApp bottlenecks, or features you need (e.g. Solar site survey + DCR/WCR tracking, fee ledger, clinic queue)..."
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "lead-details-error" : undefined}
          {...register("details")}
        />
        {errors.details && (
          <p
            id="lead-details-error"
            role="alert"
            aria-live="polite"
            className="text-danger text-sm"
          >
            {errors.details.message}
          </p>
        )}
      </div>

      <TurnstileWidget onVerify={handleTurnstileVerify} />

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={isSubmitting} className="h-12 w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Preparing enquiry...
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="h-4 w-4" />
              {submitLabel}
            </>
          )}
        </Button>
        <p className="text-text-muted text-sm">
          Direct to{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-text-secondary hover:text-accent-strong font-medium underline underline-offset-4"
          >
            {siteConfig.contact.email}
          </a>{" "}
          &amp;{" "}
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-accent-strong font-medium underline underline-offset-4"
          >
            WhatsApp
          </a>
          .
        </p>
      </div>
    </form>
  );
}
