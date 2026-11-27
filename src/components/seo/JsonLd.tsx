import { SITE_CONFIG } from "@/lib/seo-data";

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildGlobalSchema() {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  return [
    {
      "@context": "https://schema.org",
      "@type": ["AdvertisingAgency", "LocalBusiness", "ProfessionalService"],
      "@id": `${baseUrl}/#organization`,
      name: SITE_CONFIG.name,
      alternateName: ["QYNT", "QYNT Films", "QYNT Social", "QYNT Dev"],
      legalName: SITE_CONFIG.legalName,
      url: baseUrl,
      logo: `${baseUrl}/images/qynt_logo_original.png`,
      image: `${baseUrl}/opengraph-image`,
      description:
        "AI-native creative agency, ad film studio, social media marketing & full-stack web engineering partner serving Delhi, Noida, Gurugram, and Greater Noida.",
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
      priceRange: "₹₹₹",
      founders: SITE_CONFIG.founders.map((name) => ({
        "@type": "Person",
        name,
      })),
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address.street,
        addressLocality: SITE_CONFIG.address.city,
        addressRegion: SITE_CONFIG.address.state,
        postalCode: SITE_CONFIG.address.postalCode,
        addressCountry: SITE_CONFIG.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_CONFIG.geo.latitude,
        longitude: SITE_CONFIG.geo.longitude,
      },
      hasMap: SITE_CONFIG.googleMapsUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Noida" },
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "New Delhi" },
        { "@type": "City", name: "Gurugram" },
        { "@type": "City", name: "Greater Noida" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_CONFIG.rating.value,
        reviewCount: SITE_CONFIG.rating.count,
        bestRating: "5",
        worstRating: "1",
      },
      sameAs: [SITE_CONFIG.instagram, SITE_CONFIG.googleMapsUrl],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "QYNT Creatives Services in Delhi NCR",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "QYNT Films — Ad Films, AI Commercials & CGI Production",
              url: `${baseUrl}/films`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "QYNT Social — Social Media, Influencer Marketing & Viral Campaigns",
              url: `${baseUrl}/social`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "QYNT Engineering — Next.js Web Development & Technical SEO",
              url: `${baseUrl}/dev`,
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: SITE_CONFIG.name,
      url: baseUrl,
      publisher: { "@id": `${baseUrl}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${baseUrl}/#navigation`,
      name: "Primary Navigation",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "QYNT Films",
          description: "Ad films, AI commercials, CGI/VFX & 700+ monthly videos in Delhi NCR.",
          url: `${baseUrl}/films`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "QYNT Social",
          description: "Social media management, influencer partnerships & viral brand campaigns.",
          url: `${baseUrl}/social`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "QYNT Engineering",
          description: "Next.js web applications, digital IPs & high-ranking technical SEO.",
          url: `${baseUrl}/dev`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "Noida Studio HQ",
          description: "Creative & digital marketing agency headquartered in Sector 77, Noida.",
          url: `${baseUrl}/locations/noida`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "Delhi & Gurugram",
          description: "Creative production and growth agency serving Delhi, Gurugram & Greater Noida.",
          url: `${baseUrl}/locations/delhi`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 6,
          name: "Press & Partner Kit",
          description: "Official QYNT Creatives press kit, brand assets, and verified partner badges.",
          url: `${baseUrl}/press-kit`,
        },
      ],
    },
  ];
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
