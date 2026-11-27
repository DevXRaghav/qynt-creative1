"use client";

import { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const POSITIONS = [
  {
    id: 1,
    title: "Senior Creative Developer (Next.js & Motion)",
    location: "Noida Sector 77 · Hybrid",
    type: "Full-time",
    desc: "Lead technical architecture and interactive motion systems for flagship client web platforms, optimizing Core Web Vitals and structured search performance.",
  },
  {
    id: 2,
    title: "Lead UI/UX Product Designer",
    location: "Noida, UP",
    type: "Full-time",
    desc: "Shape modern digital identities, design systems, and high-converting web experiences for consumer and enterprise clients across Delhi NCR.",
  },
  {
    id: 3,
    title: "Commercial Motion & Film Editor",
    location: "Noida HQ · On-site",
    type: "Full-time / Contract",
    desc: "Edit high-velocity commercial reels, AI-assisted brand films, and color-graded campaign masters using Premiere Pro, After Effects, and DaVinci Resolve.",
  },
];

export function Careers() {
  const [openId, setOpenId] = useState<number | null>(1);

  const handleApply = (roleTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("qynt:prefill-contact", {
        detail: {
          service: "Careers / Talent",
          message: `Hi QYNT team, I would like to apply for the ${roleTitle} position. Here is a link to my portfolio / LinkedIn:`,
        },
      })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="careers"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Careers at QYNT
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight leading-[1.1]">
            Join our studio team in Noida.
          </h2>
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
            We hire filmmakers, editors, strategists, designers, and engineers who care deeply about craft and measurable impact.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {POSITIONS.map((pos) => {
            const isOpen = openId === pos.id;
            return (
              <div key={pos.id} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : pos.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-center justify-between gap-6 group"
                >
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-white group-hover:text-[#e61e32] transition-colors">
                      {pos.title}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1.5">
                      {pos.location} · {pos.type}
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center shrink-0 text-zinc-300 group-hover:border-white/25 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-white/[0.06]">
                    <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl">
                      {pos.desc}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleApply(pos.title)}
                      className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#09090b] hover:bg-zinc-200 text-xs font-semibold transition-colors"
                    >
                      <span>Apply for Role</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
