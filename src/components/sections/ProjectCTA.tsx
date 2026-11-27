import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectCTAProps {
  eyebrow?: string;
  title?: string;
  ctaLabel?: string;
}

export function ProjectCTA({
  eyebrow = "Start a Conversation",
  title = "Tell us what you want to launch in Delhi NCR.",
  ctaLabel = "Schedule Discovery Call",
}: ProjectCTAProps) {
  return (
    <section className="py-24 bg-[#09090b]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-10 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              {eyebrow}
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              {title}
            </h2>
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
