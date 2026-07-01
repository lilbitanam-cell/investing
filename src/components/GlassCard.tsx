"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]",
        hover && "transition-all duration-500 hover:border-[#C9A14A]/20 hover:bg-white/[0.05] hover:shadow-[0_12px_48px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}
