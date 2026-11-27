"use client";

import { useState } from "react";

interface StackItem {
  id: string;
  name: string;
  category: "dev" | "social" | "brand";
  role: string;
}

const STACK_ITEMS: StackItem[] = [
  { id: "nextjs", name: "Next.js 16", category: "dev", role: "Full-Stack & SEO" },
  { id: "react", name: "React 19", category: "dev", role: "Interactive UI" },
  { id: "typescript", name: "TypeScript", category: "dev", role: "Type-Safe Systems" },
  { id: "tailwind", name: "Tailwind CSS", category: "dev", role: "Design Systems" },
  { id: "nodejs", name: "Node.js", category: "dev", role: "Cloud APIs" },
  { id: "figma", name: "Figma", category: "dev", role: "Product Design" },
  { id: "instagram", name: "Instagram", category: "social", role: "Reels & Creators" },
  { id: "youtube", name: "YouTube", category: "social", role: "4K Films & Shorts" },
  { id: "meta", name: "Meta Ads", category: "social", role: "Paid Acquisition" },
  { id: "linkedin", name: "LinkedIn", category: "social", role: "B2B Authority" },
  { id: "googleads", name: "Google Search & Ads", category: "social", role: "Local NCR Intent" },
  { id: "x", name: "X / Social PR", category: "social", role: "Real-Time Buzz" },
  { id: "red", name: "RED Digital 8K", category: "brand", role: "Cinema Capture" },
  { id: "sony", name: "Sony Cinema Line", category: "brand", role: "Studio Production" },
  { id: "davinci", name: "DaVinci Resolve", category: "brand", role: "Color Science" },
  { id: "aftereffects", name: "After Effects", category: "brand", role: "Motion & VFX" },
  { id: "blender", name: "Blender 3D", category: "brand", role: "Product CGI" },
  { id: "premiere", name: "Premiere Pro", category: "brand", role: "Commercial Edit" },
];

const TABS = [
  { id: "all", label: "All Capabilities" },
  { id: "brand", label: "Film & Studio" },
  { id: "social", label: "Social & Growth" },
  { id: "dev", label: "Web & SEO Stack" },
] as const;

export function ClientLogoStrip() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("all");

  const filtered =
    activeTab === "all"
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section className="py-20 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-code text-zinc-500 uppercase tracking-wider mb-2">
              Production & Technology Stack
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
              Industry-standard cinema hardware, social channels, and modern web tooling.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter studio stack"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#121216] border border-white/[0.08] self-start md:self-auto overflow-x-auto max-w-full"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active ? "bg-white text-[#09090b]" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216]">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-5 border-b border-r border-white/[0.06] hover:bg-white/[0.03] transition-colors duration-150"
            >
              <p className="font-display text-sm font-semibold text-white">{item.name}</p>
              <p className="text-xs text-zinc-500 mt-1">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
