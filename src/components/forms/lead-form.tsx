"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { submitLeadAction } from "@/components/forms/actions";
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
  type LeadFormInput,
} from "@/lib/validators";

interface LeadFormProps {
  defaultBusinessType?: (typeof BUSINESS_TYPE_OPTIONS)[number];
}

export function LeadForm({ defaultBusinessType }: LeadFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [successState, setSuccessState] = React.useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const successRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    setError,
    setFocus,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      businessType: defaultBusinessType ?? "Solar EPC",
      budgetRange: "₹25k–50k",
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

  const onInvalid = () => {
    const firstKey = (["name", "phone", "businessType", "budgetRange", "details"] as const).find(
      (k) => Boolean(errors[k])
    );
    if (firstKey && firstKey !== "businessType" && firstKey !== "budgetRange") {
      setFocus(firstKey);
    }
  };

  const onSubmit = async (values: LeadFormInput) => {
    setServerError(null);
    const res = await submitLeadAction(values);

    if (!res.ok) {
      setServerError(res.message);
      if (res.fieldErrors) {
        for (const [key, msg] of Object.entries(res.fieldErrors)) {
          if (msg) {
            setError(key as keyof LeadFormInput, { message: msg });
          }
        }
      }
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(
      siteConfig.contact.whatsappNumber,
      res.whatsappText ?? siteConfig.contact.defaultWhatsappMessage
    );

    setSuccessState({
      message: res.message,
      whatsappUrl,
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
            <h3 className="text-text text-lg font-semibold">Demo request received</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{successState.message}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="md">
                <a href={successState.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Continue on WhatsApp
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => setSuccessState(null)}
              >
                Send another enquiry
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
            <p id="lead-name-error" role="alert" className="text-danger text-xs">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="lead-phone" className="text-text block text-sm font-medium">
            Mobile / WhatsApp (India) <span className="text-accent-ink">*</span>
          </label>
          <Input
            id="lead-phone"
            type="tel"
            inputMode="tel"
            placeholder="+91 98XXX XXXXX"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="lead-phone-error" role="alert" className="text-danger text-xs">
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
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="lead-business-type"
                  aria-invalid={Boolean(errors.businessType)}
                  aria-describedby={errors.businessType ? "lead-business-error" : undefined}
                >
                  <SelectValue placeholder="Select your industry" />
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
            <p id="lead-business-error" role="alert" className="text-danger text-xs">
              {errors.businessType.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="lead-budget" className="text-text block text-sm font-medium">
            Estimated Budget <span className="text-accent-ink">*</span>
          </label>
          <Controller
            control={control}
            name="budgetRange"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="lead-budget"
                  aria-invalid={Boolean(errors.budgetRange)}
                  aria-describedby={errors.budgetRange ? "lead-budget-error" : undefined}
                >
                  <SelectValue placeholder="Select budget range" />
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
            <p id="lead-budget-error" role="alert" className="text-danger text-xs">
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
          <p id="lead-details-error" role="alert" className="text-danger text-xs">
            {errors.details.message}
          </p>
        )}
      </div>

      <TurnstileWidget onVerify={handleTurnstileVerify} />

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending enquiry...
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="h-4 w-4" />
              Book a free demo
            </>
          )}
        </Button>
        <p className="text-text-muted text-xs">
          No spam. Sent directly to{" "}
          <span className="text-text-secondary font-medium">{siteConfig.contact.email}</span>.
        </p>
      </div>
    </form>
  );
}
