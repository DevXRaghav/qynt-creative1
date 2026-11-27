import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NCR_CITIES, SITE_CONFIG } from "@/lib/seo-data";
import { SERVICE_CATEGORIES } from "@/lib/services-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#09090b] border-t border-white/[0.08] pt-20 pb-12 px-6 lg:px-10">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand Logo & Verified NAP */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="QYNT Creatives Home"
            >
              <BrandLogo size="lg" />
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Full-service creative, digital marketing, production, PR, events, and web technology agency headquartered in Noida and serving Delhi NCR & India.
            </p>
            <div className="space-y-1.5 text-sm text-zinc-400 pt-1">
              <p className="text-zinc-200 font-medium">{SITE_CONFIG.address.street}</p>
              <p>
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{" "}
                {SITE_CONFIG.address.postalCode}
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

          {/* All 8 Primary Services — Strong Internal SEO Linking */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-zinc-400">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
              <li className="sm:col-span-2 pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-white hover:text-[#e61e32] font-medium transition-colors"
                >
                  <span>View All Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Delhi NCR Regional Hubs */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Delhi NCR Hubs
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {NCR_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/locations/${city.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    Agency in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studios, Press & Profiles */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Agency
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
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
              <li>
                <Link href="/press-kit" className="hover:text-white transition-colors">
                  Press & Partner Kit
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Instagram</span>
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
                  <span>Google Maps (5.0★)</span>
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
            <span>Digital Marketing Agency in India & Delhi NCR</span>
            <span aria-hidden="true">·</span>
            <span>Noida</span>
            <span aria-hidden="true">·</span>
            <span>Delhi</span>
            <span aria-hidden="true">·</span>
            <span>Gurugram</span>
            <span aria-hidden="true">·</span>
            <span>Greater Noida</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
