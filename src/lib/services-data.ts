export interface SubService {
  slug: string;
  name: string;
  summary: string;
  deliverables: string[];
}

export interface ServiceCaseStudy {
  client: string;
  location: string;
  metric: string;
  metricLabel: string;
  summary: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceCategory {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  tagline: string;
  primaryKeyword: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroHeadline: string;
  heroIntro: string;
  highlightMetric: string;
  highlightLabel: string;
  ctaLabel: "Let's Talk" | "Get a Quote" | "Start a Project";
  mediaType?: "video" | "image";
  mediaSrc?: string;
  mediaAlt?: string;
  subServices: SubService[];
  approach: ServiceProcessStep[];
  benefits: { title: string; detail: string }[];
  caseStudies: ServiceCaseStudy[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "social-media-digital-marketing",
    index: "01",
    name: "Social Media & Digital Marketing",
    shortName: "Social Media & Digital",
    tagline: "Creator-paced social engines, content calendars, and community growth.",
    primaryKeyword: "Social Media Marketing Agency",
    seoTitle: "Social Media Marketing Agency in Delhi NCR & India | QYNT",
    seoDescription:
      "Full-service social media marketing agency in Noida, Delhi & Gurugram. Strategy, Reels content creation, platform marketing & community growth that converts.",
    keywords: [
      "Social Media Marketing Agency",
      "Digital Marketing Agency in Delhi NCR",
      "Digital Marketing Agency in India",
      "Social Media Management Noida",
      "Content Creation Agency Delhi",
      "Instagram Marketing Gurugram",
    ],
    heroHeadline: "Social media and digital marketing built to earn attention every day.",
    heroIntro:
      "As a full-service social media marketing agency in Delhi NCR, QYNT Creatives combines creator-style storytelling, disciplined editorial strategy, and real-time community management so your brand stays relevant across Instagram, YouTube, LinkedIn, and X.",
    highlightMetric: "500M+",
    highlightLabel: "Organic & social impressions generated across partner campaigns",
    ctaLabel: "Start a Project",
    mediaType: "video",
    mediaSrc: "/Video-28440.mp4",
    mediaAlt: "QYNT Creatives social media reels and creator campaign production",
    subServices: [
      {
        slug: "social-media-management",
        name: "Social Media Management",
        summary:
          "End-to-end daily publishing, grid curation, trend execution, and monthly analytics across every active brand channel.",
        deliverables: [
          "Monthly editorial & campaign calendar",
          "Daily Reels, carousels & Stories publishing",
          "Weekly KPI & audience retention reports",
        ],
      },
      {
        slug: "social-media-strategy",
        name: "Social Media Strategy",
        summary:
          "Research-backed channel roadmaps that align audience psychology, brand voice, and commercial growth milestones.",
        deliverables: [
          "Competitor & Delhi NCR market audit",
          "Content pillars & tone-of-voice playbook",
          "Quarterly growth & funnel benchmarks",
        ],
      },
      {
        slug: "content-creation",
        name: "Content Creation",
        summary:
          "In-house studio shoots, vertical video production, graphic design systems, and copywriting built for scroll-stopping retention.",
        deliverables: [
          "4K vertical Reels & YouTube Shorts shoots",
          "Editorial product photography & lookbooks",
          "Design templates & motion graphics",
        ],
      },
      {
        slug: "platform-specific-marketing",
        name: "Platform-specific Marketing",
        summary:
          "Native creative formats engineered specifically for Instagram Reels, YouTube Shorts, LinkedIn thought leadership, and X PR buzz.",
        deliverables: [
          "Instagram aesthetic & viral audio engineering",
          "LinkedIn founder & B2B pipeline positioning",
          "YouTube channel packaging & thumbnail CTR craft",
        ],
      },
      {
        slug: "community-management",
        name: "Community Management",
        summary:
          "Active audience moderation, DM conversion workflows, brand advocacy programs, and real-time social listening.",
        deliverables: [
          "Rapid comment & DM response workflows",
          "Creator seeding & UGC community loops",
          "Sentiment tracking & reputation alerts",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Channel & Audience Audit",
        description: "We diagnose drop-off points, competitor whitespace, and buyer intent across your social and digital footprint.",
      },
      {
        step: "02",
        title: "Content Pillar Architecture",
        description: "We design repeatable formats—authority, culture, product proof, and conversion—tailored natively per platform.",
      },
      {
        step: "03",
        title: "In-House Studio Production",
        description: "Our Noida studio team shoots, edits, grades, and schedules batches weekly with 48-hour rapid trend capability.",
      },
      {
        step: "04",
        title: "Retention & Revenue Iteration",
        description: "We optimize hooks, watch time, saves, and profile-to-lead conversion rates every sprint.",
      },
    ],
    benefits: [
      {
        title: "In-House Shoot & Edit Team in Noida",
        detail: "Zero reliance on slow external vendors—your Reels, photography, and graphics are produced under one Delhi NCR roof.",
      },
      {
        title: "Creator-Native Pacing",
        detail: "We build content that feels native to modern feeds instead of stale corporate stock templates.",
      },
      {
        title: "Full-Funnel Attribution",
        detail: "Every campaign ties organic reach directly to website traffic, DMs, and qualified sales inquiries.",
      },
    ],
    caseStudies: [
      {
        client: "UrbanPulse Lifestyle",
        location: "Noida & South Delhi",
        metric: "300%",
        metricLabel: "Engagement & DM lead lift in 90 days",
        summary: "Rebuilt Instagram Reels cadence with 48-hour trend shoots from our Sector 77 studio.",
      },
      {
        client: "National Entertainment IP",
        location: "Delhi NCR & Pan-India",
        metric: "50M+",
        metricLabel: "Organic video views across Reels & Shorts",
        summary: "Produced multi-episode social series and creator seeding around flagship talent.",
      },
    ],
    faqs: [
      {
        question: "What makes QYNT Creatives a leading social media marketing agency in Delhi NCR?",
        answer:
          "Unlike agencies that outsource shoots, QYNT runs an in-house video, photography, design, and strategy studio in Noida—allowing faster execution across Delhi, Noida, Gurugram, and Greater Noida.",
      },
      {
        question: "Do you handle both organic social media management and studio shoots?",
        answer:
          "Yes. Our retainers cover strategy, on-location or studio shoots, video editing, graphic design, copywriting, publishing, and community management.",
      },
      {
        question: "Which platforms do you manage for brands in India?",
        answer:
          "We manage Instagram, YouTube, LinkedIn, Facebook, X, and Pinterest with native formats tailored to each platform's discovery algorithm.",
      },
    ],
    relatedSlugs: ["performance-marketing", "ad-films-video-production", "branding-creative-strategy"],
  },
  {
    slug: "performance-marketing",
    index: "02",
    name: "Performance Marketing",
    shortName: "Performance Marketing",
    tagline: "Data-backed Meta Ads, Google Ads, and high-intent lead generation funnels.",
    primaryKeyword: "Performance Marketing Agency",
    seoTitle: "Performance Marketing Agency in Delhi NCR & India | QYNT",
    seoDescription:
      "ROI-focused performance marketing agency in Noida, Delhi & Gurugram. High-converting Meta Ads, Google Ads, lead generation & paid campaign optimisation.",
    keywords: [
      "Performance Marketing Agency",
      "Digital Marketing Agency in Delhi NCR",
      "Meta Ads Agency Noida",
      "Google Ads Agency Gurugram",
      "Lead Generation Agency Delhi",
      "Paid Advertising Agency India",
    ],
    heroHeadline: "Performance marketing engineered for lower CAC and compounding ROAS.",
    heroIntro:
      "Clicks don't pay the bills—qualified pipeline and profitable orders do. As a performance marketing agency serving Delhi NCR and pan-India brands, QYNT pairs creative testing velocity with disciplined Meta and Google Ads media buying.",
    highlightMetric: "4.2x",
    highlightLabel: "Average blended ROAS across scaled consumer & B2B accounts",
    ctaLabel: "Get a Quote",
    mediaType: "image",
    mediaSrc: "/images/qynt_3d_centerpiece.png",
    mediaAlt: "QYNT Creatives performance marketing and conversion growth systems",
    subServices: [
      {
        slug: "meta-ads",
        name: "Meta Ads",
        summary:
          "Full-funnel Instagram and Facebook ad systems fueled by high-retention UGC, studio video ads, and rapid hook testing.",
        deliverables: [
          "Prospecting, retargeting & Advantage+ architecture",
          "Weekly creative refreshes from our in-house studio",
          "CAPI & Pixel server-side event tracking",
        ],
      },
      {
        slug: "google-ads",
        name: "Google Ads",
        summary:
          "High-intent Search, Performance Max, YouTube, and Local Maps ads capturing active buyers across Noida, Delhi, Gurugram, and India.",
        deliverables: [
          "Exact-intent keyword & negative-match hygiene",
          "Geo-fenced NCR Search & Local Services ads",
          "Landing page Quality Score & conversion alignment",
        ],
      },
      {
        slug: "lead-generation-campaigns",
        name: "Lead Generation Campaigns",
        summary:
          "Predictable B2B, real estate, healthcare, and education inquiry engines integrated directly with your CRM and WhatsApp desk.",
        deliverables: [
          "High-converting custom landing pages",
          "Lead qualification forms & CRM webhook routing",
          "Cost-per-qualified-lead (CPQL) optimization",
        ],
      },
      {
        slug: "paid-advertising-campaign-optimisation",
        name: "Paid Advertising & Campaign Optimisation",
        summary:
          "Continuous bid management, attribution modeling, creative fatigue detection, and budget scaling across paid channels.",
        deliverables: [
          "GA4 & Looker live performance dashboards",
          "A/B creative & landing page split testing",
          "Weekly pacing, MER & CAC audit reviews",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Tracking & Funnel Hygiene",
        description: "We configure GA4, Meta Conversions API, Google Tag Manager, and CRM attribution before spending a single rupee.",
      },
      {
        step: "02",
        title: "High-Velocity Ad Creative",
        description: "Our film and design teams produce multiple hook variations so ad performance never stalls from creative fatigue.",
      },
      {
        step: "03",
        title: "Structured Media Buying",
        description: "We separate testing budgets from scaling campaigns across Noida, Delhi, Gurugram, and national target cohorts.",
      },
      {
        step: "04",
        title: "Daily Bid & CRO Scaling",
        description: "We prune wasted spend daily and optimize landing pages to turn more clicks into booked calls and purchases.",
      },
    ],
    benefits: [
      {
        title: "Creative + Media Buying Under One Roof",
        detail: "In modern paid media, creative is the targeting. Our in-house film studio gives your ads an unfair advantage.",
      },
      {
        title: "Transparent Ad Account Ownership",
        detail: "You retain 100% ownership of your Meta Business Manager, Google Ads accounts, pixels, and first-party audience data.",
      },
      {
        title: "Hyper-Local NCR Precision",
        detail: "Pinpoint targeting across South Delhi, Cyber City Gurugram, Noida Expressway, and Greater Noida micro-markets.",
      },
    ],
    caseStudies: [
      {
        client: "NCR Luxury Real Estate Developer",
        location: "Noida Expressway & Greater Noida",
        metric: "62%",
        metricLabel: "Reduction in cost per qualified site visit",
        summary: "Combined Google Search intent capture with vertical walkthrough Meta video ads and WhatsApp instant routing.",
      },
      {
        client: "D2C Skincare Brand",
        location: "Delhi NCR & Pan-India",
        metric: "4.6x",
        metricLabel: "Sustained Meta + Google blended ROAS",
        summary: "Shipped 18 new ad creatives per month paired with dedicated checkout landing pages.",
      },
    ],
    faqs: [
      {
        question: "How quickly can QYNT Creatives launch Meta and Google Ads campaigns?",
        answer:
          "After tracking setup and creative alignment, initial testing campaigns typically go live within 5 to 7 business days.",
      },
      {
        question: "Do you create the ad videos and landing pages as well?",
        answer:
          "Yes. Our in-house video production, design, and Next.js engineering teams build high-converting ad creatives and dedicated landing pages.",
      },
      {
        question: "What minimum monthly ad budget works best for Delhi NCR lead generation?",
        answer:
          "We tailor campaign structures for growth-stage startups and enterprise brands alike, recommending budgets aligned to your category CPC and target monthly lead volume.",
      },
    ],
    relatedSlugs: ["website-web-application-development", "social-media-digital-marketing", "ad-films-video-production"],
  },
  {
    slug: "website-web-application-development",
    index: "03",
    name: "Website & Web Application Development",
    shortName: "Web & App Development",
    tagline: "Fast Next.js websites, e-commerce stores, custom web apps, and UI/UX systems.",
    primaryKeyword: "Website Development Company",
    seoTitle: "Website & Web Application Development Company India | QYNT",
    seoDescription:
      "Modern website development company & web application development services in Noida, Delhi & Gurugram. Next.js, e-commerce, UI/UX design & technical SEO.",
    keywords: [
      "Website Development Company",
      "Web Application Development Services",
      "Next.js Development Agency Noida",
      "Ecommerce Website Development Delhi NCR",
      "UI UX Design Agency Gurugram",
      "Custom Web App Development India",
    ],
    heroHeadline: "Websites and custom web applications built for speed, craft, and #1 search rankings.",
    heroIntro:
      "Your website is your highest-leverage sales channel. QYNT Engineering builds ultra-fast Next.js business websites, conversion-first e-commerce storefronts, and scalable custom web applications with Core Web Vitals and Schema.org SEO baked in from line one.",
    highlightMetric: "99+",
    highlightLabel: "Core Web Vitals & technical SEO architecture score",
    ctaLabel: "Start a Project",
    mediaType: "image",
    mediaSrc: "/images/qynt_3d_centerpiece.png",
    mediaAlt: "QYNT Creatives web application development and UI UX engineering",
    subServices: [
      {
        slug: "business-website-development",
        name: "Business Website Development",
        summary:
          "Authoritative corporate and agency flagship websites engineered for instant load speed, mobile ergonomics, and organic search dominance.",
        deliverables: [
          "Next.js SSR/SSG architecture for rapid indexing",
          "Schema.org LocalBusiness & Service JSON-LD",
          "CMS integration & validated lead capture forms",
        ],
      },
      {
        slug: "ecommerce-website-development",
        name: "E-commerce Website Development",
        summary:
          "High-converting online stores on Next.js, Shopify headless, or custom stacks built to maximize checkout completion and AOV.",
        deliverables: [
          "Fast catalog search, filtering & cart UX",
          "Razorpay, Stripe, UPI & shipping integrations",
          "Product Schema markup & GA4 e-commerce tracking",
        ],
      },
      {
        slug: "custom-web-applications",
        name: "Custom Web Applications",
        summary:
          "Full-stack SaaS portals, client dashboards, booking platforms, and internal workflow tools built on React, TypeScript, Node.js, and PostgreSQL.",
        deliverables: [
          "Scalable REST/GraphQL APIs & database schemas",
          "Role-based authentication & security hardening",
          "Cloud deployment on Vercel, AWS or GCP",
        ],
      },
      {
        slug: "ui-ux-design",
        name: "UI/UX Design",
        summary:
          "Research-driven wireframes, interactive Figma prototypes, and scalable design systems crafted for clarity and conversion.",
        deliverables: [
          "User journey mapping & information architecture",
          "Interactive desktop & mobile Figma prototypes",
          "WCAG AA accessible component libraries",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Architecture & SEO Blueprint",
        description: "We define sitemap hierarchy, target keywords, user flows, and database models before designing screens.",
      },
      {
        step: "02",
        title: "UI/UX Prototyping",
        description: "Interactive Figma designs let your stakeholders approve every layout, typography choice, and responsive breakpoint.",
      },
      {
        step: "03",
        title: "Full-Stack Sprint Engineering",
        description: "We ship clean TypeScript and Next.js code in transparent two-week sprints with live staging URLs.",
      },
      {
        step: "04",
        title: "Speed Audit & Search Launch",
        description: "Lighthouse optimization, XML sitemap submission, GA4 setup, and zero-downtime cloud deployment.",
      },
    ],
    benefits: [
      {
        title: "SEO-First Engineering",
        detail: "Clean semantic HTML, dynamic sitemaps, canonical tags, and structured data come standard—never bolted on later.",
      },
      {
        title: "Modern Stack, Zero Bloat",
        detail: "We engineer on Next.js, React 19, TypeScript, and Tailwind CSS so your platform stays fast and maintainable.",
      },
      {
        title: "Integrated Brand & Media Assets",
        detail: "Need custom product photography, 3D visuals, or hero films for your site? Our Noida studio creates them in parallel.",
      },
    ],
    caseStudies: [
      {
        client: "Nexus Dynamics",
        location: "Gurugram Cyber City",
        metric: "2.4x",
        metricLabel: "Inbound demo conversion rate after rebuild",
        summary: "Replaced a sluggish legacy site with a sub-second Next.js architecture and interactive product flows.",
      },
      {
        client: "Regional Multi-City Service Brand",
        location: "Noida, Delhi & Greater Noida",
        metric: "140%",
        metricLabel: "Organic non-branded search traffic lift in 6 months",
        summary: "Engineered geo-targeted NCR landing pages, Schema.org markup, and Core Web Vitals optimization.",
      },
    ],
    faqs: [
      {
        question: "Why choose QYNT Creatives as your website development company in Delhi NCR?",
        answer:
          "We combine senior full-stack engineers with in-house UI/UX designers, brand filmmakers, and technical SEO specialists—delivering sites that look distinctive and rank competitively.",
      },
      {
        question: "Do you build custom web applications as well as marketing websites?",
        answer:
          "Yes. Our web application development services cover SaaS dashboards, booking engines, client portals, e-commerce stores, and AI-enabled business tools.",
      },
      {
        question: "Will my new website be SEO-ready and mobile responsive?",
        answer:
          "Every build ships mobile-first, WCAG AA contrast compliant, with custom metadata, structured JSON-LD schema, XML sitemap, and Google Analytics 4 readiness.",
      },
    ],
    relatedSlugs: ["performance-marketing", "branding-creative-strategy", "social-media-digital-marketing"],
  },
  {
    slug: "ad-films-video-production",
    index: "04",
    name: "Ad Films & Video Production",
    shortName: "Ad Films & Video",
    tagline: "Broadcast TVCs, brand films, AI commercials, and commercial video production.",
    primaryKeyword: "Ad Film Production Company",
    seoTitle: "Ad Film Production Company in Delhi NCR & India | QYNT",
    seoDescription:
      "Leading ad film production company in Noida, Delhi & Gurugram. High-quality ad films, brand films, promotional videos & commercial production (700+ videos/mo).",
    keywords: [
      "Ad Film Production Company",
      "Commercial Video Production Noida",
      "Brand Film Agency Delhi NCR",
      "Promotional Video Production Gurugram",
      "AI Video Production Studio India",
    ],
    heroHeadline: "Cinema-grade ad films and commercial video production built for modern speed.",
    heroIntro:
      "QYNT Films is an in-house ad film production company headquartered in Noida with the capacity to ship 700+ videos per month—blending RED/Sony 8K cinematography, 3D CGI, and AI-assisted workflows for brands across Delhi NCR and India.",
    highlightMetric: "700+",
    highlightLabel: "Monthly video production capacity from our in-house NCR studio",
    ctaLabel: "Start a Project",
    mediaType: "video",
    mediaSrc: "/Generated Video August 14, 2026 - 9_56PM.mp4",
    mediaAlt: "QYNT Films ad film and commercial video production showcase",
    subServices: [
      {
        slug: "high-quality-ad-films",
        name: "High-Quality Ad Films",
        summary:
          "Flagship TVCs, digital hero commercials, and festival campaigns crafted from concept script through theatrical color grade.",
        deliverables: [
          "Concept development, scripting & storyboarding",
          "Casting, location scouting & 8K cinema crews",
          "Sound design, VFX & DaVinci Resolve mastering",
        ],
      },
      {
        slug: "brand-films",
        name: "Brand Films",
        summary:
          "Founder documentaries, company manifesto films, and category-defining brand stories that build instant authority.",
        deliverables: [
          "Executive interviews & narrative direction",
          "Architectural & facility cinematography",
          "Multi-format cuts for web, LinkedIn & events",
        ],
      },
      {
        slug: "promotional-videos",
        name: "Promotional Videos",
        summary:
          "Product launches, SaaS explainers, real estate walkthroughs, and high-converting digital promo assets.",
        deliverables: [
          "Product demo & 3D CGI feature highlights",
          "15s, 30s & 60s paid media cutdowns",
          "Multi-language voiceovers & subtitles",
        ],
      },
      {
        slug: "commercial-video-production",
        name: "Commercial Video Production",
        summary:
          "Scalable studio and on-location shoots across Noida, Delhi, Gurugram, and Greater Noida for ongoing brand calendars.",
        deliverables: [
          "Dedicated director, DOP & lighting unit",
          "In-house editing & motion graphics suites",
          "Rapid 48-hour social cut turnaround",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Script & Visual Treatment",
        description: "We craft sharp hooks, narrative scripts, moodboards, and shot lists aligned to your distribution channel.",
      },
      {
        step: "02",
        title: "Pre-Production & Casting",
        description: "Locations across Delhi NCR, talent casting, set art direction, and AI pre-visualization lock every frame early.",
      },
      {
        step: "03",
        title: "Principal Cinema Shoot",
        description: "Our in-house RED and Sony Cinema Line crews execute smoothly on set or in our Noida production studio.",
      },
      {
        step: "04",
        title: "Edit, CGI & Color Mastering",
        description: "Premiere Pro cutting, After Effects/Blender VFX, custom sound design, and DaVinci Resolve finishing.",
      },
    ],
    benefits: [
      {
        title: "End-to-End In-House Studio",
        detail: "Directing, shooting, editing, 3D CGI, and AI versioning happen inside one coordinated Noida team.",
      },
      {
        title: "Built for Both Cinema & Performance Ads",
        detail: "Every shoot delivers both a flagship hero film and platform-ready vertical cutdowns for Meta and YouTube.",
      },
      {
        title: "Rapid NCR Location Dispatch",
        detail: "On-ground crews operating daily across Noida Film City, South Delhi, Cyber Hub Gurugram, and Greater Noida.",
      },
    ],
    caseStudies: [
      {
        client: "TechVision Product Launch",
        location: "Delhi NCR",
        metric: "12M+",
        metricLabel: "Cross-platform campaign views in 30 days",
        summary: "Produced flagship 60-second commercial film plus 14 performance ad variations in under two weeks.",
      },
      {
        client: "Travel & Lifestyle Series",
        location: "Pan-India",
        metric: "50M+",
        metricLabel: "Organic views with celebrity talent",
        summary: "End-to-end show direction, multi-camera capture, and high-retention social distribution.",
      },
    ],
    faqs: [
      {
        question: "Where does QYNT Films shoot commercial videos in Delhi NCR?",
        answer:
          "We shoot in our Noida studio as well as on location across Delhi, Noida, Gurugram, Greater Noida, and pan-India destination sets.",
      },
      {
        question: "Do you handle scripting, casting, and post-production in-house?",
        answer:
          "Yes. Every ad film engagement includes concept scripting, storyboarding, casting, production crew, editing, VFX/CGI, and color grading.",
      },
      {
        question: "Can you produce AI-assisted commercial films for faster timelines?",
        answer:
          "Yes. Our AI film workflow accelerates visual prototyping, background extension, and rapid ad localization without sacrificing brand quality.",
      },
    ],
    relatedSlugs: ["social-media-digital-marketing", "podcast-production", "events-experiential-marketing"],
  },
  {
    slug: "public-relations-pr",
    index: "05",
    name: "Public Relations (PR)",
    shortName: "Public Relations (PR)",
    tagline: "Media relations, strategic PR planning, press releases, and brand reputation.",
    primaryKeyword: "PR Agency in India",
    seoTitle: "PR Agency in India & Delhi NCR — Media & Reputation | QYNT",
    seoDescription:
      "Strategic PR agency in India & Delhi NCR. PR planning, national & regional media relations, press releases, and executive brand reputation management.",
    keywords: [
      "PR Agency in India",
      "Public Relations Agency Delhi NCR",
      "Media Relations Agency Noida",
      "Brand Reputation Management Gurugram",
      "Press Release Distribution India",
    ],
    heroHeadline: "Earned media, credible press coverage, and brand reputation that compounds trust.",
    heroIntro:
      "Paid ads get attention, but authoritative press coverage builds lasting credibility—and high-authority backlinks. QYNT Creatives acts as a modern PR agency in India, connecting founders and brands across Delhi NCR with tier-1 digital, print, and broadcast publications.",
    highlightMetric: "120+",
    highlightLabel: "National, business & regional NCR media relationships",
    ctaLabel: "Let's Talk",
    mediaType: "image",
    mediaSrc: "/images/qynt_3d_centerpiece.png",
    mediaAlt: "QYNT Creatives public relations and media authority strategy",
    subServices: [
      {
        slug: "pr-strategy-planning",
        name: "PR Strategy & Planning",
        summary:
          "Quarterly narrative calendars, founder positioning angles, and launch communication plans tailored for business and consumer press.",
        deliverables: [
          "Brand narrative & spokesperson messaging matrix",
          "Funding, launch & milestone PR roadmaps",
          "Industry award & speaking slot nominations",
        ],
      },
      {
        slug: "media-relations",
        name: "Media Relations",
        summary:
          "Direct journalist outreach, editorial briefings, and exclusive interview placements across Indian business, tech, and lifestyle outlets.",
        deliverables: [
          "Curated journalist & editor pitch lists",
          "Founder op-ed & contributed article placements",
          "Press interviews, podcasts & media roundtables",
        ],
      },
      {
        slug: "press-releases",
        name: "Press Releases",
        summary:
          "Journalist-ready press releases and digital syndication engineered for media pickup and organic SEO authority.",
        deliverables: [
          "Editorial-grade press release drafting",
          "Digital wire & Delhi NCR regional distribution",
          "Press kit, media assets & coverage clipping reports",
        ],
      },
      {
        slug: "brand-reputation-management",
        name: "Brand Reputation Management",
        summary:
          "Proactive Online Reputation Management (ORM), crisis response playbooks, and Google first-page brand sentiment optimization.",
        deliverables: [
          "Brand SERP & review profile monitoring",
          "Crisis communications preparedness & response",
          "Executive thought leadership & trust signals",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Narrative & Angle Discovery",
        description: "We identify genuinely newsworthy data points, founder stories, and regional hooks editors care about.",
      },
      {
        step: "02",
        title: "Press Kit & Messaging Craft",
        description: "We prepare crisp press releases, founder bios, high-res visuals, and briefing decks before pitching.",
      },
      {
        step: "03",
        title: "Targeted Editorial Outreach",
        description: "Personalized pitching to journalists covering tech, real estate, consumer brands, and Delhi NCR business.",
      },
      {
        step: "04",
        title: "Amplification & SEO Leverage",
        description: "We repurpose earned media clips across LinkedIn, Instagram, and your website to maximize trust and search authority.",
      },
    ],
    benefits: [
      {
        title: "PR + Digital SEO Synergy",
        detail: "Digital PR placements build authoritative brand mentions and natural backlinks that strengthen Google rankings.",
      },
      {
        title: "Delhi NCR Media Proximity",
        detail: "Operating right in Noida and New Delhi puts your brand close to India's major newsrooms and media hubs.",
      },
      {
        title: "Integrated Content Amplification",
        detail: "Our social and film teams turn every press feature into lasting multi-channel credibility assets.",
      },
    ],
    caseStudies: [
      {
        client: "NCR Growth-Stage FinTech",
        location: "Gurugram & National Media",
        metric: "28+",
        metricLabel: "Tier-1 & industry media features in 1 quarter",
        summary: "Positioned founder commentary around digital consumer trends alongside a product milestone launch.",
      },
      {
        client: "Consumer Retail Expansion",
        location: "Delhi, Noida & Greater Noida",
        metric: "3.1x",
        metricLabel: "Lift in branded Google searches post-launch",
        summary: "Combined regional NCR press coverage with creator event previews and press kit distribution.",
      },
    ],
    faqs: [
      {
        question: "How does Digital PR help our website's SEO in Delhi NCR?",
        answer:
          "Authoritative press coverage generates high-trust editorial mentions, branded search volume, and natural backlinks that signal domain authority to Google.",
      },
      {
        question: "Do you support startup funding announcements and product launches?",
        answer:
          "Yes. We craft end-to-end launch PR campaigns including embargoes, founder interviews, press releases, and social amplification.",
      },
      {
        question: "Can QYNT manage crisis communications and online reputation?",
        answer:
          "Yes. Our reputation management practice monitors brand search results, review sites, and social sentiment with structured response protocols.",
      },
    ],
    relatedSlugs: ["branding-creative-strategy", "events-experiential-marketing", "social-media-digital-marketing"],
  },
  {
    slug: "branding-creative-strategy",
    index: "06",
    name: "Branding & Creative Strategy",
    shortName: "Branding & Strategy",
    tagline: "Distinctive brand identities, visual systems, positioning, and creative campaigns.",
    primaryKeyword: "Branding Agency",
    seoTitle: "Branding Agency & Creative Strategy in Delhi NCR | QYNT",
    seoDescription:
      "Strategic branding agency in Noida, Delhi & Gurugram. Brand identity development, logo & visual identity, brand positioning, and standout creative campaigns.",
    keywords: [
      "Branding Agency",
      "Creative Agency in Delhi NCR",
      "Brand Identity Development India",
      "Logo Design Agency Noida",
      "Creative Strategy Agency Gurugram",
    ],
    heroHeadline: "Distinctive brand identities and creative strategies built to command category pricing.",
    heroIntro:
      "Looking like everyone else is the most expensive mistake a growing brand can make. As a full-service branding agency in Delhi NCR, QYNT Creatives sharpens your market positioning, visual identity, and signature campaign concepts so customers recognize you instantly.",
    highlightMetric: "360°",
    highlightLabel: "Cohesive identity systems across digital, packaging, print & film",
    ctaLabel: "Start a Project",
    mediaType: "image",
    mediaSrc: "/images/qynt_3d_centerpiece.png",
    mediaAlt: "QYNT Creatives branding and visual identity design studio",
    subServices: [
      {
        slug: "brand-identity-development",
        name: "Brand Identity Development",
        summary:
          "Complete brand architecture—purpose, personality, messaging hierarchy, and comprehensive usage guidelines.",
        deliverables: [
          "Brand book & governance manual",
          "Verbal identity, taglines & messaging pillars",
          "Digital, print & environmental rollout templates",
        ],
      },
      {
        slug: "logo-visual-identity",
        name: "Logo & Visual Identity",
        summary:
          "Timeless wordmarks, emblems, typography pairings, color systems, and packaging aesthetics crafted for clarity at every scale.",
        deliverables: [
          "Primary, secondary & icon logo lockups",
          "Curated typography & colour token systems",
          "Packaging, pitch deck & stationery kits",
        ],
      },
      {
        slug: "brand-positioning",
        name: "Brand Positioning",
        summary:
          "Category mapping, audience research, and differentiation frameworks that carve out defensible market territory.",
        deliverables: [
          "Category & competitor landscape analysis",
          "Ideal customer personas & value propositions",
          "Go-to-market positioning playbook",
        ],
      },
      {
        slug: "creative-campaigns",
        name: "Creative Campaigns",
        summary:
          "Big-idea integrated campaigns spanning outdoor billboards, digital films, social moments, and retail touchpoints.",
        deliverables: [
          "Campaign Big Idea & key visuals",
          "OOH, digital & social adaptation suite",
          "Launch rollout & cultural activation calendar",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Stakeholder & Category Immersion",
        description: "We interview founders, audit competitors across India and NCR, and uncover your sharpest strategic edge.",
      },
      {
        step: "02",
        title: "Positioning & Verbal Blueprint",
        description: "We lock the story, value proposition, and voice before exploring visual directions.",
      },
      {
        step: "03",
        title: "Visual System Exploration",
        description: "We craft distinctive logo systems, typography, colour architecture, and real-world mockups.",
      },
      {
        step: "04",
        title: "Brand Book & Multi-Channel Launch",
        description: "You receive production-ready vector kits, guidelines, and launch campaign assets ready for web, film, and print.",
      },
    ],
    benefits: [
      {
        title: "Strategy Before Aesthetics",
        detail: "Every colour, typeface, and tagline is rooted in commercial positioning—not passing design fads.",
      },
      {
        title: "Built to Live in Motion & Code",
        detail: "Because our film and Next.js teams sit beside our brand designers, identities translate effortlessly to video and web.",
      },
      {
        title: "Complete Asset Ownership",
        detail: "Clean vector files, Figma libraries, and brand manuals handed over in organized production formats.",
      },
    ],
    caseStudies: [
      {
        client: "Modern Hospitality & F&B Group",
        location: "South Delhi & Gurugram",
        metric: "2.8x",
        metricLabel: "Increase in direct brand recall & bookings",
        summary: "Delivered full rebranding, custom visual identity, packaging, and outdoor launch campaign.",
      },
      {
        client: "B2B SaaS Platform Rebrand",
        location: "Noida Sector 62 & Global",
        metric: "45%",
        metricLabel: "Lift in enterprise pitch-to-demo conversion",
        summary: "Unified positioning, visual design system, pitch decks, and flagship web experience.",
      },
    ],
    faqs: [
      {
        question: "How long does a complete brand identity project take at QYNT?",
        answer:
          "Focused logo and visual identity sprints take 3 to 4 weeks, while comprehensive brand strategy, identity, and launch campaign rollouts take 6 to 8 weeks.",
      },
      {
        question: "Do you handle rebranding for established Delhi NCR businesses?",
        answer:
          "Yes. We modernize legacy identities while preserving hard-earned customer recognition across web, packaging, signage, and social.",
      },
      {
        question: "Can QYNT also build our website and launch film after branding?",
        answer:
          "Yes—transitioning directly from Branding into QYNT Engineering and QYNT Films guarantees zero brand dilution at launch.",
      },
    ],
    relatedSlugs: ["website-web-application-development", "ad-films-video-production", "public-relations-pr"],
  },
  {
    slug: "podcast-production",
    index: "07",
    name: "Podcast Production",
    shortName: "Podcast Production",
    tagline: "Turnkey video & audio podcasts, studio setup, editing, and clip distribution.",
    primaryKeyword: "Podcast Production Company",
    seoTitle: "Podcast Production Company in Noida & Delhi NCR | QYNT",
    seoDescription:
      "End-to-end podcast production company in Noida, Delhi & Gurugram. Studio setup, 4K multi-cam video & audio recording, podcast editing & viral clip marketing.",
    keywords: [
      "Podcast Production Company",
      "Podcast Studio Noida",
      "Video Podcast Production Delhi NCR",
      "Corporate Podcast Agency Gurugram",
      "Podcast Editing & Marketing India",
    ],
    heroHeadline: "Broadcast-grade video podcasts engineered to build founder authority and viral clips.",
    heroIntro:
      "A single 45-minute video podcast can power an entire month of LinkedIn, YouTube, and Instagram Reels authority. As a full-service podcast production company in Delhi NCR, QYNT handles set design, multi-camera 4K recording, audio mastering, and clip distribution.",
    highlightMetric: "20+",
    highlightLabel: "High-retention vertical clips extracted from every single episode",
    ctaLabel: "Start a Project",
    mediaType: "video",
    mediaSrc: "/Video-31462.mp4",
    mediaAlt: "QYNT Creatives video podcast studio and multi-camera production",
    subServices: [
      {
        slug: "podcast-setup-production",
        name: "Podcast Setup & Production",
        summary:
          "Show format creation, custom set design, acoustic consultation, and full episode production for founders and media IPs.",
        deliverables: [
          "Show concept, naming & episode blueprint",
          "Custom set lighting & studio/office rigging",
          "Guest research, prep sheets & showrunning",
        ],
      },
      {
        slug: "audio-video-recording",
        name: "Audio & Video Recording",
        summary:
          "Multi-camera 4K cinema video capture paired with broadcast-grade Shure/Røde XLR audio engineering across Noida and Delhi NCR.",
        deliverables: [
          "3-to-4 camera 4K switched cinema capture",
          "Isolated multi-track 24-bit WAV audio",
          "On-site or studio engineer & director",
        ],
      },
      {
        slug: "podcast-editing",
        name: "Podcast Editing",
        summary:
          "Tight multi-cam editorial pacing, noise reduction, broadcast loudness mastering, custom intros, and animated lower-thirds.",
        deliverables: [
          "Full-length YouTube & Spotify episode masters",
          "Noise removal, EQ & -14 LUFS loudness polish",
          "20+ subtitled vertical Reels & Shorts per episode",
        ],
      },
      {
        slug: "podcast-marketing",
        name: "Podcast Marketing",
        summary:
          "YouTube SEO packaging, high-CTR thumbnails, cross-platform distribution, and paid clip amplification to grow subscribers.",
        deliverables: [
          "YouTube titles, chapters, SEO & A/B thumbnails",
          "Spotify, Apple Podcasts & RSS syndication",
          "Instagram, LinkedIn & Shorts clip growth engine",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Show Format & IP Positioning",
        description: "We define the audience niche, visual set aesthetic, and guest archetype that attracts your ideal buyers.",
      },
      {
        step: "02",
        title: "Multi-Cam 4K Recording",
        description: "Show up and converse—our directors, camera operators, and audio engineers handle lighting, mics, and framing.",
      },
      {
        step: "03",
        title: "Master Edit & Micro-Clip Factory",
        description: "We deliver the polished full episode plus 15–20 punchy vertical clips designed for organic discovery.",
      },
      {
        step: "04",
        title: "Distribution & Audience Growth",
        description: "Structured YouTube SEO, Spotify publishing, guest share packs, and paid clip promotion build compounding reach.",
      },
    ],
    benefits: [
      {
        title: "Show Up & Speak—We Handle Everything",
        detail: "Zero technical stress for busy CEOs, founders, and creators across Noida, Delhi, and Gurugram.",
      },
      {
        title: "One Shoot Fuels 30 Days of Content",
        detail: "Turn every podcast recording into YouTube episodes, Reels, Shorts, LinkedIn carousels, and SEO blog articles.",
      },
      {
        title: "Cinema Lighting & Broadcast Audio",
        detail: "Polished aesthetics that immediately elevate guest prestige and listener retention.",
      },
    ],
    caseStudies: [
      {
        client: "Founder & Industry Leadership Podcast",
        location: "Noida & Gurugram",
        metric: "1.8M+",
        metricLabel: "Cross-platform clip views in Season 1",
        summary: "Built turnkey 12-episode video podcast IP that generated inbound enterprise partnerships.",
      },
      {
        client: "Creator Culture Talk Show",
        location: "Delhi NCR",
        metric: "42K+",
        metricLabel: "New YouTube & Instagram followers in 90 days",
        summary: "Handled multi-cam shoots, rapid clip editing, and YouTube thumbnail optimization.",
      },
    ],
    faqs: [
      {
        question: "Can you record podcasts at our office in Noida, Delhi, or Gurugram?",
        answer:
          "Yes. You can record at our studio setup or we can bring a full portable 4K multi-camera, lighting, and broadcast audio rig directly to your office or event venue.",
      },
      {
        question: "How many short-form clips do we get from each podcast episode?",
        answer:
          "Standard packages include 15 to 20 edited, color-graded, and subtitled vertical Reels/Shorts optimized for Instagram, YouTube Shorts, and LinkedIn.",
      },
      {
        question: "Do you handle Spotify, Apple Podcasts, and YouTube publishing?",
        answer:
          "Yes. Our podcast marketing tier manages RSS feeds, YouTube SEO titles and chapters, custom thumbnails, and publishing schedules.",
      },
    ],
    relatedSlugs: ["ad-films-video-production", "social-media-digital-marketing", "public-relations-pr"],
  },
  {
    slug: "events-experiential-marketing",
    index: "08",
    name: "Events & Experiential Marketing",
    shortName: "Events & Experiential",
    tagline: "Corporate events, brand activations, influencer gatherings, and event promotions.",
    primaryKeyword: "Event Marketing Agency",
    seoTitle: "Event Marketing Agency in Delhi NCR, Noida & Gurugram | QYNT",
    seoDescription:
      "Premier event marketing agency in Noida, Delhi, Gurugram & Greater Noida. Corporate events, brand activations, influencer events & high-impact promotions.",
    keywords: [
      "Event Marketing Agency",
      "Corporate Event Management Noida",
      "Brand Activation Agency Delhi NCR",
      "Influencer Events Gurugram",
      "Expo Marketing Greater Noida",
    ],
    heroHeadline: "Unforgettable live events and brand activations engineered to travel far beyond the venue.",
    heroIntro:
      "Great live experiences don't end when the lights come up—they ignite social buzz, press coverage, and client pipelines. As an integrated event marketing agency in Delhi NCR, QYNT designs, produces, films, and promotes corporate summits, mall activations, and influencer launches.",
    highlightMetric: "100%",
    highlightLabel: "Turnkey execution across design, production, talent & live coverage",
    ctaLabel: "Get a Quote",
    mediaType: "video",
    mediaSrc: "/Qynt_Creatives_promotional_sequence_202608131259.mp4",
    mediaAlt: "QYNT Creatives live event production and brand activations in Delhi NCR",
    subServices: [
      {
        slug: "corporate-events",
        name: "Corporate Events",
        summary:
          "Executive summits, annual offsites, dealer meets, product unveilings, and exhibition booths at India Expo Mart and NCR luxury hotels.",
        deliverables: [
          "Venue sourcing, stage & AV production",
          "Keynote branding, LED visuals & show-calling",
          "Same-day highlight films & executive photography",
        ],
      },
      {
        slug: "brand-activations",
        name: "Brand Activations",
        summary:
          "High-footfall interactive pop-ups, mall installations, college fests, and experiential sampling across Delhi, Noida, and Gurugram.",
        deliverables: [
          "3D spatial booth design & fabrication",
          "Interactive photo/video moments & promoters",
          "On-ground lead capture & QR conversion funnels",
        ],
      },
      {
        slug: "influencer-events",
        name: "Influencer Events",
        summary:
          "Curated creator previews, store launches, and VIP brand dinners designed to generate instant organic Instagram and YouTube buzz.",
        deliverables: [
          "NCR creator curation, invites & RSVP management",
          "Instagrammable set styling & content zones",
          "Live Story coverage & post-event reel tracking",
        ],
      },
      {
        slug: "event-marketing-promotions",
        name: "Event Marketing & Promotions",
        summary:
          "Pre-event registration funnels, geo-targeted paid ads, PR buzz, and post-event content syndication that fill every seat.",
        deliverables: [
          "Event microsite & ticket/RSVP capture pages",
          "Geo-fenced Meta, Google & LinkedIn promo ads",
          "Post-event aftermovies, PR clips & nurture campaigns",
        ],
      },
    ],
    approach: [
      {
        step: "01",
        title: "Experience Concept & 3D Spatial Plan",
        description: "We design the attendee journey, visual theme, stage architecture, and measurable conversion goals.",
      },
      {
        step: "02",
        title: "Pre-Event Demand & Guest Curation",
        description: "Our digital, PR, and influencer teams drive RSVPs, media attendance, and pre-launch anticipation across NCR.",
      },
      {
        step: "03",
        title: "Precision On-Ground Production",
        description: "End-to-end fabrication, AV, lighting, hospitality, and live multi-camera film crews execute without friction.",
      },
      {
        step: "04",
        title: "Real-Time & Post-Event Amplification",
        description: "Same-day reels, aftermovies, press clippings, and attendee follow-up funnels turn live energy into lasting ROI.",
      },
    ],
    benefits: [
      {
        title: "Offline Experience Meets Online Virality",
        detail: "Every activation is designed with built-in film angles, creator moments, and digital lead capture.",
      },
      {
        title: "Deep Delhi NCR Venue & Vendor Network",
        detail: "Seamless execution across Aerocity, Pragati Maidan, Cyber Hub Gurugram, Noida, and India Expo Mart Greater Noida.",
      },
      {
        title: "Single Point of Accountability",
        detail: "Event ops, stage design, promo ads, influencers, and aftermovie crews all report to one QYNT producer.",
      },
    ],
    caseStudies: [
      {
        client: "Annual Tech & Enterprise Summit",
        location: "India Expo Mart, Greater Noida",
        metric: "3,500+",
        metricLabel: "Attendees with same-day viral highlight reels",
        summary: "Managed booth experience, pre-event digital registrations, multi-cam filming, and post-event lead nurture.",
      },
      {
        client: "Flagship D2C Creator Launch",
        location: "South Delhi & Cyber Hub Gurugram",
        metric: "8.5M+",
        metricLabel: "Organic impressions within 48 hours of launch night",
        summary: "Hosted 65 curated Delhi NCR creators with interactive brand zones and real-time social production.",
      },
    ],
    faqs: [
      {
        question: "Does QYNT Creatives handle both event production and digital event marketing?",
        answer:
          "Yes. We manage everything from stage fabrication, AV, and on-ground operations to registration websites, paid promo ads, influencer invites, and aftermovies.",
      },
      {
        question: "Which major venues in Delhi NCR do you work at?",
        answer:
          "Our crews operate across hotels and convention centers in Aerocity, Connaught Place, South Delhi, Cyber City Gurugram, Noida Sector 18/62, and India Expo Mart Greater Noida.",
      },
      {
        question: "How far in advance should we book a corporate event or brand activation?",
        answer:
          "We recommend 3 to 6 weeks for large corporate summits and multi-day expos, though our Noida team also executes rapid creator pop-ups on compressed timelines.",
      },
    ],
    relatedSlugs: ["ad-films-video-production", "public-relations-pr", "social-media-digital-marketing"],
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((service) => service.slug === slug);
}
