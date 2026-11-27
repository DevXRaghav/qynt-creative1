"use client";

export function StatsVideoGrid() {
  return (
    <section className="py-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Production Velocity
          </p>
          <p className="font-display font-bold text-6xl md:text-7xl text-white tracking-tight tabular-nums">
            700+
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-zinc-200 mt-2">
            Videos delivered every month.
          </h2>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed mt-4 max-w-md">
            Our Noida studio pipeline is built for hyper-scale brand calendars—combining live-action stages, DaVinci Resolve grading suites, and AI production workflows without losing craft.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="col-span-2 aspect-video rounded-xl overflow-hidden border border-white/[0.08] bg-[#121216]">
            <video autoPlay muted loop playsInline className="w-full h-full object-cover">
              <source src="/Video-31462.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="aspect-video rounded-xl overflow-hidden border border-white/[0.08] bg-[#121216]">
            <video autoPlay muted loop playsInline className="w-full h-full object-cover">
              <source src="/Qynt_Creatives_promotional_sequence_202608131259.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="aspect-video rounded-xl overflow-hidden border border-white/[0.08] bg-[#121216]">
            <video autoPlay muted loop playsInline className="w-full h-full object-cover">
              <source src="/Video-28440.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
