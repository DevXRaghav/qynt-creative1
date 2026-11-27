"use client";

import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";

const PROOF_METRICS = [
  { value: "8", label: "Integrated Agency Practices", detail: "Marketing, film, PR, events & web tech" },
  { value: "700+", label: "Monthly Video Capacity", detail: "In-house cinema & AI production studio" },
  { value: "48 hrs", label: "Rapid Turnaround", detail: "Script to color-graded campaign cuts" },
  { value: "5.0 / 5", label: "Google Verified Rating", detail: "Sector 77, Noida HQ · Open 24h" },
];

export function Hero() {
  return (
    <section className="relative w-full bg-[#09090b] pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Top Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-zinc-400 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[#e61e32] font-semibold">Digital Marketing Agency in Delhi NCR & India</span>
                <span aria-hidden="true">·</span>
                <span>Noida</span>
                <span aria-hidden="true">·</span>
                <span>Delhi</span>
                <span aria-hidden="true">·</span>
                <span>Gurugram</span>
                <span aria-hidden="true">·</span>
                <span>Greater Noida</span>
              </p>

              <h1 className="font-display font-bold text-white tracking-[-0.03em] leading-[1.04] text-[clamp(2.5rem,4.6vw,4.25rem)] max-w-2xl">
                Full-service creative, digital marketing & technology agency built for growth.
              </h1>

              <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-xl">
                QYNT Creatives unites social media, performance marketing, web & app development, ad films, PR, branding, podcasts, and live events under one roof—helping ambitious brands across Delhi NCR and India dominate attention and revenue.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/30 text-zinc-200 hover:text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Services</span>
              </Link>

              <Link
                href="/#showreel"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 text-[#e61e32]" />
                <span>Showreel</span>
              </Link>
            </div>
          </div>

          {/* Right Dominant Visual Carrier (16:9 Cinema Frame) */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[320px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#121216]">
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                aria-label="QYNT Creatives full-service agency showreel sequence"
              >
                <source
                  src="/Qynt_Creatives_promotional_sequence_202608131259.mp4"
                  type="video/mp4"
                />
              </video>

              {/* Measured Scrim for legible caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-[#09090b]/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-code text-zinc-300 uppercase tracking-wider">
                    QYNT Creatives · Noida HQ
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    Strategy, Production, PR, Events & Web Engineering
                  </p>
                </div>
                <Link
                  href="/services/ad-films-video-production"
                  className="text-xs font-medium text-white hover:text-[#e61e32] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                >
                  <span>Ad Films</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Proof Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="p-6 lg:p-7 flex flex-col justify-between">
              <span className="font-display font-bold text-3xl lg:text-4xl text-white tracking-tight tabular-nums">
                {item.value}
              </span>
              <div className="mt-3">
                <p className="text-sm font-semibold text-zinc-200">{item.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
