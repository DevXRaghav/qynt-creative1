export const SITE_CONFIG = {
  name: "QYNT Creatives",
  legalName: "QYNT Creatives — Creative Agency, Film Production & Digital Marketing",
  url: process.env.APP_URL || "https://qyntcreatives.com",
  phone: "+91 95607 65957",
  phoneHref: "tel:+919560765957",
  email: "hello@qyntcreatives.com",
  instagram: "https://www.instagram.com/qyntcreatives/",
  instagramHandle: "@qyntcreatives",
  googleMapsUrl:
    "https://www.google.com/maps/place/Qynt+Creatives+%7C+Digital+Marketing+Agency,+Events+%26+More/@28.5480783,77.3508585,17z/data=!3m1!4b1!4m6!3m5!1s0x2278a3e975972491:0xcb4bb81ff581458a!8m2!3d28.5480783!4d77.3508585!16s%2Fg%2F11w2_7z5x9",
  address: {
    street: "C 902, Prateek Wisteria, Sector 77, Sector-45",
    city: "Noida",
    state: "Uttar Pradesh",
    postalCode: "201301",
    country: "IN",
    countryName: "India",
    plusCode: "G9X3+69 Noida",
    full: "C 902, Prateek Wisteria, Sector 77, Sector-45, Noida, Uttar Pradesh 201301, India",
  },
  geo: {
    latitude: 28.5480783,
    longitude: 77.3508585,
  },
  rating: {
    value: "5.0",
    count: "5",
  },
  founders: ["Raghav", "Manoj"],
  serviceAreas: ["Noida", "Delhi", "New Delhi", "Gurugram", "Greater Noida", "Delhi NCR"],
};

export interface CityHub {
  slug: "noida" | "delhi" | "gurugram" | "greater-noida";
  name: string;
  regionLabel: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  subheadline: string;
  intro: string;
  districts: string[];
  industries: string[];
  responseTime: string;
  highlightMetric: string;
  highlightLabel: string;
  deliverables: {
    title: string;
    detail: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const NCR_CITIES: CityHub[] = [
  {
    slug: "noida",
    name: "Noida",
    regionLabel: "Headquarters · Uttar Pradesh",
    seoTitle: "Creative & Digital Marketing Agency in Noida | QYNT",
    seoDescription:
      "QYNT Creatives is Noida's leading creative agency, ad film studio, social media & web engineering partner in Sector 77. Serving Sector 62, 18 & Expressway.",
    headline: "Creative agency and film studio headquartered in Noida.",
    subheadline: "Operating out of Sector 77 to power Noida's highest-growth consumer, tech, and real estate brands.",
    intro:
      "With our flagship production and strategy studio located in Sector 77, Noida, QYNT Creatives provides rapid on-location commercial shoots, high-volume video production, performance social campaigns, and custom Next.js engineering for ambitious companies across the Noida-Greater Noida corridor.",
    districts: [
      "Sector 77 & Sector 45 (HQ)",
      "Sector 62 IT Park",
      "Sector 18 Commercial Hub",
      "Noida-Greater Noida Expressway",
      "Sector 125–142 Corporate Belt",
      "Film City Sector 16A",
    ],
    industries: ["SaaS & IT Enterprises", "Real Estate & Luxury Living", "D2C Consumer Brands", "Healthcare & EdTech"],
    responseTime: "Same-day in-person studio consultations",
    highlightMetric: "48 hrs",
    highlightLabel: "Script-to-cut turnaround from our Noida studio",
    deliverables: [
      {
        title: "Ad Films & Commercial Production in Noida",
        detail:
          "Studio and on-location 4K/8K commercial shoots, AI-assisted brand films, CGI/VFX product reveals, and executive brand documentaries.",
      },
      {
        title: "Social Media & Influencer Growth",
        detail:
          "Platform-native Instagram Reels, YouTube Shorts, creator partnerships, and hyper-local paid acquisition tailored for Noida audiences.",
      },
      {
        title: "Web Engineering & Technical Local SEO",
        detail:
          "Fast Next.js websites engineered with structured Schema.org data, Google Business Profile alignment, and conversion-focused architecture.",
      },
    ],
    faqs: [
      {
        question: "Where is QYNT Creatives located in Noida?",
        answer:
          "Our headquarters is located at C 902, Prateek Wisteria, Sector 77, Sector-45, Noida, Uttar Pradesh 201301. We are open 24 hours for scheduled client shoots and strategy reviews.",
      },
      {
        question: "What services does QYNT Creatives offer to Noida businesses?",
        answer:
          "We deliver end-to-end commercial film production, AI video ads, 360-degree social media management, influencer campaigns, brand events, custom Next.js web development, and local SEO.",
      },
      {
        question: "How quickly can you start a shoot or campaign in Noida?",
        answer:
          "Because our creative, film, and engineering teams are based in-house in Noida, we can kick off discovery within 24 hours and deliver rapid-turnaround social reels in 48 hours.",
      },
    ],
  },
  {
    slug: "delhi",
    name: "Delhi",
    regionLabel: "National Capital Territory",
    seoTitle: "Top Creative, Film & Digital Marketing Agency in Delhi | QYNT",
    seoDescription:
      "Full-service creative agency in Delhi for ad films, viral social media, influencer marketing, SEO & web development across South Delhi, CP & Aerocity.",
    headline: "Culture-shaping films, social growth, and web systems for Delhi brands.",
    subheadline: "Partnering with heritage labels, hospitality leaders, and high-growth D2C founders across New Delhi.",
    intro:
      "Standing out in Delhi's competitive market takes sharper storytelling and faster execution. QYNT Creatives brings in-house cinema production, creator-first social campaigns, and technical SEO together so Delhi brands rank higher, convert faster, and dominate cultural attention.",
    districts: [
      "South Delhi (GK, Hauz Khas, Saket)",
      "Connaught Place & Central Delhi",
      "Aerocity & Vasant Kunj",
      "Okhla Industrial & Creative Hub",
      "Chanakyapuri & Lutyens Delhi",
      "West & North Delhi Retail Corridors",
    ],
    industries: ["Luxury Fashion & Beauty", "Hospitality & Fine Dining", "Consumer Retail & D2C", "Media & Entertainment"],
    responseTime: "On-site production crews across all Delhi zones",
    highlightMetric: "50M+",
    highlightLabel: "Organic views driven across Delhi NCR brand campaigns",
    deliverables: [
      {
        title: "Delhi Brand Films & Fashion Shoots",
        detail:
          "Editorial lookbooks, high-contrast commercial films, luxury hospitality reels, and outdoor launch campaigns filmed across Delhi.",
      },
      {
        title: "Delhi Influencer & Creator Campaigns",
        detail:
          "Curated collaborations with Delhi's top lifestyle, tech, food, and fashion creators backed by measurable reach and attribution.",
      },
      {
        title: "High-Ranking Digital Platforms & SEO",
        detail:
          "Search-first e-commerce storefronts, corporate web platforms, and local Delhi SEO built to capture high-intent regional buyers.",
      },
    ],
    faqs: [
      {
        question: "Does QYNT Creatives handle on-location shoots in South and Central Delhi?",
        answer:
          "Yes. Our Noida-based film and photography crews shoot daily across South Delhi, Connaught Place, Aerocity, Okhla, and surrounding NCR venues with full cinema lighting and camera packages.",
      },
      {
        question: "Can QYNT help our Delhi business rank #1 on Google Search?",
        answer:
          "We pair technical Next.js performance, clean Schema.org markup, geo-targeted service pages, and content authority campaigns to build sustainable top rankings across Delhi NCR.",
      },
      {
        question: "Do you work with luxury hospitality and retail brands in Delhi?",
        answer:
          "Yes. We produce high-craft visual campaigns, launch events, creator seeding, and direct-booking digital experiences for hospitality, beauty, fashion, and retail leaders.",
      },
    ],
  },
  {
    slug: "gurugram",
    name: "Gurugram",
    regionLabel: "Haryana · Corporate & Startup Hub",
    seoTitle: "Creative, Video & Digital Marketing Agency in Gurugram | QYNT",
    seoDescription:
      "QYNT Creatives partners with Gurugram startups and enterprises across Cyber Hub, DLF & Golf Course Road for brand films, social growth, web apps & SEO.",
    headline: "Enterprise web engineering, video production, and growth for Gurugram.",
    subheadline: "Built for venture-backed startups, fintech innovators, and global enterprises across Cyber City and Golf Course Road.",
    intro:
      "Gurugram moves at venture speed. QYNT Creatives operates as an integrated creative and technical partner for Gurugram leadership teams—delivering product launch films, B2B & consumer social engines, and high-converting Next.js digital platforms without agency bloat.",
    districts: [
      "DLF Cyber City & Cyber Hub",
      "Golf Course Road & Extension",
      "Udyog Vihar Enterprise Zone",
      "MG Road & Sector 29",
      "Sohna Road Business Park",
      "DLF Phases 1 to 5",
    ],
    industries: ["FinTech & Enterprise SaaS", "Mobility & EV Startups", "Corporate Leadership & Consulting", "Premium Real Estate"],
    responseTime: "Dedicated NCR account & production dispatch",
    highlightMetric: "300%",
    highlightLabel: "Average engagement lift for partner digital launches",
    deliverables: [
      {
        title: "Product Launch Films & 3D Explainers",
        detail:
          "High-impact commercial films, 3D CGI product showcases, and founder narrative videos tailored for enterprise buyers and investors.",
      },
      {
        title: "Performance Social & B2B Authority",
        detail:
          "Executive LinkedIn growth, Instagram/YouTube brand channels, and paid acquisition engineered around measurable pipeline outcomes.",
      },
      {
        title: "Full-Stack Web Apps & Technical SEO",
        detail:
          "Modern React, Next.js, and TypeScript applications built for Core Web Vitals speed, enterprise security, and top Gurugram search visibility.",
      },
    ],
    faqs: [
      {
        question: "Does QYNT Creatives work with SaaS and enterprise teams in Cyber City Gurugram?",
        answer:
          "Yes. We regularly partner with Gurugram startups and multinational offices across Cyber City, Udyog Vihar, and Golf Course Road for product launch films, web platforms, and growth campaigns.",
      },
      {
        question: "Can QYNT manage both our website engineering and video marketing?",
        answer:
          "Yes. Having QYNT Films, QYNT Social, and QYNT Engineering under one roof eliminates handoff delays and keeps your visual identity consistent across every channel.",
      },
      {
        question: "How do you measure ROI for Gurugram marketing engagements?",
        answer:
          "Every campaign is anchored to concrete KPIs—qualified inbound leads, organic search impressions, video completion rates, and conversion velocity.",
      },
    ],
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    regionLabel: "Uttar Pradesh · Industrial & Education Corridor",
    seoTitle: "Creative & Digital Marketing Agency in Greater Noida | QYNT",
    seoDescription:
      "Leading creative, film production, social media, web development & SEO agency serving Greater Noida, Pari Chowk, Knowledge Park & Noida Extension.",
    headline: "Full-stack creative and digital growth across Greater Noida.",
    subheadline: "Minutes from our Sector 77 studio—serving universities, real estate townships, expos, and manufacturing leaders.",
    intro:
      "As Greater Noida rapidly expands across Knowledge Park, Pari Chowk, Techzone, and the Jewar Airport corridor, brands need modern digital authority to capture regional and national demand. QYNT Creatives delivers studio-grade films, event coverage, web platforms, and local SEO right in your backyard.",
    districts: [
      "Knowledge Park I–V",
      "Pari Chowk & Alpha/Beta/Gamma Sectors",
      "Greater Noida West (Noida Extension)",
      "India Expo Mart & Exhibition Zone",
      "Techzone 4 & IT/ITES Plots",
      "Yamuna Expressway & Jewar Corridor",
    ],
    industries: ["Real Estate & Townships", "Universities & EdTech", "Exhibitions & Corporate Events", "Industrial & EV Manufacturing"],
    responseTime: "20-minute rapid dispatch from Sector 77 Noida HQ",
    highlightMetric: "700+",
    highlightLabel: "Monthly video capacity across our in-house NCR studio",
    deliverables: [
      {
        title: "Real Estate, Campus & Expo Films",
        detail:
          "Architectural walkthrough films, drone cinematography, exhibition coverage at India Expo Mart, and high-converting project launch ads.",
      },
      {
        title: "Hyper-Local Lead Generation & Social",
        detail:
          "Targeted Meta, Google, Instagram, and YouTube campaigns designed to drive site visits, admissions, and qualified inquiries in Greater Noida.",
      },
      {
        title: "Modern Websites & Greater Noida SEO",
        detail:
          "High-speed, mobile-first Next.js websites structured to rank at the top of Google Maps and organic search across Greater Noida and Noida West.",
      },
    ],
    faqs: [
      {
        question: "How close is QYNT Creatives to Greater Noida and Noida Extension?",
        answer:
          "Our Sector 77 Noida studio sits directly adjacent to Noida Extension (Greater Noida West) and is 20 minutes from Pari Chowk and Knowledge Park, enabling seamless on-site production.",
      },
      {
        question: "Do you produce corporate event films for India Expo Mart in Greater Noida?",
        answer:
          "Yes. Our film crews provide multi-camera event coverage, same-day highlight reels, exhibitor brand videos, and real-time social media publishing for expos and summits.",
      },
      {
        question: "Can QYNT improve local Google rankings for Greater Noida businesses?",
        answer:
          "Yes. We build technically sound, locally optimized landing pages, Schema.org LocalBusiness markup, and consistent NCR citation profiles to capture top regional search intent.",
      },
    ],
  },
];

export const HOME_FAQS = [
  {
    question: "Why is QYNT Creatives rated among the top creative agencies in Delhi NCR?",
    answer:
      "QYNT Creatives unites an in-house film production studio (700+ monthly videos), a creator-led social & influencer division, and a full-stack Next.js engineering team under one roof in Sector 77, Noida—serving Delhi, Noida, Gurugram, and Greater Noida with unmatched speed and craft.",
  },
  {
    question: "Which cities in Delhi NCR does QYNT Creatives serve?",
    answer:
      "We are headquartered in Noida (Sector 77) and operate dedicated on-location production, strategy, and client teams across Delhi (South Delhi, CP, Aerocity), Gurugram (Cyber Hub, Golf Course Road, DLF), Greater Noida (Knowledge Park, Pari Chowk, Noida West), and pan-India.",
  },
  {
    question: "What services are included in the QYNT ecosystem?",
    answer:
      "Our ecosystem spans three specialized divisions: QYNT Films (ad films, AI commercials, 3D/CGI, reels), QYNT Social (social media management, influencer campaigns, outdoor & brand events), and QYNT Engineering (Next.js web applications, interactive digital platforms, and technical SEO).",
  },
  {
    question: "How do I start a project or book a studio consultation with QYNT?",
    answer:
      "You can submit your project brief directly through our contact form below, call us at +91 95607 65957, or email hello@qyntcreatives.com. Our team responds within 4 business hours to schedule a discovery call or in-person meeting at our Noida studio.",
  },
];

export const CITATION_DIRECTORIES = [
  {
    id: "gbp",
    name: "Google Business Profile",
    category: "Local Map Pack #1",
    impact: "Critical",
    url: "https://business.google.com/",
    action: "Verify categories (Advertising Agency, Video Production Service, Website Designer), add Noida/Delhi/Gurugram/Greater Noida service areas, upload weekly project reels, and request client reviews mentioning city + service.",
  },
  {
    id: "clutch",
    name: "Clutch.co",
    category: "High-DA Agency Directory",
    impact: "High Authority",
    url: "https://clutch.co/",
    action: "Create verified agency profile listing Noida HQ, Delhi NCR coverage, portfolio case studies, and collect verified B2B client reviews for do-follow authority.",
  },
  {
    id: "designrush",
    name: "DesignRush",
    category: "Creative & Web Ranking",
    impact: "High Authority",
    url: "https://www.designrush.com/",
    action: "Submit QYNT Creatives under Top Digital Marketing Agencies in Delhi NCR & Video Production Companies in India.",
  },
  {
    id: "goodfirms",
    name: "GoodFirms",
    category: "Tech & Marketing Directory",
    impact: "High Authority",
    url: "https://www.goodfirms.co/",
    action: "List QYNT Dev & Digital Marketing services with exact NAP matching C 902, Prateek Wisteria, Sector 77, Noida.",
  },
  {
    id: "crunchbase",
    name: "Crunchbase",
    category: "Brand Entity Graph",
    impact: "Knowledge Panel",
    url: "https://www.crunchbase.com/",
    action: "Establish QYNT Creatives organization entity with founders Raghav & Manoj, Noida HQ, website URL, and Instagram sameAs link.",
  },
  {
    id: "ambitionbox",
    name: "AmbitionBox & Glassdoor India",
    category: "SERP Brand Trust",
    impact: "Knowledge Panel",
    url: "https://www.ambitionbox.com/",
    action: "Claim company profile so Google displays verified web reviews in your Knowledge Panel (matching top agencies).",
  },
  {
    id: "linkedin",
    name: "LinkedIn Company Page",
    category: "Social Entity & Sitelinks",
    impact: "Critical",
    url: "https://www.linkedin.com/",
    action: "Publish weekly NCR case studies linking back to /films, /social, /dev, and /locations/* landing pages.",
  },
  {
    id: "justdial",
    name: "Justdial & Sulekha NCR",
    category: "Local Indian Citations",
    impact: "Local NCR Boost",
    url: "https://www.justdial.com/",
    action: "Maintain 100% identical NAP (Name, Sector 77 Noida Address, +91 95607 65957) across Noida, Delhi, Gurugram & Greater Noida listings.",
  },
];
