"use client";

const CAPABILITIES = [
  {
    index: "01",
    title: "Frontend & Interactive Flagships",
    desc: "Blazing-fast interfaces engineered with Next.js App Router, React 19, TypeScript, and disciplined motion systems.",
  },
  {
    index: "02",
    title: "Technical & Local NCR SEO",
    desc: "Dynamic XML sitemaps, Schema.org LocalBusiness & Sitelink markup, geo-targeted city landing hubs, and Core Web Vitals optimization.",
  },
  {
    index: "03",
    title: "Backend & API Architecture",
    desc: "Resilient server-side APIs, CRM webhooks, lead pipelines, and cloud integrations built with Node.js and Python.",
  },
  {
    index: "04",
    title: "Database & Analytics Modeling",
    desc: "Structured PostgreSQL and Redis data models designed for real-time reporting, low latency, and clean scalability.",
  },
  {
    index: "05",
    title: "Cloud Infrastructure & CI/CD",
    desc: "Automated preview deployments, edge caching, and zero-downtime releases across Vercel, AWS, and Google Cloud.",
  },
  {
    index: "06",
    title: "Security & Accessibility Compliance",
    desc: "Strict input validation, WCAG AA contrast and keyboard standards, and hardened server-side secrets management.",
  },
];

export function DevCapabilities() {
  return (
    <section
      id="dev-capabilities"
      className="py-24 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Engineering Capabilities
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
            Full-stack software and search authority built together.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216]">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="p-8 border-b border-r border-white/[0.06] hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-code text-xs text-[#e61e32] font-semibold">
                {cap.index}
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-3">
                {cap.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
