"use client";

const TOOLKIT = [
  {
    index: "01",
    title: "Strategic Influencer Campaigns",
    detail:
      "End-to-end creator casting, script briefs, contracting, and attribution tracking across Delhi NCR lifestyle, tech, food, and business creators.",
  },
  {
    index: "02",
    title: "360° Social Media Management",
    detail:
      "Daily social publishing with creator-native pacing—editorial calendars, community management, and rapid cultural moment marketing.",
  },
  {
    index: "03",
    title: "Paid Social & Performance Media",
    detail:
      "Full-funnel Meta, Instagram, YouTube, and LinkedIn campaigns optimized for qualified leads, site visits, and revenue ROAS.",
  },
];

export function ViralityToolkit() {
  return (
    <section
      id="virality-toolkit"
      className="py-24 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Distribution Systems
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight">
            The QYNT Social growth toolkit.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216] divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          {TOOLKIT.map((item) => (
            <div key={item.index} className="p-8 md:p-10">
              <span className="font-code text-xs text-[#e61e32] font-semibold">
                {item.index}
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-3">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
