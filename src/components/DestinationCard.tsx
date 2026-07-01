"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { TrendingUp, ArrowRight } from "lucide-react";
import type { Destination } from "@/data/investments";

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export default function DestinationCard({ destination, index }: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
      className="group relative h-[420px] overflow-hidden rounded-2xl cursor-pointer"
    >
      {/* Background Image */}
      <Image
        src={destination.image}
        alt={`${destination.name} investment destination`}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08111F] via-[#08111F]/40 to-transparent" />
      <div className="absolute inset-0 border border-white/[0.08] rounded-2xl transition-all duration-500 group-hover:border-[#C9A14A]/30" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        {/* Growth Badge */}
        <div className="mb-3 flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-semibold text-emerald-400">
            {destination.hospitalityGrowth} Growth
          </span>
        </div>

        <h3 className="font-serif text-3xl text-white">{destination.name}</h3>
        <p className="mt-1 text-sm text-white/50">{destination.country}</p>

        {/* Investment Info */}
        <div className="mt-4 flex items-center gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/30">Volume</p>
            <p className="text-sm font-semibold text-[#C9A14A]">{destination.investmentVolume}</p>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/30">Outlook</p>
            <p className="text-sm font-semibold text-white">{destination.investmentOutlook}</p>
          </div>
        </div>

        {/* Sectors */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {destination.featuredSectors.map((sector) => (
            <span
              key={sector}
              className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/50"
            >
              {sector}
            </span>
          ))}
        </div>

        {/* Hover CTA */}
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A14A] opacity-0 transition-all duration-300 group-hover:opacity-100">
          Explore Investments
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.div>
  );
}
