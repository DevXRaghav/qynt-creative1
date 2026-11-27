"use client";

const STATS = [
  {
    metric: "500M+",
    title: "Impressions in single campaigns",
    detail: "Achieved across Instagram Reels, YouTube Shorts, and creator syndication within 72 hours.",
  },
  {
    metric: "10,000+",
    title: "Content pieces produced yearly",
    detail: "Original brand photoshoots, commercial films, and localized Delhi NCR social formats.",
  },
  {
    metric: "7.5M+",
    title: "Average partner audience expansion",
    detail: "Year-over-year organic follower growth across managed brand and founder channels.",
  },
];

export function SocialStats() {
  return (
    <section className="py-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Proven Reach
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight">
            Numbers that compound across every launch.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/[0.08] bg-[#121216] p-8 flex flex-col justify-between"
            >
              <p className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight tabular-nums">
                {item.metric}
              </p>
              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
