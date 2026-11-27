"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ARCHITECTURE_METRICS = [
  { label: "Core Web Vitals Target", value: "99 / 100", note: "Next.js App Router & SSR" },
  { label: "Structured Search Graph", value: "JSON-LD", note: "LocalBusiness, Service & FAQ" },
  { label: "Regional SEO Coverage", value: "4 Cities", note: "Noida, Delhi, Gurugram & Greater Noida" },
  { label: "Deployment Cadence", value: "2-Week", note: "Transparent agile delivery sprints" },
];

export function DevHero() {
  return (
    <section className="pt-32 pb-20 lg:pt-36 lg:pb-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-4">
              QYNT Engineering · Web Platforms & Technical SEO
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white tracking-[-0.03em] leading-[1.04]">
              Fast web platforms engineered to convert and rank across Delhi NCR.
            </h1>
            <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              We build production Next.js applications, headless commerce storefronts, and Schema-rich search ecosystems that eliminate technical debt and turn organic traffic into qualified pipeline.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="#dev-capabilities"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/35 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Capabilities</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {ARCHITECTURE_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 flex flex-col justify-between"
            >
              <p className="text-xs text-zinc-500">{item.label}</p>
              <div className="mt-6">
                <p className="font-display text-3xl font-bold text-white tracking-tight tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs text-zinc-400 mt-1">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
