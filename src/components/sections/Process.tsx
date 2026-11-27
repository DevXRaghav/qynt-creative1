"use client";

const STEPS = [
  {
    id: "01",
    title: "Discovery & Audit",
    desc: "We audit your brand positioning, Delhi NCR search footprint, audience behavior, and conversion bottlenecks before writing a brief.",
    output: "Campaign & SEO Blueprint",
  },
  {
    id: "02",
    title: "Creative Strategy",
    desc: "We define the story angles, film concepts, creator roster, and technical keyword map designed to outrank regional competitors.",
    output: "Scripts, Shot Lists & Sitemap",
  },
  {
    id: "03",
    title: "Studio Production",
    desc: "Our in-house directors, cinematographers, and AI artists produce high-craft films, reels, and brand photography at rapid velocity.",
    output: "4K Masters & Social Cuts",
  },
  {
    id: "04",
    title: "Web & SEO Engineering",
    desc: "We build fast Next.js digital experiences with Schema.org structured data, city-level landing architecture, and sub-second page speed.",
    output: "Production Web Platform",
  },
  {
    id: "05",
    title: "Distribution & Scale",
    desc: "We launch across Instagram, YouTube, Google Search, and paid media—iterating weekly on real watch-time, rankings, and qualified lead data.",
    output: "Weekly Growth Reporting",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              How We Work
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              A disciplined five-stage sprint from brief to market dominance.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
            Clear milestones, direct access to founders and producers, and measurable outputs at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {STEPS.map((step) => (
            <div
              key={step.id}
              className="p-6 lg:p-7 flex flex-col justify-between hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="font-code text-xs text-[#e61e32] font-semibold tabular-nums">
                  {step.id}
                </span>
                <h3 className="font-display text-xl font-bold text-white tracking-tight mt-3">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                  {step.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <p className="text-[11px] font-code uppercase tracking-wider text-zinc-500">
                  Deliverable
                </p>
                <p className="text-xs font-medium text-zinc-200 mt-1">{step.output}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
