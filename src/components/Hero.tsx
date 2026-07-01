"use client";

import { useRef, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Play, Check } from "lucide-react";
import Image from "next/image";
import GlassCard from "./GlassCard";

const trustBadges = [
  "Up to 10% Annual ROI*",
  "Fractional Ownership",
  "Global Hospitality Investments",
  "Passive Income",
  "Premium Commercial Ventures",
];

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] as any },
  },
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // GSAP text reveal for premium feel
  useEffect(() => {
    let ctx: ReturnType<typeof import("gsap").gsap.context> | undefined;
    const initGSAP = async () => {
      const { gsap } = await import("gsap");
      if (containerRef.current) {
        ctx = gsap.context(() => {
          gsap.fromTo(
            ".hero-title-word",
            { y: 80, opacity: 0, rotateX: 40 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 1.2,
              ease: "power3.out",
              stagger: 0.12,
              delay: 0.5,
            }
          );
        }, containerRef);
      }
    };
    initGSAP();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden"
      id="hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
          alt="Luxury resort infinity pool overlooking the ocean at sunset"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08111F]/95 via-[#08111F]/80 to-[#08111F]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08111F] via-transparent to-[#08111F]/40" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#08111F] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <motion.div
            className="lg:col-span-7"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C9A14A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A14A]">
                Global Hospitality Investment Platform
              </span>
            </motion.div>

            {/* Headline with GSAP word reveal */}
            <div className="mb-6 overflow-hidden">
              <h1 className="font-serif text-5xl font-normal leading-[1.1] text-white md:text-6xl lg:text-7xl xl:text-8xl">
                <span className="hero-title-word inline-block">Invest</span>{" "}
                <span className="hero-title-word inline-block text-[#C9A14A]">Beyond</span>{" "}
                <span className="hero-title-word inline-block">Borders</span>
              </h1>
            </div>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mb-8 max-w-xl text-base leading-relaxed text-white/60 md:text-lg"
            >
              Own a share in the world&apos;s most exclusive hospitality and commercial businesses
              while earning up to 10% annual ROI through diversified global investments.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="mb-10 flex flex-wrap gap-4">
              <a
                href="#investments"
                className="group flex items-center gap-2 rounded-lg bg-[#C9A14A] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#08111F] transition-all duration-300 hover:bg-[#D4AF5A] hover:shadow-[0_0_30px_rgba(201,161,74,0.3)]"
              >
                Explore Investments
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-lg border border-[#C9A14A]/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#C9A14A] transition-all duration-300 hover:border-[#C9A14A]/70 hover:bg-[#C9A14A]/10"
              >
                Become an Investor
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-white/50 transition-colors duration-300 hover:text-white"
              >
                <Play className="h-4 w-4 text-[#C9A14A]" />
                Book Private Consultation
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="flex items-center gap-2 text-xs font-medium text-white/40"
                >
                  <Check className="h-3.5 w-3.5 text-[#C9A14A]" />
                  {badge}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Floating Investment Card */}
          <motion.div
            className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-end"
            initial={{ opacity: 0, x: 60, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <GlassCard className="w-[340px] overflow-hidden p-0">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80"
                    alt="Luxury Beach Resort in Bali"
                    fill
                    className="object-cover"
                    sizes="340px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08111F] via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                    Investment Open
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-white">Luxury Beach Resort</h3>
                  <p className="mt-0.5 text-xs text-white/40">Bali, Indonesia</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-white/[0.04] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        Expected ROI
                      </p>
                      <p className="mt-1 font-serif text-lg text-[#C9A14A]">Up to 10%</p>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        Min. Investment
                      </p>
                      <p className="mt-1 font-serif text-lg text-white">$25,000</p>
                    </div>
                  </div>
                  <button className="mt-4 w-full rounded-lg border border-[#C9A14A]/30 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A14A] transition-all duration-300 hover:bg-[#C9A14A]/10">
                    View Details
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
