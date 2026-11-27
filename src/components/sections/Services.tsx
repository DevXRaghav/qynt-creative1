"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/services-data";

export function Services() {
  return (
    <section
      id="ecosystem"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Full-Service Agency Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Eight specialized practices under one Delhi NCR roof.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Explore All Services</span>
              <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Flagship Media Spotlight Row (Top 2 Highlight Practices) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <Link
            href="/services/ad-films-video-production"
            className="group lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#121216] hover:border-white/20 transition-colors overflow-hidden flex flex-col sm:flex-row items-stretch"
          >
            <div className="relative aspect-[9/16] w-full max-w-[280px] mx-auto sm:mx-0 sm:max-w-none sm:w-[240px] md:w-[260px] shrink-0 overflow-hidden border-b sm:border-b-0 sm:border-r border-white/[0.08] bg-black">
              <video
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Ad Films and Commercial Video Production by QYNT Creatives"
              >
                <source src="/Video-31462.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216]/70 via-transparent to-transparent" />
            </div>

            <div className="p-7 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs text-zinc-500 mb-2">
                  <span className="font-code text-[#e61e32] font-semibold">04</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>Ad Film Production Company</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>700+ Monthly Videos</span>
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors">
                  Ad Films & Video Production
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed max-w-xl">
                  High-quality ad films, brand films, promotional videos, AI commercials, and 3D CGI produced in-house from our Noida studio across Delhi NCR.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-white">
                <span>Explore Ad Films & Video</span>
                <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
              </div>
            </div>
          </Link>

          <Link
            href="/services/social-media-digital-marketing"
            className="group lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#121216] hover:border-white/20 transition-colors overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-56 md:h-64 w-full overflow-hidden border-b border-white/[0.08] bg-black">
              <video
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Social Media and Digital Marketing by QYNT Creatives"
              >
                <source src="/Video-28440.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent" />
            </div>

            <div className="p-7 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs text-zinc-500 mb-2">
                  <span className="font-code text-[#e61e32] font-semibold">01</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>Social Media Marketing Agency</span>
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors">
                  Social Media & Digital Marketing
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  Daily social media management, strategy, content creation, platform-native marketing, and active community growth.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-white">
                <span>Explore Social & Digital</span>
                <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
              </div>
            </div>
          </Link>
        </div>

        {/* Complete 8-Practice Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216]">
          {SERVICE_CATEGORIES.map((service) => (
            <div
              key={service.slug}
              className="p-6 lg:p-7 border-b border-r border-white/[0.06] hover:bg-white/[0.02] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-code text-xs text-[#e61e32] font-semibold tabular-nums">
                    {service.index}
                  </span>
                  <span className="text-[11px] font-code text-zinc-500 tabular-nums">
                    {service.highlightMetric}
                  </span>
                </div>

                <Link href={`/services/${service.slug}`} className="group block">
                  <h3 className="font-display text-lg font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors leading-snug">
                    {service.name}
                  </h3>
                </Link>
                <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                  {service.tagline}
                </p>

                <ul className="mt-4 pt-3 border-t border-white/[0.06] space-y-1.5">
                  {service.subServices.slice(0, 4).map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={`/services/${service.slug}#${sub.slug}`}
                        className="text-xs text-zinc-400 hover:text-white transition-colors block truncate"
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.06]">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#e61e32] transition-colors"
                >
                  <span>View Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
