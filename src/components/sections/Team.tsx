"use client";

import Image from "next/image";

const LEADERSHIP = [
  {
    name: "Raghav",
    role: "Founder",
    focus: "Creative Direction, Studio Production & Brand Strategy",
    image: "/images/team_raghav.png",
  },
  {
    name: "Manoj",
    role: "Co-Founder",
    focus: "Operations, Client Growth & Delhi NCR Partnerships",
    image: "/images/team_manoj.png",
  },
];

export function Team() {
  return (
    <section
      id="team"
      className="py-24 lg:py-28 bg-[#09090b] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Leadership
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Founder-led execution on every flagship engagement.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Based at our Sector 77, Noida headquarters, our founders work directly with client teams across Delhi, Gurugram, and Greater Noida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {LEADERSHIP.map((member) => (
            <article
              key={member.name}
              className="group rounded-2xl border border-white/[0.08] bg-[#121216] overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role} at QYNT Creatives Noida`}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  referrerPolicy="no-referrer"
                  className="object-contain group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6 border-t border-white/[0.08]">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {member.name}
                  </h3>
                  <span className="text-xs font-code text-[#e61e32] uppercase tracking-wider">
                    {member.role}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 mt-2">{member.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
