import type { Metadata } from "next";
import { DevHero } from "@/components/sections/dev/DevHero";
import { DevStack } from "@/components/sections/dev/DevStack";
import { DevCapabilities } from "@/components/sections/dev/DevCapabilities";
import { DevProcess } from "@/components/sections/dev/DevProcess";
import { ProjectCTA } from "@/components/sections/ProjectCTA";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "QYNT Engineering — Web Development & Technical SEO in Noida",
  description:
    "Full-stack Next.js web applications, interactive digital platforms, and technical local SEO engineered in Noida for Delhi, Gurugram & Greater Noida brands.",
  alternates: { canonical: "/dev" },
  openGraph: {
    title: "QYNT Engineering — Web Development & Technical SEO in Noida",
    description:
      "High-performance Next.js, TypeScript, Cloud APIs & Schema-first SEO engineering built for Delhi NCR companies.",
    url: `${SITE_CONFIG.url.replace(/\/$/, "")}/dev`,
  },
};

export default function DevPage() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return (
    <main className="bg-[#09090b] min-h-screen text-[#fafafa] overflow-x-hidden">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "QYNT Engineering — Web Applications & Technical SEO",
            provider: { "@id": `${baseUrl}/#organization` },
            areaServed: ["Noida", "Delhi", "Gurugram", "Greater Noida"],
            description:
              "Next.js, React, TypeScript web engineering, technical local SEO architecture, and cloud deployment.",
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "QYNT Engineering", path: "/dev" },
          ]),
        ]}
      />
      <DevHero />
      <DevStack />
      <DevCapabilities />
      <DevProcess />
      <ProjectCTA
        eyebrow="QYNT Engineering · Delhi NCR"
        title="Ready to ship a faster website that ranks #1?"
        ctaLabel="Start an Engineering Sprint"
      />
    </main>
  );
}
