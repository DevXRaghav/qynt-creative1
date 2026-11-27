import type { Metadata } from "next";
import Link from "next/link";
import { PressKitClient } from "@/components/sections/PressKitClient";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "Press Kit, Partner Badges & Delhi NCR Citations",
  description:
    "Official QYNT Creatives press kit, verified Noida HQ business entity (NAP), embeddable partner credit snippets, and Delhi NCR local SEO resources.",
  alternates: {
    canonical: "/press-kit",
  },
  openGraph: {
    title: "Press Kit & Partner Badges | QYNT Creatives",
    description:
      "Official QYNT Creatives press kit, verified Noida HQ business details, and partner attribution badges for Delhi NCR brands.",
    url: `${SITE_CONFIG.url.replace(/\/$/, "")}/press-kit`,
  },
};

export default function PressKitPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] pt-28 pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Press Kit & Partner Badges", path: "/press-kit" },
        ])}
      />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-200">Press Kit & Partner Badges</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <p className="text-xs font-code text-[#e61e32] uppercase tracking-wider mb-3">
              Media, Backlinks & Local Authority
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white tracking-[-0.03em] leading-[1.05]">
              Official QYNT Creatives Press Kit & Partner Attribution Hub.
            </h1>
            <p className="mt-5 text-base md:text-lg text-zinc-400 leading-relaxed">
              Everything journalists, event partners, clients, and directory editors need to cite QYNT Creatives accurately across Noida, Delhi, Gurugram, and Greater Noida.
            </p>
          </div>
          <BrandLogo size="lg" />
        </div>

        <PressKitClient />
      </div>
    </main>
  );
}
