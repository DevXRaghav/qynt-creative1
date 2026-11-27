"use client";

import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";

export function FilmsHero() {
  return (
    <section className="pt-32 pb-20 lg:pt-36 lg:pb-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="max-w-4xl mb-12">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-4">
            QYNT Films · Noida Studio HQ & Delhi NCR
          </p>
          <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-[4.25rem] text-white tracking-[-0.03em] leading-[1.04]">
            High-velocity film and AI commercial production built for modern screens.
          </h1>
          <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              Whether you need a single flagship brand commercial or 700+ localized performance cuts a month, QYNT Films combines cinema hardware with AI-assisted pipelines right in Delhi NCR.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Start a Production</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="#films-gallery"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-white/15 hover:border-white/35 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 text-[#e61e32]" />
                <span>Browse Work</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative w-full aspect-video lg:aspect-[21/9] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#121216]">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            controls
            aria-label="QYNT Films commercial showreel"
          >
            <source src="/Generated Video August 14, 2026 - 9_56PM.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
