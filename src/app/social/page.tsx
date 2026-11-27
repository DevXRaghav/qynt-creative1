import type { Metadata } from "next";
import { SocialHero } from "@/components/sections/social/SocialHero";
import { SocialClients } from "@/components/sections/social/SocialClients";
import { SocialStats } from "@/components/sections/social/SocialStats";
import { ViralityToolkit } from "@/components/sections/social/ViralityToolkit";
import { FutureProofed } from "@/components/sections/social/FutureProofed";
import { ProjectCTA } from "@/components/sections/ProjectCTA";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "QYNT Social — Social Media & Influencer Agency in Delhi NCR",
  description:
    "Creator-paced social media management, Instagram Reels, influencer partnerships & viral brand campaigns in Noida, Delhi, Gurugram, and Greater Noida.",
  alternates: { canonical: "/social" },
  openGraph: {
    title: "QYNT Social — Social Media & Influencer Agency in Delhi NCR",
    description:
      "500M+ campaign impressions, 10,000+ yearly content pieces, and creator-led social growth across Noida, Delhi & Gurugram.",
    url: `${SITE_CONFIG.url.replace(/\/$/, "")}/social`,
  },
};

export default function SocialPage() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] overflow-x-hidden">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "QYNT Social — Social Media & Influencer Marketing",
            provider: { "@id": `${baseUrl}/#organization` },
            areaServed: ["Noida", "Delhi", "Gurugram", "Greater Noida"],
            description:
              "360-degree social media management, strategic influencer partnerships, commercial shoots, and high-impact digital campaigns.",
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "QYNT Social", path: "/social" },
          ]),
        ]}
      />
      <SocialHero />
      <SocialClients />
      <SocialStats />
      <ViralityToolkit />
      <FutureProofed />
      <ProjectCTA
        eyebrow="QYNT Social · Delhi NCR"
        title="Ready to turn your brand into a cultural staple?"
        ctaLabel="Plan Your Social Campaign"
      />
    </main>
  );
}
