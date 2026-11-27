"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, ArrowUpRight } from "lucide-react";
import { CITATION_DIRECTORIES, NCR_CITIES, SITE_CONFIG } from "@/lib/seo-data";

const STORAGE_KEY = "qynt_seo_citation_progress_v1";
const STORAGE_EVENT = "qynt-citation-storage-update";

function subscribeToCitations(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getCitationsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getServerCitationsSnapshot(): string {
  return "[]";
}

const EMBED_SNIPPETS = [
  {
    id: "client-footer",
    title: "Client Website Footer Credit (HTML)",
    description: "Clean do-follow attribution badge for client websites and web apps engineered by QYNT.",
    code: `<a href="https://qyntcreatives.com/dev" target="_blank" rel="noopener">Digital Experience & SEO by QYNT Creatives Noida</a>`,
  },
  {
    id: "film-credit",
    title: "Film & Commercial Partner Credit (HTML)",
    description: "Press release and portfolio credit linking to QYNT Films for Delhi NCR productions.",
    code: `<a href="https://qyntcreatives.com/films" target="_blank" rel="noopener">Commercial Film Production by QYNT Films — Delhi NCR</a>`,
  },
  {
    id: "markdown-partner",
    title: "Partner / Event Sponsor Credit (Markdown)",
    description: "Ready-to-paste Markdown attribution for GitHub readmes, newsletters, and event pages.",
    code: `Creative & Growth Partner: [QYNT Creatives — Creative Agency in Noida & Delhi NCR](https://qyntcreatives.com)`,
  },
];

export function PressKitClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const rawCompleted = useSyncExternalStore(
    subscribeToCitations,
    getCitationsSnapshot,
    getServerCitationsSnapshot
  );

  let completedIds: string[] = [];
  try {
    const parsed = JSON.parse(rawCompleted);
    if (Array.isArray(parsed)) completedIds = parsed;
  } catch {
    completedIds = [];
  }

  const toggleDirectory = (id: string) => {
    const next = completedIds.includes(id)
      ? completedIds.filter((item) => item !== id)
      : [...completedIds, id];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const verifiedNapText = `${SITE_CONFIG.name}
${SITE_CONFIG.address.full}
Phone: ${SITE_CONFIG.phone}
Email: ${SITE_CONFIG.email}
Website: https://qyntcreatives.com
Instagram: ${SITE_CONFIG.instagram}
Service Areas: Noida, Delhi, Gurugram, Greater Noida (Delhi NCR)`;

  const completionPercent = Math.round(
    (completedIds.length / CITATION_DIRECTORIES.length) * 100
  );

  return (
    <div className="space-y-16">
      {/* Verified NAP Card */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-2">
              Canonical Business Entity (NAP)
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
              Exact Name, Address & Phone for Local Citations
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              Google matches your Knowledge Panel and Map Pack authority across Noida, Delhi, Gurugram, and Greater Noida by checking 100% character-level NAP consistency across directories and press profiles.
            </p>
          </div>

          <button
            type="button"
            onClick={() => copyText("nap", verifiedNapText)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#09090b] hover:bg-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start"
          >
            {copiedId === "nap" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedId === "nap" ? "Copied NAP Block" : "Copy Exact NAP"}</span>
          </button>
        </div>

        <pre className="mt-6 p-5 rounded-xl bg-[#09090b] border border-white/[0.06] text-xs md:text-sm font-code text-zinc-300 overflow-x-auto leading-relaxed">
          {verifiedNapText}
        </pre>
      </section>

      {/* Embeddable Backlink Partner Snippets */}
      <section>
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-2">
            Partner Attribution & Backlink Snippets
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
            Ready-to-embed credit links for clients, press & event partners.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {EMBED_SNIPPETS.map((snippet) => (
            <div
              key={snippet.id}
              className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 md:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{snippet.title}</h3>
                  <p className="text-xs text-zinc-400 mt-1">{snippet.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(snippet.id, snippet.code)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 hover:border-white/35 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  {copiedId === snippet.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === snippet.id ? "Copied" : "Copy Snippet"}</span>
                </button>
              </div>
              <code className="block p-4 rounded-xl bg-[#09090b] border border-white/[0.06] text-xs font-code text-zinc-300 overflow-x-auto">
                {snippet.code}
              </code>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive High-DA Directory & Backlink Execution Tracker */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-2">
              Off-Page Authority & Backlink Playbook
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
              High-DA directories & Knowledge Panel citation checklist.
            </h2>
            <p className="text-sm text-zinc-400 mt-2">
              External backlinks come from publishing verified QYNT profiles on trusted third-party platforms. Track your submissions below to build Delhi NCR domain authority.
            </p>
          </div>
          <div className="text-left md:text-right shrink-0">
            <p className="font-display text-3xl font-bold text-white tabular-nums">
              {completedIds.length} / {CITATION_DIRECTORIES.length}
            </p>
            <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
              {completionPercent}% submissions tracked locally
            </p>
          </div>
        </div>

        <div className="divide-y divide-white/[0.08] border border-white/[0.08] rounded-2xl bg-[#121216] overflow-hidden">
          {CITATION_DIRECTORIES.map((dir) => {
            const done = completedIds.includes(dir.id);
            return (
              <div
                key={dir.id}
                className="p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => toggleDirectory(dir.id)}
                    aria-pressed={done}
                    aria-label={`Mark ${dir.name} as ${done ? "incomplete" : "complete"}`}
                    className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      done
                        ? "bg-[#e61e32] border-[#e61e32] text-white"
                        : "border-white/25 bg-[#09090b] text-transparent hover:border-white/50"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className={`font-display text-base font-bold ${done ? "text-zinc-400 line-through" : "text-white"}`}>
                        {dir.name}
                      </h3>
                      <span className="text-xs text-zinc-500">· {dir.category}</span>
                      <span className="text-xs text-[#e61e32] font-medium">· {dir.impact}</span>
                    </div>
                    <p className="text-xs md:text-sm text-zinc-400 mt-1.5 max-w-2xl leading-relaxed">
                      {dir.action}
                    </p>
                  </div>
                </div>

                <a
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 hover:border-white/35 text-xs font-medium text-white whitespace-nowrap shrink-0 self-start md:self-center transition-colors"
                >
                  <span>Open Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Regional Sitemap Quick Links */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-10">
        <h2 className="font-display text-xl md:text-2xl font-bold text-white">
          Indexed Delhi NCR Landing Pages
        </h2>
        <p className="text-sm text-zinc-400 mt-2">
          Link directly to these city-specific hubs from press releases, guest articles, and social bios to accelerate local keyword rankings.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {NCR_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/locations/${city.slug}`}
              className="p-4 rounded-xl bg-[#09090b] border border-white/[0.08] hover:border-white/25 transition-colors flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-white">{city.name} Hub</p>
                <p className="text-xs font-code text-zinc-500 mt-0.5">/locations/{city.slug}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
