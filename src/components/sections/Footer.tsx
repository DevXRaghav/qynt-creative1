import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NCR_CITIES, SITE_CONFIG } from "@/lib/seo-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#09090b] border-t border-white/[0.08] pt-20 pb-12 px-6 lg:px-10">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand & Verified NAP */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block font-display text-2xl font-bold tracking-tight text-white"
            >
              QYNT <span className="text-[#e61e32]">Creatives</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              AI-native creative agency, commercial film studio, social growth team, and web engineering partner headquartered in Noida and serving Delhi NCR.
            </p>
            <div className="space-y-1.5 text-sm text-zinc-400 pt-1">
              <p className="text-zinc-200 font-medium">{SITE_CONFIG.address.street}</p>
              <p>
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-zinc-200 hover:text-[#e61e32] transition-colors font-medium tabular-nums"
                >
                  {SITE_CONFIG.phone}
                </a>
                <span className="text-zinc-700" aria-hidden="true">·</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-zinc-200 hover:text-[#e61e32] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Studio Divisions */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Divisions
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Studio Overview
                </Link>
              </li>
              <li>
                <Link href="/films" className="hover:text-white transition-colors">
                  QYNT Films
                </Link>
              </li>
              <li>
                <Link href="/social" className="hover:text-white transition-colors">
                  QYNT Social
                </Link>
              </li>
              <li>
                <Link href="/dev" className="hover:text-white transition-colors">
                  QYNT Engineering
                </Link>
              </li>
            </ul>
          </div>

          {/* Delhi NCR Regional Hubs — Internal SEO Link Equity */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Delhi NCR Coverage
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {NCR_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/locations/${city.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    Creative Agency in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Press, Backlinks & Profiles */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Resources & Profiles
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/press-kit" className="hover:text-white transition-colors">
                  Press Kit & Partner Badges
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">
                  Schedule a Discovery Call
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Google Business Profile (5.0★)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {year} QYNT Creatives. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Noida HQ</span>
            <span aria-hidden="true">·</span>
            <span>Delhi</span>
            <span aria-hidden="true">·</span>
            <span>Gurugram</span>
            <span aria-hidden="true">·</span>
            <span>Greater Noida</span>
            <span aria-hidden="true">·</span>
            <span>Open 24 Hours</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
