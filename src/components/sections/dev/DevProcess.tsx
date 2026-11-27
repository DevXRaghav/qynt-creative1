"use client";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Technical Discovery & SEO Audit",
    desc: "We map your technical architecture, URL taxonomy, keyword opportunities across Delhi NCR, and database schema before writing code.",
  },
  {
    number: "02",
    title: "Agile Sprint Delivery",
    desc: "Our engineers ship in transparent two-week sprints with live preview URLs so your leadership team reviews real progress continuously.",
  },
  {
    number: "03",
    title: "QA, Speed & Schema Validation",
    desc: "We audit Core Web Vitals, accessibility contrast, mobile ergonomics, and Schema.org rich results validation prior to release.",
  },
  {
    number: "04",
    title: "Zero-Downtime Launch & Indexing",
    desc: "Production cutover with Search Console sitemap submission, telemetry verification, and ongoing performance monitoring.",
  },
];

export function DevProcess() {
  return (
    <section className="py-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Delivery Process
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight">
              How we ship production systems fast.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
            Predictable sprint execution built to eliminate launch risk and compound organic search velocity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="p-7 lg:p-8">
              <span className="font-code text-xs text-[#e61e32] font-semibold tabular-nums">
                {step.number}
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-3">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
