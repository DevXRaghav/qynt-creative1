"use client";

export function FutureProofed() {
  return (
    <section className="py-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Platform Discipline
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight">
            Future-proofed for every algorithm shift.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 md:p-10 rounded-2xl border border-white/[0.08] bg-[#121216]">
            <h3 className="font-display text-2xl font-bold text-white">
              Multi-Platform Native Campaigns
            </h3>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed mt-3">
              What converts on Instagram Reels behaves differently on YouTube Shorts and LinkedIn. We tailor hooks, pacing, captions, and aspect ratios natively for each feed to maximize organic discovery.
            </p>
          </div>

          <div className="p-8 md:p-10 rounded-2xl border border-white/[0.08] bg-[#121216]">
            <h3 className="font-display text-2xl font-bold text-white">
              AI-Augmented Creative Testing
            </h3>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed mt-3">
              Pairing human art direction with AI-assisted creative variation lets us ship more winning hooks and localized Delhi NCR creatives every week without compromising brand safety.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
