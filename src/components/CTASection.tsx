"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32" id="contact">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80"
          alt="Luxury hotel architecture with elegant interiors"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#08111F]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08111F] via-[#08111F]/80 to-[#08111F]" />
      </div>

      {/* Decorative border */}
      <div className="absolute inset-4 rounded-2xl border border-[#C9A14A]/10 md:inset-8" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C9A14A]" />
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A14A]">
              Start Your Journey
            </span>
            <span className="h-px w-10 bg-[#C9A14A]" />
          </div>

          <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight text-white md:text-4xl lg:text-5xl xl:text-6xl">
            Build Wealth Through Global{" "}
            <span className="text-[#C9A14A]">Hospitality Investments</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/50 md:text-lg">
            Join 15,000+ investors who are building passive income through premium hospitality
            and commercial assets worldwide.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#investments"
              className="group flex items-center gap-2 rounded-lg bg-[#C9A14A] px-8 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-[#08111F] transition-all duration-300 hover:bg-[#D4AF5A] hover:shadow-[0_0_40px_rgba(201,161,74,0.3)]"
            >
              Explore Investments
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-[#C9A14A]/40 px-8 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-[#C9A14A] transition-all duration-300 hover:border-[#C9A14A]/70 hover:bg-[#C9A14A]/10"
            >
              Book Consultation
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-6 py-4 text-sm font-medium text-white/50 transition-colors duration-300 hover:text-white"
            >
              Become an Investor
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
