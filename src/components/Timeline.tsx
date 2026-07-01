"use client";

import { motion } from "motion/react";
import {
  Search,
  Target,
  Wallet,
  BarChart3,
  TrendingUp,
  Layers,
} from "lucide-react";
import { timelineSteps } from "@/data/investments";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const iconMap: Record<string, React.ElementType> = {
  Search,
  Target,
  Wallet,
  BarChart3,
  TrendingUp,
  Layers,
};

export default function Timeline() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32" id="process">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Your Investment Journey"
          subtitle="A transparent, streamlined process designed to make global hospitality investing accessible and rewarding."
        />

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/30 to-transparent" />

            <div className="grid grid-cols-6 gap-4">
              {timelineSteps.map((step, index) => {
                const Icon = iconMap[step.icon] || Search;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.12,
                      ease: [0.25, 0.4, 0.25, 1],
                    }}
                    className="group relative text-center"
                  >
                    {/* Step Circle */}
                    <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                      <div className="absolute inset-0 rounded-full border border-white/[0.08] bg-white/[0.02] transition-all duration-500 group-hover:border-[#C9A14A]/30 group-hover:bg-[#C9A14A]/5" />
                      <Icon className="h-8 w-8 text-[#C9A14A]/70 transition-colors duration-300 group-hover:text-[#C9A14A]" />
                      <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#C9A14A] text-[10px] font-bold text-[#08111F]">
                        {step.step}
                      </span>
                    </div>

                    <h3 className="mb-2 font-serif text-lg text-white">{step.title}</h3>
                    <p className="text-xs leading-relaxed text-white/40">{step.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden">
          <div className="relative pl-8">
            {/* Vertical Line */}
            <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9A14A]/40 via-[#C9A14A]/20 to-transparent" />

            <div className="space-y-10">
              {timelineSteps.map((step, index) => {
                const Icon = iconMap[step.icon] || Search;
                return (
                  <ScrollReveal key={step.id} delay={index * 0.1}>
                    <div className="relative">
                      {/* Dot */}
                      <div className="absolute -left-8 top-1 flex h-6 w-6 items-center justify-center">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C9A14A] text-[10px] font-bold text-[#08111F]">
                          {step.step}
                        </span>
                      </div>

                      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className="h-5 w-5 text-[#C9A14A]" />
                          <h3 className="font-serif text-lg text-white">{step.title}</h3>
                        </div>
                        <p className="text-sm leading-relaxed text-white/40">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
