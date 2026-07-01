"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/investments";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function FAQ() {
  return (
    <section className="relative py-24 md:py-32" id="faq">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about investing in global hospitality assets through our platform."
        />

        <ScrollReveal>
          <Accordion className="space-y-3">
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-6 transition-all duration-300 data-[state=open]:border-[#C9A14A]/20 data-[state=open]:bg-white/[0.04]"
              >
                <AccordionTrigger className="py-5 text-left font-serif text-base text-white hover:text-[#C9A14A] hover:no-underline transition-colors duration-300 [&[data-state=open]]:text-[#C9A14A]">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-white/50">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
