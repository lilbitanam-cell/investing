"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Quote, MapPin } from "lucide-react";
import type { Testimonial } from "@/data/investments";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
      className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-500 hover:border-[#C9A14A]/15 hover:bg-white/[0.04]"
    >
      {/* Quote Icon */}
      <Quote className="mb-4 h-8 w-8 text-[#C9A14A]/30" />

      {/* Story */}
      <p className="mb-6 text-sm leading-relaxed text-white/50">
        &ldquo;{testimonial.story}&rdquo;
      </p>

      {/* Passive Income Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-[#C9A14A]/20 bg-[#C9A14A]/5 px-3 py-1.5">
        <span className="text-[10px] uppercase tracking-wider text-white/40">
          Passive Income Achieved
        </span>
        <span className="font-serif text-sm font-semibold text-[#C9A14A]">
          {testimonial.passiveIncome}
        </span>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-4 border-t border-white/[0.06] pt-5">
        <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/[0.1]">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">{testimonial.name}</h4>
          <p className="text-xs text-white/40">{testimonial.role}</p>
          <div className="mt-0.5 flex items-center gap-1 text-xs text-white/30">
            <MapPin className="h-2.5 w-2.5" />
            {testimonial.country}
            <span className="mx-1 text-white/10">•</span>
            <span className="text-[#C9A14A]/60">{testimonial.investmentType}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
