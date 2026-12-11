"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/layout/json-ld";
import { homeFaqs } from "@/data/faqs";
import { faqPageJsonLd } from "@/lib/jsonld";

export function FaqSection() {
  return (
    <div id="faq" className="border-border/80 border-t bg-[#fffaf3] py-14 sm:py-16">
      <JsonLd data={faqPageJsonLd(homeFaqs)} />
      <div className="container-page space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-text-secondary inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.14em] uppercase">
            <span aria-hidden="true" className="h-0.5 w-5 bg-[#ff7a00]" />
            Common Queries
          </p>
          <h2 className="text-text text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary text-sm leading-relaxed sm:text-base">
            Straightforward answers about our engineering process, custom software costs, timelines,
            and specialized Solar CRM solutions in Nagpur.
          </p>
        </div>

        <AccordionPrimitive.Root
          type="single"
          collapsible
          defaultValue="faq-0"
          className="space-y-3.5"
        >
          {homeFaqs.map((faq, index) => (
            <AccordionPrimitive.Item
              key={faq.question}
              value={`faq-${index}`}
              className="rounded-2xl border border-[#e5e7eb] bg-white transition-all data-[state=open]:border-[#ff7a00]/45 data-[state=open]:shadow-[0_10px_28px_-14px_rgba(255,122,0,0.28)]"
            >
              <AccordionPrimitive.Header className="flex">
                <AccordionPrimitive.Trigger className="group text-text flex flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold transition-colors sm:px-6 sm:py-5 sm:text-base">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-[#4b5563] transition-all duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:bg-[#ff7a00] group-data-[state=open]:text-white"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>

              <AccordionPrimitive.Content className="text-text-secondary data-[state=closed]:animate-out data-[state=open]:animate-in overflow-hidden text-sm">
                <div className="px-5 pt-0 pb-5 leading-relaxed sm:px-6 sm:pb-6">
                  {faq.answer}
                </div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </div>
  );
}
