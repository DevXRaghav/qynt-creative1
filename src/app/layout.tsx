import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroller } from "@/components/ui/SmoothScroller";
import { JsonLd, buildGlobalSchema } from "@/components/seo/JsonLd";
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
    default: "QYNT Creatives — Creative Agency in Delhi, Noida & Gurugram",
    template: "%s | QYNT Creatives",
  },
  description:
    "QYNT Creatives is an AI-native creative agency, ad film studio, social growth & web engineering partner serving Noida, Delhi, Gurugram, and Greater Noida.",
  keywords: [
    "QYNT Creatives",
    "creative agency in Noida",
    "digital marketing agency in Noida",
    "creative agency in Delhi",
    "digital marketing agency in Gurugram",
    "video production studio Greater Noida",
    "ad film agency Delhi NCR",
    "social media marketing Noida",
    "influencer marketing agency Delhi",
    "Next.js web development agency Noida",
    "SEO agency Delhi NCR",
  ],
  authors: [{ name: "QYNT Creatives", url: SITE_CONFIG.url }],
  creator: "QYNT Creatives",
  publisher: "QYNT Creatives",
  alternates: {
    canonical: "/",
  },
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
    title: "QYNT Creatives — Creative Agency in Delhi, Noida & Gurugram",
    description:
      "AI-native ad film production, social media growth, and full-stack web engineering headquartered in Sector 77, Noida serving all of Delhi NCR.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "QYNT Creatives — Delhi NCR Creative, Film & Digital Growth Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QYNT Creatives — Creative Agency in Delhi, Noida & Gurugram",
    description:
      "700+ monthly videos, viral social campaigns & custom web platforms built for ambitious Delhi NCR brands.",
    images: ["/opengraph-image"],
  },
  category: "Creative & Digital Marketing Agency",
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
        <SmoothScroller>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroller>
      </body>
    </html>
  );
}
