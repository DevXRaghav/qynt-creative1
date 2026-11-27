import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/services-data";
import { SITE_CONFIG } from "@/lib/seo-data";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { ProjectCTA } from "@/components/sections/ProjectCTA";

export const metadata: Metadata = {
  title: "Full-Service Creative, Marketing & Tech Services in Delhi NCR",
  description:
    "Explore QYNT Creatives' 8 core services: Social Media, Performance Marketing, Web & App Development, Ad Films, PR, Branding, Podcast Production & Events across India.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | QYNT Creatives — Full-Service Agency in Delhi NCR & India",
    description:
      "Social Media, Performance Marketing, Web Development, Ad Films, PR, Branding, Podcast Production & Events built under one roof in Noida.",
    url: `${SITE_CONFIG.url.replace(/\/$/, "")}/services`,
  },
};

export default function ServicesOverviewPage() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "QYNT Creatives Full-Service Catalog",
    url: `${baseUrl}/services`,
    itemListElement: SERVICE_CATEGORIES.map((service, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.seoDescription,
        url: `${baseUrl}/services/${service.slug}`,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] pt-28">
      <JsonLd
        data={[
          catalogSchema,
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />

      {/* Intro */}
      <section className="pb-20 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-200">Services</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-4">
              Full-Service Creative, Marketing & Technology Agency
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white tracking-[-0.03em] leading-[1.04]">
              Eight integrated practices built to grow ambitious brands across Delhi NCR and India.
            </h1>
            <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              From social media, performance marketing, and PR to ad films, podcasts, live events, and custom Next.js web applications—QYNT Creatives delivers end-to-end execution from our Sector 77, Noida headquarters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/35 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get a Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All 8 Services Grid */}
      <section className="py-20 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_CATEGORIES.map((service) => (
            <article
              key={service.slug}
              className="rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-8 flex flex-col justify-between hover:border-white/20 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-code text-xs text-[#e61e32] font-semibold">
                    {service.index} · {service.primaryKeyword}
                  </span>
                  <span className="font-display text-lg font-bold text-white tabular-nums">
                    {service.highlightMetric}
                  </span>
                </div>

                <Link href={`/services/${service.slug}`} className="group block">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-[#e61e32] transition-colors">
                    {service.name}
                  </h2>
                </Link>
                <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                  {service.heroIntro}
                </p>

                <ul className="mt-6 pt-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.subServices.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={`/services/${service.slug}#${sub.slug}`}
                        className="text-xs font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span className="text-[#e61e32]" aria-hidden="true">·</span>
                        <span>{sub.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-white/[0.06] flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#e61e32] transition-colors"
                >
                  <span>Explore {service.shortName}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
                </Link>
                <Link
                  href="/#contact"
                  className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  {service.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectCTA
        eyebrow="Full-Service Agency · Delhi NCR & India"
        title="Need a multi-disciplinary team across creative, marketing & tech?"
        ctaLabel="Let's Talk"
      />
    </main>
  );
}
