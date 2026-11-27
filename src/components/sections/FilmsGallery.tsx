"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "Ad Films", "AI Commercials", "Social Series", "3D & CGI"];

const FILMS = [
  {
    id: 1,
    title: "QYNT Promotional Sequence — Flagship Brand Film",
    category: "Ad Films",
    year: "2026",
    location: "Noida & Delhi",
    mediaType: "video" as const,
    src: "/Qynt_Creatives_promotional_sequence_202608131259.mp4",
  },
  {
    id: 2,
    title: "AI-Native Commercial Launch Spot",
    category: "AI Commercials",
    year: "2026",
    location: "Gurugram",
    mediaType: "video" as const,
    src: "/Generated Video August 14, 2026 - 9_56PM.mp4",
  },
  {
    id: 3,
    title: "Multi-Division Studio Showreel Cut",
    category: "Ad Films",
    year: "2026",
    location: "Noida HQ",
    mediaType: "video" as const,
    src: "/Video-31462.mp4",
  },
  {
    id: 4,
    title: "Creator Era High-Retention Social Reel",
    category: "Social Series",
    year: "2026",
    location: "South Delhi",
    mediaType: "video" as const,
    src: "/Video-28440.mp4",
  },
  {
    id: 5,
    title: "Spatial 3D Product & Brand Centerpiece",
    category: "3D & CGI",
    year: "2026",
    location: "Delhi NCR",
    mediaType: "image" as const,
    src: "/images/qynt_3d_centerpiece.png",
  },
];

export function FilmsGallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? FILMS
      : FILMS.filter((film) => film.category === activeTab);

  return (
    <section
      id="films-gallery"
      className="py-24 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Selected Productions
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight">
              Our films in motion.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter films by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#121216] border border-white/[0.08] self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = activeTab === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? "bg-white text-[#09090b]" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((film) => (
            <article
              key={film.id}
              className="group rounded-2xl border border-white/[0.08] bg-[#121216] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video w-full bg-black overflow-hidden border-b border-white/[0.06]">
                {film.mediaType === "video" ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="w-full h-full object-cover"
                  >
                    <source src={film.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={film.src}
                    alt={film.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-contain p-4 bg-[#0d0d10]"
                  />
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-zinc-500">
                    {film.category} · {film.location} · {film.year}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white mt-1.5 group-hover:text-[#e61e32] transition-colors">
                    {film.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/15 hover:border-white/35 text-sm font-medium text-white transition-colors"
          >
            <span>Request Private Full Reel & Rate Card</span>
            <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
