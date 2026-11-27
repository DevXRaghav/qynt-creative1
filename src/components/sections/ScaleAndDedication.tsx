"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    index: "01",
    title: "In-House Production Infrastructure",
    description:
      "Our team of 150+ in-house strategists, filmmakers, editors, and engineers operates from Noida Sector 77—eliminating outsourcing bottlenecks and preserving cinema-grade consistency.",
    metric: "150+",
    metricLabel: "Full-time creative & tech specialists",
  },
  {
    index: "02",
    title: "AI-Accelerated Commercial Craft",
    description:
      "We pair traditional 8K camera production with proprietary AI pre-visualization, rapid versioning, and post-production pipelines to compress multi-week shoots into days.",
    metric: "48 hrs",
    metricLabel: "Average turnaround on social campaign sprints",
  },
  {
    index: "03",
    title: "Search & Conversion Architecture",
    description:
      "Creative work only wins when audiences find it. Every campaign pairs scroll-stopping video with structured local SEO, Schema markup, and conversion-tested landing systems.",
    metric: "300%",
    metricLabel: "Measured engagement lift across launch partners",
  },
];

export function ScaleAndDedication() {
  return (
    <section className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Scale & Execution
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
            Built in-house for startup speed and enterprise finish.
          </h2>
        </div>

        {/* 2-Column Editorial Split using Local QYNT Assets Only */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Quantified Operational Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-7 flex flex-col sm:flex-row sm:items-start gap-6">
                <div className="sm:w-28 shrink-0">
                  <span className="font-code text-xs text-zinc-500">{pillar.index}</span>
                  <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums">
                    {pillar.metric}
                  </p>
                  <p className="text-[11px] text-zinc-500 leading-snug mt-0.5">
                    {pillar.metricLabel}
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-white tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-2">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Dual Local Media Showcase (Zero external Unsplash links) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2 relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121216] min-h-[280px]">
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                aria-label="QYNT Creatives AI commercial production reel"
              >
                <source src="/Generated Video August 14, 2026 - 9_56PM.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-200">
                  In-House AI & Live Action Production · Noida HQ
                </p>
                <Link
                  href="/films"
                  className="text-xs font-medium text-white hover:text-[#e61e32] transition-colors inline-flex items-center gap-1"
                >
                  <span>Films</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121216] p-6 flex flex-col justify-between min-h-[210px]">
              <div className="relative w-full h-36">
                <Image
                  src="/images/qynt_3d_centerpiece.png"
                  alt="QYNT Creatives 3D CGI visual craft"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
              <div className="pt-3 border-t border-white/[0.06]">
                <p className="text-sm font-semibold text-white">3D CGI & Product Visuals</p>
                <p className="text-xs text-zinc-500 mt-0.5">Blender, VFX & spatial web assets</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 flex flex-col justify-between min-h-[210px]">
              <div>
                <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider">
                  Delhi NCR Advantage
                </p>
                <h3 className="font-display text-xl font-bold text-white mt-2 leading-snug">
                  Same-day shoots across Noida, Delhi & Gurugram.
                </h3>
              </div>
              <Link
                href="/locations/noida"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#e61e32] transition-colors mt-4"
              >
                <span>View NCR Hubs</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
