import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroller } from "@/components/ui/SmoothScroller";
import { JsonLd, buildGlobalSchema } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/seo/Analytics";
import { SITE_CONFIG } from "@/lib/seo-data";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "QYNT Creatives — Digital Marketing & Creative Agency in Delhi NCR",
    template: "%s | QYNT Creatives",
  },
  description:
    "Full-service digital marketing agency in Delhi NCR & India: Social Media, Performance Ads, Web & App Development, Ad Films, PR, Branding, Podcasts & Events.",
  keywords: [
    "QYNT Creatives",
    "Digital Marketing Agency in India",
    "Digital Marketing Agency in Delhi NCR",
    "Social Media Marketing Agency",
    "Performance Marketing Agency",
    "Website Development Company",
    "Web Application Development Services",
    "Ad Film Production Company",
    "PR Agency in India",
    "Branding Agency",
    "Podcast Production Company",
    "Event Marketing Agency",
    "Creative Agency in Noida",
    "Digital Marketing Agency Gurugram",
    "Creative Agency Greater Noida",
  ],
  authors: [{ name: "QYNT Creatives", url: SITE_CONFIG.url }],
  creator: "QYNT Creatives",
  publisher: "QYNT Creatives",
  alternates: {
    canonical: "/",
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "QYNT Creatives — Digital Marketing & Creative Agency in Delhi NCR",
    description:
      "Full-service creative, digital marketing & technology agency serving Noida, Delhi, Gurugram, Greater Noida, and India.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "QYNT Creatives — Full-Service Creative, Marketing & Tech Agency in Delhi NCR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QYNT Creatives — Digital Marketing & Creative Agency in Delhi NCR",
    description:
      "Social Media, Performance Ads, Web & App Development, Ad Films, PR, Branding, Podcasts & Events across Delhi NCR and India.",
    images: ["/opengraph-image"],
  },
  category: "Creative, Digital Marketing & Technology Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="dark">
      <head>
        <JsonLd data={buildGlobalSchema()} />
      </head>
      <body
        className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable} font-body antialiased bg-[#09090b] text-[#fafafa] selection:bg-[#e61e32] selection:text-white`}
      >
        <Analytics />
        <SmoothScroller>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroller>
      </body>
    </html>
  );
}
