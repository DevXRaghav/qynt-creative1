"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Saqib Saleem",
    role: "Actor, Director & Producer",
    organization: "Indian Film & Entertainment",
    quote:
      "We produced a travel show together and created social media content, and every single time the work was sharp and on point. The talent at QYNT delivers without friction.",
    metric: "50M+",
    metricLabel: "Organic campaign views",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Chief Marketing Officer",
    organization: "TechVision · Delhi NCR",
    quote:
      "QYNT rebuilt our brand narrative and digital presence from the ground up. Fusing live-action storytelling with rapid AI production gave our product launches real momentum.",
    metric: "300%",
    metricLabel: "Engagement increase in 90 days",
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "Founder",
    organization: "Nexus Dynamics · Gurugram",
    quote:
      "Working with QYNT changed how we approach video and search. They delivered a high-volume campaign across NCR that surpassed every pipeline target we set.",
    metric: "12M+",
    metricLabel: "Direct regional reach",
  },
  {
    id: 4,
    name: "Aman Gupta",
    role: "Head of Marketing",
    organization: "UrbanPulse · Noida",
    quote:
      "The execution speed at QYNT is rare. Moving from approved script to a color-graded commercial reel in under 48 hours let us respond to cultural trends in real time.",
    metric: "48 hrs",
    metricLabel: "Script-to-cut turnaround",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = TESTIMONIALS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Client Impact
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Verified outcomes from founders, CMOs & directors.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client testimonial"
              className="w-11 h-11 rounded-lg border border-white/15 hover:border-white/35 bg-[#121216] text-white inline-flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client testimonial"
              className="w-11 h-11 rounded-lg border border-white/15 hover:border-white/35 bg-[#121216] text-white inline-flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-white/[0.08] bg-[#121216] overflow-hidden">
          {/* Quote Area */}
          <div className="lg:col-span-8 p-8 md:p-12 flex flex-col justify-between">
            <blockquote className="font-display text-2xl md:text-3xl lg:text-[2rem] font-medium text-white leading-[1.28] tracking-tight">
              “{current.quote}”
            </blockquote>

            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-white">{current.name}</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {current.role} · {current.organization}
                </p>
              </div>
              <p className="text-xs font-code text-zinc-500 tabular-nums">
                0{currentIndex + 1} / 0{TESTIMONIALS.length}
              </p>
            </div>
          </div>

          {/* Adjacent Proof Metric Panel */}
          <div className="lg:col-span-4 p-8 md:p-12 bg-[#0d0d10] border-t lg:border-t-0 lg:border-l border-white/[0.08] flex flex-col justify-between">
            <div>
              <p className="text-xs font-code text-zinc-500 uppercase tracking-wider">
                Measured Outcome
              </p>
              <p className="font-display text-5xl md:text-6xl font-bold text-[#e61e32] tracking-tight mt-4 tabular-nums">
                {current.metric}
              </p>
              <p className="text-sm text-zinc-300 mt-2">{current.metricLabel}</p>
            </div>

            <div className="mt-8 flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    idx === currentIndex
                      ? "w-8 bg-[#e61e32]"
                      : "w-2.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
