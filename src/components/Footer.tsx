"use client";

import { useForm } from "react-hook-form";
import { ArrowRight, Globe, MessageCircle, Share2, Mail } from "lucide-react";
import { navLinks } from "@/data/investments";

export default function Footer() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log("Newsletter subscription:", data);
    // UI only
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#050A14] pt-20">
      <div className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C9A14A]/30 bg-[#C9A14A]/10">
                <span className="font-serif text-xl font-bold text-[#C9A14A]">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-semibold tracking-wide text-white">
                  MERIDIAN
                </span>
                <span className="-mt-1 text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A14A]">
                  Capital
                </span>
              </div>
            </a>
            <p className="mb-8 max-w-md text-sm leading-relaxed text-white/50">
              The premier global platform for fractional investments in luxury hospitality
              and premium commercial businesses. Build wealth beyond borders.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex max-w-md items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.02] p-1.5 focus-within:border-[#C9A14A]/40 focus-within:bg-white/[0.05]"
            >
              <div className="flex flex-1 items-center gap-2 pl-3">
                <Mail className="h-4 w-4 text-white/30" />
                <input
                  {...register("email")}
                  type="email"
                  placeholder="Subscribe to market insights"
                  className="w-full bg-transparent text-sm text-white placeholder-white/30 outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center rounded-md bg-[#C9A14A] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#08111F] transition-colors hover:bg-[#D4AF5A]"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 font-serif text-lg text-white">Company</h4>
            <ul className="space-y-4">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-[#C9A14A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="mb-6 font-serif text-lg text-white">Connect</h4>
            <ul className="space-y-4 mb-8">
              <li>
                <a
                  href="#contact"
                  className="text-sm text-white/50 transition-colors hover:text-[#C9A14A]"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-white/50 transition-colors hover:text-[#C9A14A]"
                >
                  Investor Login
                </a>
              </li>
            </ul>
            <div className="flex gap-4">
              <a href="#" className="text-white/40 hover:text-[#C9A14A] transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-[#C9A14A] transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-[#C9A14A] transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06] bg-[#02050A] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row lg:px-8">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Meridian Capital Platform. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
