"use client";

const TECH_STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Schema.org SEO",
  "Vercel Edge",
  "AWS Cloud",
  "Docker",
  "GraphQL",
  "Python",
];

export function DevStack() {
  return (
    <section className="py-16 bg-[#09090b] border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <p className="text-xs font-code text-zinc-500 uppercase tracking-wider mb-6">
          Core Engineering Stack
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216]">
          {TECH_STACK.map((tech) => (
            <div
              key={tech}
              className="h-14 px-4 flex items-center justify-center border-b border-r border-white/[0.06] text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
