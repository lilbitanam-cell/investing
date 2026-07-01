"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, MapPin, TrendingUp, Star } from "lucide-react";
import type { Investment } from "@/data/investments";

interface InvestmentCardProps {
  investment: Investment;
  index: number;
}

export default function InvestmentCard({ investment, index }: InvestmentCardProps) {
  const statusColors = {
    "Investment Open": "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    "Fully Funded": "border-blue-500/30 bg-blue-500/10 text-blue-400",
    "Coming Soon": "border-amber-500/30 bg-amber-500/10 text-amber-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="group overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-500 hover:border-[#C9A14A]/20 hover:bg-white/[0.04] hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={investment.image}
          alt={`${investment.title} in ${investment.location}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08111F] via-[#08111F]/20 to-transparent" />

        {/* Status Badge */}
        <span
          className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${statusColors[investment.status]}`}
        >
          {investment.status}
        </span>

        {/* Category Badge */}
        <span className="absolute top-4 right-4 rounded-full bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/70 backdrop-blur-sm">
          {investment.category}
        </span>

        {/* Location */}
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs text-white/70">
          <MapPin className="h-3 w-3" />
          {investment.location}, {investment.country}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-xl text-white group-hover:text-[#C9A14A] transition-colors duration-300">
          {investment.title}
        </h3>

        {/* Investment Metrics Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg bg-white/[0.03] p-3">
            <p className="text-[10px] uppercase tracking-wider text-white/35">Investment</p>
            <p className="mt-0.5 text-sm font-semibold text-white">{investment.investmentRequired}</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-3">
            <p className="text-[10px] uppercase tracking-wider text-white/35">Projected ROI</p>
            <p className="mt-0.5 text-sm font-semibold text-[#C9A14A]">{investment.projectedROI}</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-3">
            <p className="text-[10px] uppercase tracking-wider text-white/35">Passive Income</p>
            <p className="mt-0.5 text-sm font-semibold text-white">{investment.passiveIncome}</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-3">
            <p className="text-[10px] uppercase tracking-wider text-white/35">Occupancy</p>
            <p className="mt-0.5 text-sm font-semibold text-emerald-400">{investment.occupancy}</p>
          </div>
        </div>

        {/* Investment Score */}
        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-[#C9A14A] text-[#C9A14A]" />
            <span className="text-sm font-semibold text-white">{investment.investmentScore}</span>
            <span className="text-xs text-white/30">Investment Score</span>
          </div>
          <button className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9A14A] transition-all duration-300 group-hover:gap-2.5">
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
