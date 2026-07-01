"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion, useMotionValue, useTransform, animate } from "motion/react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  label,
  duration = 2,
}: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value >= 1000) {
      return latest.toLocaleString("en-US", { maximumFractionDigits: 0 });
    }
    return latest.toFixed(value % 1 !== 0 ? 1 : 0);
  });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration,
        ease: [0.25, 0.4, 0.25, 1],
      });

      const unsubscribe = rounded.on("change", (v) => setDisplayValue(v));

      return () => {
        controls.stop();
        unsubscribe();
      };
    }
  }, [isInView, value, duration, count, rounded]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-4xl md:text-5xl lg:text-6xl text-white">
        <span className="text-[#C9A14A]">{prefix}</span>
        {displayValue}
        <span className="text-[#C9A14A]">{suffix}</span>
      </div>
      <p className="mt-3 text-sm uppercase tracking-[0.2em] text-white/50">{label}</p>
    </div>
  );
}
