"use client";

const BRANDS = [
  "INDmoney",
  "Zepto",
  "Flint",
  "WOW Skin Science",
  "Air India",
  "Rigi",
  "Waterfield",
  "Zerodha",
  "Estée Lauder",
  "Urban Kisaan",
  "The Ordinary",
  "Atlan",
  "Slice",
  "MAC",
  "Disney+ Hotstar",
];

export function SocialClients() {
  return (
    <section className="py-20 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="mb-10">
          <p className="text-xs font-code text-zinc-500 uppercase tracking-wider mb-2">
            Campaign & Creator Ecosystem Experience
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
            Built with the playbooks of India&apos;s category leaders.
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216]">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="h-16 px-4 flex items-center justify-center border-b border-r border-white/[0.06] text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
