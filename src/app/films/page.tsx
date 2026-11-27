import type { Metadata } from "next";
import { FilmsHero } from "@/components/sections/FilmsHero";
import { ProductionCapabilities } from "@/components/sections/ProductionCapabilities";
import { StatsVideoGrid } from "@/components/sections/StatsVideoGrid";
import { FilmsGallery } from "@/components/sections/FilmsGallery";
import { ProjectCTA } from "@/components/sections/ProjectCTA";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "QYNT Films — Ad Film & AI Video Studio in Delhi NCR",
  description:
    "In-house ad film production, AI commercials, 3D CGI/VFX & high-volume digital videos (700+/month) headquartered in Noida serving Delhi, Gurugram & Greater Noida.",
  alternates: { canonical: "/films" },
  openGraph: {
    title: "QYNT Films — Ad Film & AI Video Studio in Delhi NCR",
    description:
      "700+ monthly videos — TVCs, AI commercials, CGI/VFX, and brand reels produced in-house in Noida for Delhi NCR brands.",
    url: `${SITE_CONFIG.url.replace(/\/$/, "")}/films`,
  },
};

export default function FilmsPage() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] overflow-x-hidden">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "QYNT Films — Commercial Film & AI Video Production",
            provider: { "@id": `${baseUrl}/#organization` },
            areaServed: ["Noida", "Delhi", "Gurugram", "Greater Noida"],
            description:
              "Ad films, AI commercials, 3D CGI/VFX, and high-volume digital content studio producing 700+ videos per month.",
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "QYNT Films", path: "/films" },
          ]),
        ]}
      />
      <FilmsHero />
      <ProductionCapabilities />
      <StatsVideoGrid />
      <FilmsGallery />
      <ProjectCTA
        eyebrow="QYNT Films · Delhi NCR"
        title="Ready to put your brand on screen?"
        ctaLabel="Book a Film Shoot"
      />
    </main>
  );
}
