"use client";

const CAPABILITIES = [
  {
    index: "01",
    title: "Ad Films & Brand TVCs",
    desc: "End-to-end commercial direction, casting, RED/Sony 8K cinematography, and theatrical finishing across Noida, Delhi, and Gurugram.",
  },
  {
    index: "02",
    title: "CGI, VFX & 3D Product Reveals",
    desc: "Photorealistic 3D product renders, architectural walkthroughs, and visual effects crafted in Blender and After Effects.",
  },
  {
    index: "03",
    title: "AI-Native Commercials",
    desc: "AI-accelerated concepting, rapid visual prototyping, and multi-language ad versioning that reduces turnaround by up to 70%.",
  },
  {
    index: "04",
    title: "Short-Form Social Cinema",
    desc: "Platform-native vertical Reels, YouTube Shorts, and high-retention hooks engineered for paid and organic scale.",
  },
  {
    index: "05",
    title: "Product Launches & Explainers",
    desc: "Crisp visual narratives that turn complex SaaS, fintech, real estate, and D2C propositions into immediate buyer clarity.",
  },
  {
    index: "06",
    title: "Documentary & Event Films",
    desc: "Founder stories, multi-camera summit films at India Expo Mart Greater Noida, and brand documentaries.",
  },
];

export function ProductionCapabilities() {
  return (
    <section className="py-24 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
            Production Capabilities
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
            Six in-house formats engineered for cultural and commercial impact.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216]">
          {CAPABILITIES.map((item) => (
            <div
              key={item.index}
              className="p-8 border-b border-r border-white/[0.06] hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-code text-xs text-[#e61e32] font-semibold">
                {item.index}
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-3">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
