"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/investments";

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all duration-500 hover:border-[#C9A14A]/15 hover:bg-white/[0.04]"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08111F] to-transparent" />

        {/* Category Badge */}
        <span className="absolute top-4 left-4 rounded-full border border-[#C9A14A]/30 bg-[#C9A14A]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#C9A14A]">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-3 flex items-center gap-3 text-xs text-white/30">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>

        <h3 className="mb-3 font-serif text-xl leading-tight text-white transition-colors duration-300 group-hover:text-[#C9A14A]">
          {post.title}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-white/40 line-clamp-2">
          {post.excerpt}
        </p>

        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A14A] transition-all duration-300 group-hover:gap-3">
          Read Article
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.article>
  );
}
