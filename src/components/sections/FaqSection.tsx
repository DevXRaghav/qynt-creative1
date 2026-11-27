"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title?: string;
  eyebrow?: string;
  items: FaqItem[];
}

export function FaqSection({
  eyebrow = "Frequently Asked Questions",
  title = "Answers for brands scaling across Delhi NCR.",
  items,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            {eyebrow}
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight leading-[1.1]">
            {title}
          </h2>
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
            Need custom scope details for a film shoot, monthly social retainer, or SEO web rebuild? Reach our Noida desk anytime.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 text-left py-1 group"
                >
                  <span className="font-display text-lg md:text-xl font-semibold text-white group-hover:text-[#e61e32] transition-colors">
                    {item.question}
                  </span>
                  <span className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center shrink-0 text-zinc-300 group-hover:border-white/25 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-12 text-sm md:text-base text-zinc-400 leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
