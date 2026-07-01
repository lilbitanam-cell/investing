"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { mapLocations } from "@/data/investments";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function WorldMap() {
  const [activeLocation, setActiveLocation] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden py-24 md:py-32" id="map">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Global Investment Presence"
          subtitle="Strategic hospitality investments across the world's most dynamic tourism markets, carefully selected for maximum growth potential."
        />

        <ScrollReveal>
          <div className="relative mx-auto max-w-5xl">
            {/* Simplified SVG World Map */}
            <svg
              viewBox="0 0 100 60"
              className="w-full opacity-20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Simplified continent outlines */}
              {/* Europe */}
              <path
                d="M45 15 L48 12 L52 13 L53 16 L50 20 L46 19 Z"
                stroke="#C9A14A"
                strokeWidth="0.2"
                fill="#C9A14A"
                fillOpacity="0.05"
              />
              {/* Africa */}
              <path
                d="M46 22 L52 22 L54 30 L52 38 L48 40 L44 35 L43 28 Z"
                stroke="#C9A14A"
                strokeWidth="0.2"
                fill="#C9A14A"
                fillOpacity="0.05"
              />
              {/* Asia */}
              <path
                d="M55 10 L80 8 L85 15 L82 25 L75 30 L68 28 L60 25 L55 18 Z"
                stroke="#C9A14A"
                strokeWidth="0.2"
                fill="#C9A14A"
                fillOpacity="0.08"
              />
              {/* Southeast Asia & Indonesia */}
              <path
                d="M70 32 L80 32 L82 38 L78 42 L72 40 L68 36 Z"
                stroke="#C9A14A"
                strokeWidth="0.2"
                fill="#C9A14A"
                fillOpacity="0.08"
              />
              {/* Americas */}
              <path
                d="M10 8 L25 5 L28 15 L25 25 L22 35 L18 42 L15 35 L12 25 L8 18 Z"
                stroke="#C9A14A"
                strokeWidth="0.2"
                fill="#C9A14A"
                fillOpacity="0.03"
              />
              {/* Australia */}
              <path
                d="M78 45 L88 43 L90 48 L86 52 L80 50 Z"
                stroke="#C9A14A"
                strokeWidth="0.2"
                fill="#C9A14A"
                fillOpacity="0.03"
              />

              {/* Grid lines for financial aesthetic */}
              {[...Array(11)].map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1="0"
                  y1={i * 6}
                  x2="100"
                  y2={i * 6}
                  stroke="#C9A14A"
                  strokeWidth="0.05"
                  strokeOpacity="0.3"
                />
              ))}
              {[...Array(21)].map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 5}
                  y1="0"
                  x2={i * 5}
                  y2="60"
                  stroke="#C9A14A"
                  strokeWidth="0.05"
                  strokeOpacity="0.3"
                />
              ))}
            </svg>

            {/* Location Markers */}
            {mapLocations.map((loc) => (
              <div
                key={loc.id}
                className="absolute"
                style={{
                  left: `${loc.x}%`,
                  top: `${loc.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <button
                  onMouseEnter={() => setActiveLocation(loc.id)}
                  onMouseLeave={() => setActiveLocation(null)}
                  onClick={() =>
                    setActiveLocation(activeLocation === loc.id ? null : loc.id)
                  }
                  className="group relative"
                  aria-label={`View investment details for ${loc.name}`}
                >
                  {/* Pulse ring */}
                  <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-[#C9A14A]/20" />
                  <span className="relative block h-3 w-3 rounded-full border-2 border-[#C9A14A] bg-[#C9A14A]/40 shadow-[0_0_12px_rgba(201,161,74,0.4)] transition-all duration-300 group-hover:scale-150 group-hover:bg-[#C9A14A]" />

                  {/* Label */}
                  <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-widest text-[#C9A14A]/70">
                    {loc.name}
                  </span>
                </button>

                {/* Tooltip Card */}
                <AnimatePresence>
                  {activeLocation === loc.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 bottom-full mb-4 -translate-x-1/2 z-20 w-56 rounded-xl border border-white/[0.08] bg-[#0D1829]/95 p-4 shadow-2xl backdrop-blur-xl"
                    >
                      <h4 className="font-serif text-base text-white">{loc.name}</h4>
                      <div className="mt-3 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-white/40">Investment Volume</span>
                          <span className="font-semibold text-[#C9A14A]">
                            {loc.investmentVolume}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-white/40">Projected ROI</span>
                          <span className="font-semibold text-white">
                            {loc.projectedROI}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-white/40">Tourism Growth</span>
                          <span className="font-semibold text-emerald-400">
                            {loc.tourismGrowth}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 border-t border-white/[0.06] pt-3">
                        <p className="text-[10px] uppercase tracking-wider text-white/30">
                          Featured Businesses
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {loc.featuredBusinesses.map((biz) => (
                            <span
                              key={biz}
                              className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[9px] text-white/50"
                            >
                              {biz}
                            </span>
                          ))}
                        </div>
                      </div>
                      {/* Arrow */}
                      <div className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#0D1829]/95" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Connection Lines */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 60"
              preserveAspectRatio="none"
            >
              {mapLocations.slice(0, -1).map((loc, i) => {
                const next = mapLocations[i + 1];
                return (
                  <line
                    key={`line-${i}`}
                    x1={loc.x}
                    y1={loc.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="#C9A14A"
                    strokeWidth="0.15"
                    strokeOpacity="0.2"
                    strokeDasharray="1,1"
                  />
                );
              })}
            </svg>
          </div>
        </ScrollReveal>

        {/* Bottom Stats Row */}
        <ScrollReveal delay={0.3}>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-5">
            {mapLocations.map((loc) => (
              <div
                key={loc.id}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-center transition-all duration-300 hover:border-[#C9A14A]/20"
              >
                <p className="font-serif text-lg text-[#C9A14A]">{loc.investmentVolume}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/40">
                  {loc.name}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
