"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo-data";

export function SocialHero() {
  return (
    <section className="pt-32 pb-20 lg:pt-36 lg:pb-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-4">
              QYNT Social · Creator Growth & Brand Shoots
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white tracking-[-0.03em] leading-[1.04]">
              Built for the creator era. Engineered for real demand.
            </h1>
            <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-xl">
              We produce high-impact commercial photoshoots, platform-native Instagram Reels, influencer campaigns, and daily social engines for ambitious brands across Noida, Delhi, Gurugram, and Greater Noida.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Plan Your Brand Shoot</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/35 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Follow {SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="relative w-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#121216]">
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls
              aria-label="QYNT Social 4K reel showcase"
            >
              <source src="/Video-28440.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
