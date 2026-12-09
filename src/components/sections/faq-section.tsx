import { JsonLd } from "@/components/layout/json-ld";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { homeFaqs } from "@/data/faqs";
import { faqPageJsonLd } from "@/lib/jsonld";

export function FaqSection() {
  return (
    <section className="border-border border-b py-16 sm:py-20">
      <JsonLd data={faqPageJsonLd(homeFaqs)} />
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-3 lg:col-span-5">
            <p className="text-accent-ink font-mono text-xs font-semibold tracking-wider uppercase">
              Questions & Answers
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Clear answers before we write a single line of code.
            </h2>
            <p className="text-text-secondary text-base">
              Practical details on pricing structure, timelines, on-site training in Nagpur, and
              data ownership.
            </p>
          </Reveal>

          <div className="border-border bg-surface rounded-[var(--radius-xl)] border px-6 py-2 lg:col-span-7">
            <Accordion type="single" collapsible className="w-full">
              {homeFaqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
