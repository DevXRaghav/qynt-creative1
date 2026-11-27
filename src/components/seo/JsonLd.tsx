import { SITE_CONFIG } from "@/lib/seo-data";
import { SERVICE_CATEGORIES } from "@/lib/services-data";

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
      "@type": ["Organization", "AdvertisingAgency", "LocalBusiness", "ProfessionalService"],
      "@id": `${baseUrl}/#organization`,
      name: SITE_CONFIG.name,
      alternateName: ["QYNT", "QYNT Films", "QYNT Social", "QYNT Engineering"],
      legalName: SITE_CONFIG.legalName,
      url: baseUrl,
      logo: `${baseUrl}/assets/aistudio/Qynt_LOGO_fcec9fb0.jpg`,
      image: `${baseUrl}/opengraph-image`,
      description:
        "Full-service creative, digital marketing, performance ads, web & app development, ad films, PR, branding, podcast production, and event marketing agency in Delhi NCR & India.",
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
        { "@type": "Country", name: "India" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
        { "@type": "City", name: "Noida" },
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "New Delhi" },
        { "@type": "City", name: "Gurugram" },
        { "@type": "City", name: "Greater Noida" },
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
        name: "QYNT Creatives Full-Service Catalog",
        itemListElement: SERVICE_CATEGORIES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            serviceType: service.primaryKeyword,
            description: service.seoDescription,
            url: `${baseUrl}/services/${service.slug}`,
          },
        })),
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
          name: "Services",
          description:
            "Social Media, Performance Marketing, Web Development, Ad Films, PR, Branding, Podcasts & Events.",
          url: `${baseUrl}/services`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "Social Media & Digital Marketing",
          description: "Social media strategy, Reels creation, platform marketing & community growth.",
          url: `${baseUrl}/services/social-media-digital-marketing`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Performance Marketing",
          description: "Meta Ads, Google Ads, lead generation & paid campaign optimisation.",
          url: `${baseUrl}/services/performance-marketing`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "Website & Web App Development",
          description: "Next.js business websites, e-commerce, custom web apps & UI/UX design.",
          url: `${baseUrl}/services/website-web-application-development`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "Ad Films & Video Production",
          description: "High-quality ad films, brand films, promotional videos & commercial production.",
          url: `${baseUrl}/services/ad-films-video-production`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 6,
          name: "Public Relations, Branding, Podcasts & Events",
          description: "PR agency in India, brand identity, video podcasts & experiential event marketing.",
          url: `${baseUrl}/services/branding-creative-strategy`,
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
