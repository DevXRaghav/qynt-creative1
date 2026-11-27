import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { SERVICE_CATEGORIES, getServiceBySlug } from "@/lib/services-data";
import { NCR_CITIES, SITE_CONFIG } from "@/lib/seo-data";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/sections/FaqSection";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${baseUrl}/services/${service.slug}`,
      type: "website",
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${service.name} — QYNT Creatives Delhi NCR`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const relatedServices = SERVICE_CATEGORIES.filter((item) =>
    service.relatedSlugs.includes(item.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.primaryKeyword,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "City", name: "Noida" },
      { "@type": "City", name: "Delhi" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Greater Noida" },
    ],
    description: service.seoDescription,
    url: `${baseUrl}/services/${service.slug}`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} Capabilities`,
      itemListElement: service.subServices.map((sub, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          name: sub.name,
          description: sub.summary,
          url: `${baseUrl}/services/${service.slug}#${sub.slug}`,
        },
      })),
    },
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] pt-28">
      <JsonLd
        data={[
          serviceSchema,
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          buildFaqSchema(service.faqs),
        ]}
      />

      {/* 1. Service Introduction Hero */}
      <section className="pb-20 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-200">{service.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-4">
                  {service.index} · {service.primaryKeyword} · Delhi NCR & India
                </p>
                <h1 className="font-display font-bold text-4xl md:text-6xl text-white tracking-[-0.03em] leading-[1.04]">
                  {service.heroHeadline}
                </h1>
                <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                  {service.heroIntro}
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/35 text-zinc-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get a Quote</span>
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#e61e32]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Visual + Quantified Proof Panel */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="relative flex-1 min-h-[240px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#121216]">
                {service.mediaType === "video" && service.mediaSrc ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label={service.mediaAlt || service.name}
                  >
                    <source src={service.mediaSrc} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={service.mediaSrc || "/images/qynt_3d_centerpiece.png"}
                    alt={service.mediaAlt || `${service.name} by QYNT Creatives`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    referrerPolicy="no-referrer"
                    className="object-contain p-8"
                  />
                )}
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 flex items-center justify-between gap-6">
                <div>
                  <p className="font-display text-4xl font-bold text-white tabular-nums">
                    {service.highlightMetric}
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">{service.highlightLabel}</p>
                </div>
                <span className="text-xs font-code text-zinc-500 uppercase text-right shrink-0">
                  Noida HQ<br />Delhi NCR
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Offer (Individual Anchorable Sub-Services) */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              What We Offer
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Specialized {service.shortName} deliverables tailored to your goals.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.subServices.map((sub, idx) => (
              <article
                key={sub.slug}
                id={sub.slug}
                className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-[#121216] p-7 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-code text-xs text-[#e61e32] font-semibold tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight mt-2">
                    {sub.name}
                  </h3>
                  <p className="text-sm md:text-base text-zinc-400 leading-relaxed mt-3">
                    {sub.summary}
                  </p>
                  <ul className="mt-5 pt-5 border-t border-white/[0.06] space-y-2.5">
                    {sub.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-[#e61e32] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#e61e32] transition-colors"
                  >
                    <span>Request {sub.name} Proposal</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Approach & Process */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Our Approach & Process
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              How QYNT executes {service.shortName} with speed and precision.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#121216] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
            {service.approach.map((item) => (
              <div key={item.step} className="p-7">
                <span className="font-code text-xs text-[#e61e32] font-semibold tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-bold text-white mt-3">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits of Working with QYNT Creatives */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Why QYNT Creatives
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
              Built for measurable outcomes, not agency overhead.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-white/[0.08] bg-[#121216] p-7"
              >
                <span className="font-code text-xs text-zinc-500">0{idx + 1}</span>
                <h3 className="font-display text-xl font-bold text-white mt-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                  {benefit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Relevant Portfolio & Case Studies */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
                Proven Results & Case Studies
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
                Selected impact across Delhi NCR & India.
              </h2>
            </div>
            <Link
              href="/#showreel"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Watch Studio Showreel</span>
              <ArrowUpRight className="w-4 h-4 text-[#e61e32]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.caseStudies.map((study) => (
              <article
                key={study.client}
                className="rounded-2xl border border-white/[0.08] bg-[#121216] p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-zinc-500">
                    {study.client} · {study.location}
                  </p>
                  <p className="font-display text-5xl font-bold text-[#e61e32] tracking-tight mt-4 tabular-nums">
                    {study.metric}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mt-2">
                    {study.metricLabel}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                    {study.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs Targeting Relevant Search Queries */}
      <FaqSection
        eyebrow={`${service.shortName} FAQ`}
        title={`Frequently asked questions about ${service.shortName}.`}
        items={service.faqs}
      />

      {/* 7. Strong Enquiry CTA & Internal SEO Cross-Links */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
                Ready to Scale?
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight leading-[1.08]">
                Start your {service.shortName} sprint with QYNT Creatives.
              </h2>
              <p className="text-sm md:text-base text-zinc-400 mt-4">
                Serving businesses across Noida, Delhi, Gurugram, Greater Noida, and pan-India with direct founder involvement.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#e61e32] hover:bg-[#ff2e43] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 hover:border-white/35 text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Get a Quote</span>
              </Link>
            </div>
          </div>

          {/* Internal Linking: Related Services + Delhi NCR Hubs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-7">
              <h3 className="text-xs font-code uppercase tracking-wider text-zinc-500 mb-4">
                Complementary QYNT Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="group p-5 rounded-xl border border-white/[0.08] bg-[#121216] hover:border-white/25 transition-colors flex flex-col justify-between"
                  >
                    <p className="font-display text-base font-bold text-white group-hover:text-[#e61e32] transition-colors">
                      {rel.shortName}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs text-zinc-400 group-hover:text-white">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-xs font-code uppercase tracking-wider text-zinc-500 mb-4">
                Regional NCR Hubs
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {NCR_CITIES.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/${city.slug}`}
                    className="p-4 rounded-xl border border-white/[0.08] bg-[#121216] hover:border-white/25 transition-colors flex items-center justify-between text-sm font-medium text-zinc-200 hover:text-white"
                  >
                    <span>{city.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e61e32]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
