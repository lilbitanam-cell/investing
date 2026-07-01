"use client";

import { stats } from "@/data/investments";
import AnimatedCounter from "./AnimatedCounter";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32" id="stats">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #C9A14A 0.5px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Investment Performance"
          subtitle="Proven results across our global hospitality portfolio, delivering consistent value to our investors worldwide."
        />

        <ScrollReveal>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 md:p-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
              {stats.map((stat, i) => (
                <div
                  key={stat.id}
                  className={`${
                    i < stats.length - 1
                      ? "border-b border-white/[0.06] pb-8 md:border-b-0 md:border-r md:pb-0 lg:border-r"
                      : ""
                  }`}
                >
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-[10px] uppercase tracking-widest text-white/20">
              *All figures are mock/demo data for frontend presentation only. Past performance
              does not guarantee future results.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
