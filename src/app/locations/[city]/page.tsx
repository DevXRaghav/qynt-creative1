import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Phone, Check } from "lucide-react";
import { NCR_CITIES, SITE_CONFIG, type CityHub } from "@/lib/seo-data";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/sections/FaqSection";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export function generateStaticParams() {
  return NCR_CITIES.map((city) => ({ city: city.slug }));
}

function getCity(slug: string): CityHub | undefined {
  return NCR_CITIES.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) return {};

  return {
    title: city.seoTitle,
    description: city.seoDescription,
    alternates: {
      canonical: `/locations/${city.slug}`,
    },
    openGraph: {
      title: city.seoTitle,
      description: city.seoDescription,
      url: `${SITE_CONFIG.url.replace(/\/$/, "")}/locations/${city.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: city.seoTitle,
      description: city.seoDescription,
    },
  };
}

export default async function CityLocationPage({ params }: CityPageProps) {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);

  if (!city) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const otherCities = NCR_CITIES.filter((c) => c.slug !== city.slug);

  const cityServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Creative, Film Production & Digital Marketing Services in ${city.name}`,
    serviceType: "Creative Agency, Video Production, Social Media Marketing & Local SEO",
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: city.name,
    },
    description: city.seoDescription,
    url: `${baseUrl}/locations/${city.slug}`,
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] pt-28">
      <JsonLd
        data={[
          cityServiceSchema,
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: `Creative Agency in ${city.name}`, path: `/locations/${city.slug}` },
          ]),
          buildFaqSchema(city.faqs),
        ]}
      />

      {/* Breadcrumb & Hero */}
      <section className="pb-20 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span>Delhi NCR</span>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-200">{city.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-xs font-code text-[#e61e32] uppercase tracking-wider mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>{city.regionLabel}</span>
              </p>
              <h1 className="font-display font-bold text-4xl md:text-6xl text-white tracking-[-0.03em] leading-[1.05]">
                {city.headline}
              </h1>
              <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                {city.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book a {city.name} Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/30 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#e61e32]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/[0.08] bg-[#121216] p-7">
              <p className="text-xs font-code text-zinc-500 uppercase tracking-wider">
                Regional Proof Point
              </p>
              <p className="font-display text-5xl font-bold text-white mt-3 tabular-nums">
                {city.highlightMetric}
              </p>
              <p className="text-sm text-zinc-400 mt-2">{city.highlightLabel}</p>
              <div className="mt-6 pt-5 border-t border-white/[0.08] text-xs text-zinc-400">
                <p className="text-zinc-200 font-medium">{city.responseTime}</p>
                <p className="mt-1">HQ: Sector 77, Noida · Serving all of {city.name}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Deliverables in This City */}
      <section className="py-20 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Services in {city.name}
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">
              Integrated film, social, and web engineering built for {city.name} growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {city.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-[#121216] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-code text-xs text-[#e61e32] font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                    {item.detail}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <Link
                    href={
                      idx === 0
                        ? "/services/ad-films-video-production"
                        : idx === 1
                        ? "/services/social-media-digital-marketing"
                        : "/services/website-web-application-development"
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#e61e32] transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Micro-Markets & Industries Served */}
      <section className="py-20 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-8">
            <p className="text-xs font-code text-zinc-500 uppercase tracking-wider mb-3">
              Micro-Markets Covered
            </p>
            <h2 className="font-display text-2xl font-bold text-white mb-6">
              On-location production & client meetings across {city.name}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {city.districts.map((district) => (
                <li key={district} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <Check className="w-4 h-4 text-[#e61e32] mt-0.5 shrink-0" />
                  <span>{district}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-8">
            <p className="text-xs font-code text-zinc-500 uppercase tracking-wider mb-3">
              Key Sectors
            </p>
            <h2 className="font-display text-2xl font-bold text-white mb-6">
              Industries we scale in {city.name}
            </h2>
            <ul className="space-y-3.5">
              {city.industries.map((industry) => (
                <li key={industry} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <Check className="w-4 h-4 text-[#e61e32] mt-0.5 shrink-0" />
                  <span>{industry}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* City-Specific FAQs */}
      <FaqSection
        eyebrow={`${city.name} Local FAQ`}
        title={`Common questions from ${city.name} brands.`}
        items={city.faqs}
      />

      {/* Internal Cross-Linking to Sister Delhi NCR Cities */}
      <section className="py-20">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-code text-zinc-500 uppercase tracking-wider mb-2">
                Delhi NCR Network
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Explore our other NCR hubs
              </h2>
            </div>
            <Link
              href="/press-kit"
              className="text-sm font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1.5"
            >
              <span>Press Kit & Partner Citations</span>
              <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                href={`/locations/${other.slug}`}
                className="group p-6 rounded-xl border border-white/[0.08] bg-[#121216] hover:border-white/25 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-zinc-500">{other.regionLabel}</p>
                  <h3 className="font-display text-xl font-bold text-white mt-1 group-hover:text-[#e61e32] transition-colors">
                    Creative Agency in {other.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    {other.subheadline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  <span>View {other.name} Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
