"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Services() {
  return (
    <section
      id="ecosystem"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              The QYNT Ecosystem
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Three specialized divisions under one Delhi NCR roof.
            </h2>
          </div>
          <p className="text-sm md:text-base text-zinc-400 max-w-md leading-relaxed">
            No fragmented freelancers or agency handoff delays. Film production, viral social distribution, and web engineering execute on a single sprint cadence.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. QYNT Films (Featured 7-Col Card with Live Local Video) */}
          <Link
            href="/films"
            className="group lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121216] hover:border-white/20 transition-colors duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-64 md:h-72 w-full overflow-hidden border-b border-white/[0.08] bg-black">
              <video
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/Video-31462.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />
            </div>

            <div className="p-7 md:p-8 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                  <span className="font-code text-[#e61e32] font-semibold">01</span>
                  <span aria-hidden="true">·</span>
                  <span>Ad Films</span>
                  <span aria-hidden="true">·</span>
                  <span>AI Commercials</span>
                  <span aria-hidden="true">·</span>
                  <span>CGI & VFX</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors">
                  01. QYNT Films — High-Velocity Video Studio
                </h3>
                <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed max-w-xl">
                  An AI-native production house capable of shipping 700+ videos per month—from broadcast TVCs and 3D product reveals to rapid digital ad creatives filmed in our Noida studio and across Delhi NCR.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/[0.06] flex items-center justify-between text-sm font-medium text-white">
                <span>Explore QYNT Films</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#e61e32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </Link>

          {/* 02. QYNT Social (5-Col Card with Live Local Video) */}
          <Link
            href="/social"
            className="group lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121216] hover:border-white/20 transition-colors duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-64 md:h-72 w-full overflow-hidden border-b border-white/[0.08] bg-black">
              <video
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/Video-28440.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />
            </div>

            <div className="p-7 md:p-8 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                  <span className="font-code text-[#e61e32] font-semibold">02</span>
                  <span aria-hidden="true">·</span>
                  <span>Reels & Shorts</span>
                  <span aria-hidden="true">·</span>
                  <span>Influencer Campaigns</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors">
                  02. QYNT Social — Culture & Creator Growth
                </h3>
                <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed">
                  Daily creator-paced social management, influencer partnerships, outdoor activations, and paid media engineered to drive measurable demand.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/[0.06] flex items-center justify-between text-sm font-medium text-white">
                <span>Explore QYNT Social</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#e61e32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </Link>

          {/* 03. QYNT Engineering & Local SEO (Full-Width Horizontal Bento Split) */}
          <Link
            href="/dev"
            className="group lg:col-span-12 rounded-2xl border border-white/[0.08] bg-[#121216] hover:border-white/20 transition-colors duration-200 p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                <span className="font-code text-[#e61e32] font-semibold">03</span>
                <span aria-hidden="true">·</span>
                <span>Next.js & TypeScript</span>
                <span aria-hidden="true">·</span>
                <span>Technical SEO</span>
                <span aria-hidden="true">·</span>
                <span>Digital IPs</span>
              </div>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors">
                03. QYNT Engineering — Web Platforms, Digital IPs & #1 Local SEO
              </h3>
              <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl">
                We architect blazing-fast Next.js web applications, interactive brand flagships, podcasts, and Schema-rich search ecosystems designed to rank at the top of Google across Noida, Delhi, Gurugram, and Greater Noida.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:border-l lg:border-white/[0.08] lg:pl-8">
              <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <p className="font-display text-2xl font-bold text-white tabular-nums">99+</p>
                <p className="text-xs text-zinc-400 mt-1">Core Web Vitals & SEO Architecture</p>
              </div>
              <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <p className="font-display text-2xl font-bold text-white tabular-nums">4 Cities</p>
                <p className="text-xs text-zinc-400 mt-1">Geo-targeted NCR Search Authority</p>
              </div>
              <div className="col-span-2 pt-2 flex items-center justify-between text-sm font-medium text-white">
                <span>Explore QYNT Engineering & Tech Stack</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#e61e32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
