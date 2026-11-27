"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { NCR_CITIES } from "@/lib/seo-data";

export function NcrLocationsSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>("noida");
  const activeCity = NCR_CITIES.find((c) => c.slug === selectedSlug) || NCR_CITIES[0];

  return (
    <section
      id="ncr-locations"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Delhi NCR Regional Authority
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              On-ground creative & SEO teams across Noida, Delhi, Gurugram & Greater Noida.
            </h2>
          </div>

          <Link
            href="/press-kit"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Press Kit & Local SEO Partner Badges</span>
            <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
          </Link>
        </div>

        {/* Interactive City Selector Tabs */}
        <div
          role="tablist"
          aria-label="Delhi NCR service locations"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#121216] border border-white/[0.08] mb-8"
        >
          {NCR_CITIES.map((city) => {
            const active = city.slug === activeCity.slug;
            return (
              <button
                key={city.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSlug(city.slug)}
                className={`px-4 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? "bg-white text-[#09090b]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>

        {/* Active City Spotlight Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-10 mb-8">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#e61e32]" />
                <span>{activeCity.regionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeCity.responseTime}</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                {activeCity.headline}
              </h3>
              <p className="mt-4 text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl">
                {activeCity.intro}
              </p>

              <div className="mt-6 pt-6 border-t border-white/[0.06]">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
                  Key Business Districts Covered in {activeCity.name}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-300">
                  {activeCity.districts.map((district, index) => (
                    <span key={district} className="inline-flex items-center gap-3">
                      <span>{district}</span>
                      {index < activeCity.districts.length - 1 && (
                        <span className="text-zinc-700" aria-hidden="true">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/locations/${activeCity.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>View {activeCity.name} Hub</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 hover:border-white/30 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request {activeCity.name} Proposal</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4 lg:border-l lg:border-white/[0.08] lg:pl-8">
            <div className="p-6 rounded-xl bg-[#09090b] border border-white/[0.06]">
              <p className="font-display text-4xl font-bold text-white tabular-nums">
                {activeCity.highlightMetric}
              </p>
              <p className="text-sm text-zinc-400 mt-1">{activeCity.highlightLabel}</p>
            </div>

            <div className="space-y-4">
              {activeCity.deliverables.map((item) => (
                <div key={item.title} className="border-t border-white/[0.06] pt-4 first:border-t-0 first:pt-0">
                  <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All 4 Crawl-Friendly Direct City Hub Cards (Strengthens Sitelinks & Internal Link Graph) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NCR_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/locations/${city.slug}`}
              className="group p-5 rounded-xl border border-white/[0.08] bg-[#121216] hover:border-white/25 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-zinc-500">{city.regionLabel}</p>
                <h3 className="font-display text-lg font-bold text-white mt-1 group-hover:text-[#e61e32] transition-colors">
                  Creative Agency in {city.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                  {city.subheadline}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-white">
                <span>Explore {city.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
