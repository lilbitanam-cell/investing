"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorldMap from "@/components/WorldMap";
import InvestmentCard from "@/components/InvestmentCard";
import DestinationCard from "@/components/DestinationCard";
import StatsSection from "@/components/StatsSection";
import Timeline from "@/components/Timeline";
import TestimonialCard from "@/components/TestimonialCard";
import BlogCard from "@/components/BlogCard";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

import { investments, destinations, testimonials, blogPosts, features } from "@/data/investments";
import * as LucideIcons from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08111F] text-white selection:bg-[#C9A14A]/30">
      <Navbar />
      <Hero />

      <WorldMap />

      {/* Featured Investments */}
      <section className="py-24 md:py-32" id="investments">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Exclusive Opportunities"
            subtitle="Explore our curated portfolio of high-yield hospitality and commercial assets currently open for investment."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {investments.map((inv, index) => (
              <InvestmentCard key={inv.id} investment={inv} index={index} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <button className="rounded-lg border border-[#C9A14A]/40 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#C9A14A] transition-all duration-300 hover:bg-[#C9A14A]/10">
              View All Investments
            </button>
          </div>
        </div>
      </section>

      {/* Why Invest With Us */}
      <section className="relative overflow-hidden py-24 md:py-32" id="why-invest">
        <div className="absolute inset-0 bg-[#0A1424]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="The Meridian Advantage"
            subtitle="Why thousands of global investors trust us with their hospitality portfolios."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = (LucideIcons as any)[feature.icon] || LucideIcons.CheckCircle;
              return (
                <ScrollReveal key={feature.id} delay={index * 0.1}>
                  <div className="group rounded-2xl border border-white/[0.06] bg-[#08111F] p-8 transition-all duration-300 hover:border-[#C9A14A]/20 hover:bg-white/[0.02]">
                    <Icon className="mb-6 h-10 w-10 text-[#C9A14A]" />
                    <h3 className="mb-3 font-serif text-lg text-white">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-white/50">{feature.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <Timeline />
      <StatsSection />

      {/* Featured Destinations */}
      <section className="py-24 md:py-32" id="destinations">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Strategic Destinations"
            subtitle="Investing in the world's most resilient and high-growth tourism markets."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {destinations.map((dest, index) => (
              <DestinationCard key={dest.id} destination={dest} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 md:py-32" id="testimonials">
        <div className="absolute inset-0 bg-[#0A1424]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Investor Success Stories"
            subtitle="Hear from our global community of investors building wealth through fractional hospitality ownership."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((test, index) => (
              <TestimonialCard key={test.id} testimonial={test} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Insights */}
      <section className="py-24 md:py-32" id="insights">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Market Insights"
            subtitle="Expert analysis and trends from the global hospitality investment landscape."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <CTASection />
      <Footer />
    </main>
  );
}
