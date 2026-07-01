"use client";

import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={`mb-16 md:mb-20 ${align === "center" ? "text-center" : "text-left"}`}>
      <div
        className={`mb-4 flex items-center gap-3 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="block h-px w-8 bg-[#C9A14A]" />
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A14A]">
          Meridian Capital
        </span>
        <span className="block h-px w-8 bg-[#C9A14A]" />
      </div>
      <h2
        className={`font-serif text-3xl leading-tight md:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-white"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${
            light ? "text-white/60" : "text-white/50"
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
