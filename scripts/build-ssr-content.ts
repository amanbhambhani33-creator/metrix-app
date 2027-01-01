import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SERVICE_PAGES } from '../src/data/servicePages.ts';
import { SEO_LANDING_PAGES } from '../src/data/seoLandingPages.ts';
import { INSIGHT_ARTICLES, INSIGHT_CATEGORIES, GROWTH_TOOLS_META, getArticlePath } from '../src/data/insights/index.ts';
import { MARKETING_MISTAKES_ARTICLES } from '../src/data/insights/experiences/marketingMistakes.ts';
import { INDUSTRY_PLAYBOOKS } from '../src/data/insights/experiences/industryPlaybooks.ts';
import { PERSPECTIVE_ESSAYS, PERSPECTIVE_RECURRING_LINE } from '../src/data/insights/experiences/perspective.ts';
import { AGENCY_SELECTION_QUESTIONS, FIRST_30_DAYS_STAGES } from '../src/data/insights/experiences/testAndTimeline.ts';
import { ALL_FAQS } from '../src/data/faqsData.ts';
import { HUB_QUESTIONS } from '../src/data/questionsData.ts';
import { GLOSSARY_TERMS } from '../src/data/glossaryData.ts';
import { SOLUTIONS_DIRECTORY, TOTAL_DIRECTORY_PHRASES } from '../src/data/solutionsDirectoryData.ts';
import { TIER_2_CITIES } from '../src/data/siteData.ts';

interface SsrTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

interface SsrSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: SsrTable;
  callout?: {
    label: string;
    text: string;
  };
}

interface SsrFaq {
  question: string;
  answer: string;
}

interface SsrLink {
  href: string;
  label: string;
}

interface SsrPagePayload {
  h1: string;
  kicker?: string;
  lead: string;
  publishedDate?: string;
  updatedDate?: string;
  sections: SsrSection[];
  faqs?: SsrFaq[];
  links?: SsrLink[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const contentMap: Record<string, SsrPagePayload> = {};

// 1. Homepage
contentMap['/'] = {
  h1: 'We Are a Lead Generation Company — With Assurance of Qualified Leads.',
  kicker: 'We Turn Clicks Into Customers · We Know Your Customer',
  lead: 'Supreme Metrix (spelled M-E-T-R-I-X, suprememetrix.com) is a dedicated Meta Ads and lead generation company in India built on process-backed lead qualification—combining India-first Facebook & Instagram Ads, audience pre-screening, landing pages, and CRM follow-up systems. Assurance means a verified qualification process (city filtering, intent screening, Pixel/CAPI tracking, and CRM routing)—never a promise of guaranteed sales, CPL, or ROAS.',
  sections: [
    {
      heading: 'What We Control vs What Your Team Controls',
      bullets: [
        'What we control: targeting, creative testing, Pixel and Conversion API accuracy, pre-qualification forms, and CRM handoff.',
        'What your team controls: pricing, offer fit, speed of follow-up after handoff, sales closing rate, and fulfilment.',
      ],
    },
    {
      heading: 'Core Services Built for Indian Growth',
      bullets: Object.values(SERVICE_PAGES).map((s) => `${s.title}: ${s.heroSummary}`),
    },
  ],
  faqs: [
    {
      question: 'How does Supreme Metrix deliver assurance of leads for Indian businesses?',
      answer:
        'Our lead-assurance process combines India-only city and pin-code targeting, pre-qualifying Instant Forms or landing pages, Meta Pixel and Conversion API tracking, CRM routing, and structured invalid-lead review workflows—not guaranteed overnight sales.',
    },
    {
      question: 'Which cities and industries does Supreme Metrix serve?',
      answer:
        'We serve businesses across Tier-1 metros (Delhi NCR, Mumbai, Bangalore, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad) and Tier-2 Indian cities across real estate, weddings, events, live singers & Sufi bands, birthday venues, corporate galas, D2C e-commerce, fashion, B2B, and multi-business owner portfolios.',
    },
  ],
  links: [
    { href: '/about', label: 'About Supreme Metrix' },
    { href: '/services/meta-ads', label: 'Meta Ads Management' },
    { href: '/services/lead-generation', label: 'Lead Generation Services' },
    { href: '/services/real-estate-marketing', label: 'Real Estate Marketing' },
    { href: '/services/crm-sales-automation', label: 'CRM & Sales Automation' },
    { href: '/school-admission-lead-generation', label: 'School Admission Lead Generation' },
    { href: '/gym-fitness-lead-generation', label: 'Gym & Fitness Lead Generation' },
    { href: '/clinic-healthcare-marketing', label: 'Clinic & Healthcare Marketing' },
    { href: '/wedding-singer-sufi-band-leads', label: 'Wedding Singer & Sufi Band Leads' },
    { href: '/birthday-party-event-marketing', label: 'Birthday Party Event Marketing' },
    { href: '/multi-business-growth-marketing-agency', label: 'Multi-Business Marketing' },
    { href: '/meta-ads-glossary-india', label: 'Meta Ads Glossary India' },
    { href: '/solutions-directory', label: 'Solutions & Search Topics Directory' },
    { href: '/new-launch-projects', label: 'New Launch Projects (India & Dubai)' },
    { href: '/digital-marketing-agency-dubai', label: 'Digital Marketing Agency Dubai' },
    { href: '/dubai-real-estate-leads', label: 'Dubai Real Estate Leads' },
    { href: '/questions', label: 'Marketing Questions Answered' },
    { href: '/meta-ads-updates', label: 'Meta Ads Updates & Intelligence' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-and-conditions', label: 'Terms & Conditions' },
    { href: '/cookie-policy', label: 'Cookie Policy' },
    { href: '/contact', label: 'Contact Supreme Metrix' },
  ],
};

// 2. Core Brand / Utility / Conversion / Hub Pages
contentMap['/about'] = {
  h1: 'About Supreme Metrix — Strategy-First Meta Ads & Lead Generation',
  kicker: 'We Know Your Customer · India',
  lead: 'Supreme Metrix (spelled M-E-T-R-I-X, official site suprememetrix.com) is an independent Meta Ads and lead generation agency in India built around transparent strategy, honest business economics, clean tracking, and structured sales follow-up—not affiliated with Supreme Matrix or Supermetrics.',
  sections: [
    {
      heading: 'The M-E-T-R-I-X Operating Philosophy',
      bullets: [
        'M — Market & Buyer Truth: Studying real customer objections before designing ads.',
        'E — Evidence & Tracking: Meta Pixel, Conversion API, UTMs, and CRM feedback loops.',
        'T — Tailored Creative: Reels, static, and carousel concepts built around Indian buying context.',
        'R — Qualification & Routing: Instant Forms, landing pages, WhatsApp, and fast sales handoffs.',
        'I — Honest Reporting: Tracking qualified enquiries, CAC, and sales feedback over vanity clicks.',
        'X — Sustainable Scaling: Scaling spend only when unit economics and sales capacity hold steady.',
      ],
    },
    {
      heading: 'What Supreme Metrix Specialises In Across India',
      paragraphs: [
        'Supreme Metrix works directly with Indian founders, developers, venues, showrooms, D2C brands, and B2B companies searching for accountable Meta Ads management, Facebook Ads, Instagram Ads, qualified lead generation, real estate site-visit pipelines, conversion websites, and WhatsApp CRM automation.',
      ],
      bullets: [
        'Supreme Metrix Meta Ads & Performance Marketing for Tier-1 metros and Tier-2 Indian cities.',
        'Supreme Metrix Lead Generation with pre-screening forms, Pixel/CAPI deduplication, and CRM handoff.',
        'Official brand website: https://suprememetrix.com/ (spelled M-E-T-R-I-X, Instagram @suprememetrix, WhatsApp +91 9667173693).',
      ],
    },
  ],
  links: [
    { href: '/services/meta-ads', label: 'Meta Ads Agency' },
    { href: '/clients', label: 'Clients & Industries' },
    { href: '/work', label: 'Selected Work' },
    { href: '/solutions-directory', label: 'Solutions & Search Topics Directory' },
    { href: '/contact', label: 'Contact Us' },
  ],
};

contentMap['/clients'] = {
  h1: 'Clients & Industries Across India | Supreme Metrix',
  kicker: 'Featured Portfolio',
  lead: 'Supreme Metrix works with real estate brands, wedding planners, live singers & Sufi bands, birthday and private theatre venues, corporate event companies, D2C labels, wellness brands, and multi-business owners.',
  sections: [
    {
      heading: 'Featured Verticals We Support',
      bullets: [
        'Real estate developers, residential launches, and channel partners across Tier-1 metros.',
        'Wedding entertainment, live singers, Sufi acts, and destination wedding planners.',
        'Kids birthday venues, private screening lounges, and corporate event production houses.',
        'D2C apparel, wellness, B2B industrial, and multi-venture founder portfolios.',
      ],
    },
  ],
  links: [
    { href: '/work', label: 'Explore Selected Work' },
    { href: '/industries', label: 'Industries Served' },
    { href: '/contact', label: 'Discuss Your Growth Goals' },
  ],
};

contentMap['/work'] = {
  h1: 'Selected Work & Execution Approach | Supreme Metrix',
  kicker: 'How We Execute',
  lead: 'Explore how Supreme Metrix approaches Meta Ads campaigns, landing pages, qualification systems, and CRM follow-up across Indian real estate, weddings, events, private theatres, D2C, and B2B.',
  sections: [
    {
      heading: 'Core Execution Tracks',
      bullets: [
        'Real Estate Site-Visit Funnels: Pre-qualified enquiries routed into CRM & WhatsApp.',
        'Wedding & Live Artist Bookings: Video-led discovery paired with date/budget screening.',
        'Private Theatre & Celebration Spaces: Hyper-local radius campaigns for rolling weekend slots.',
        'D2C & E-commerce Scaling: Structured creative testing aligned with contribution margin.',
      ],
    },
  ],
  links: [
    { href: '/clients', label: 'Clients Showcase' },
    { href: '/services/meta-ads', label: 'Meta Ads Services' },
    { href: '/contact', label: 'Request a Strategy Audit' },
  ],
};

contentMap['/industries'] = {
  h1: 'Industries & Indian Markets We Serve',
  kicker: 'Vertical Specialisation',
  lead: 'Customer acquisition strategies tailored to real Indian buyer behaviour across metro cities and Tier-2 growth markets.',
  sections: [
    {
      heading: 'Primary Industry Verticals',
      bullets: [
        'Real Estate Developers & Brokers (/services/real-estate-marketing)',
        'Weddings, Venues, Planners, Decorators & Sufi Singers (/services/wedding-lead-generation)',
        'Events, Live Shows, Birthdays & Corporate Galas (/services/event-marketing)',
        'D2C E-commerce & Fashion Brands (/services/d2c-ecommerce)',
        'B2B & Multi-Business Owner Portfolios (/multi-business-growth-marketing-agency)',
      ],
    },
  ],
  links: [
    { href: '/services/real-estate-marketing', label: 'Real Estate Marketing' },
    { href: '/school-admission-lead-generation', label: 'School Admission Lead Generation' },
    { href: '/gym-fitness-lead-generation', label: 'Gym & Fitness Lead Generation' },
    { href: '/clinic-healthcare-marketing', label: 'Clinic & Healthcare Marketing' },
    { href: '/wedding-singer-sufi-band-leads', label: 'Wedding Singer & Sufi Band Leads' },
    { href: '/birthday-party-event-marketing', label: 'Birthday Party Event Marketing' },
    { href: '/corporate-event-party-lead-generation', label: 'Corporate Event Leads' },
    { href: '/multi-business-growth-marketing-agency', label: 'Multi-Business Marketing' },
    { href: '/digital-marketing-agency-tier-2-india', label: 'Tier-2 Indian Cities Hub' },
    { href: '/meta-ads-glossary-india', label: 'Meta Ads Glossary India' },
    { href: '/solutions-directory', label: 'Solutions & Search Topics Directory' },
  ],
};

contentMap['/contact'] = {
  h1: 'Contact Supreme Metrix — Let’s Talk Growth',
  kicker: 'Delhi NCR · Serving Pan-India',
  lead: 'Share your business name, city, and primary growth goal. Message us directly on WhatsApp (+91 9667173693), call our desk, follow @suprememetrix on Instagram, or submit the enquiry form.',
  sections: [
    {
      heading: 'Direct Channels',
      bullets: [
        'Phone & WhatsApp: +91 9667173693 (English & Hindi)',
        'Instagram: https://www.instagram.com/suprememetrix/ (@suprememetrix)',
        'Service Area: Pan-India (Delhi NCR, Mumbai, Bangalore, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad & Tier-2 cities)',
      ],
    },
  ],
  links: [
    { href: '/services/meta-ads', label: 'Meta Ads Services' },
    { href: '/meta-ads-pricing', label: 'Meta Ads Pricing Guide' },
    { href: '/questions', label: 'Marketing Questions Answered' },
  ],
};

contentMap['/questions'] = {
  h1: 'Marketing Questions Answered — Meta Ads, Budgets, Leads & CRM',
  kicker: '10-Category Practical Q&A Hub',
  lead: 'Straight, jargon-free answers to the exact complex questions Indian business owners ask about Meta Ads budgets, GST billing, Instant Forms vs landing pages, qualified leads, speed-to-lead, RERA compliance, and agency retainers.',
  sections: [
    {
      heading: 'Direct Answers, Indian Examples & Real-World Caveats',
      paragraphs: [
        'Each answer below pairs a concise direct answer with a concrete Indian market example and an honest limitation so founders can make grounded decisions without hype.',
      ],
      table: {
        caption: 'Quick Index of Complex Meta Ads & Lead Generation Questions Answered',
        headers: ['Topic', 'Question', 'Key Caveat'],
        rows: HUB_QUESTIONS.map((q) => [
          q.category.replace(' Questions', ''),
          q.question,
          q.limitation,
        ]),
      },
    },
  ],
  faqs: HUB_QUESTIONS.map((q) => ({
    question: q.question,
    answer: `${q.directAnswer} Example: ${q.indiaExample} Important caveat: ${q.limitation}`,
  })),
  links: [
    ...HUB_QUESTIONS.map((q) => ({ href: q.linkPath, label: q.linkLabel })),
    { href: '/faqs', label: 'Agency FAQs' },
    { href: '/meta-ads-pricing', label: 'Meta Ads Pricing India' },
    { href: '/insights', label: 'Growth Intelligence Hub' },
    { href: '/contact', label: 'Ask a Strategist' },
  ],
};

contentMap['/faqs'] = {
  h1: 'Frequently Asked Questions — Working With Supreme Metrix',
  kicker: 'Straight Answers · All Topics',
  lead: 'Direct answers on pricing, Meta ad account ownership, reporting cadence, lead qualification, real estate, D2C e-commerce, GST invoicing, and timelines for Indian businesses.',
  sections: [
    {
      heading: 'Core Decision Principles',
      bullets: [
        'You retain 100% ownership of your Meta Business Manager, ad account, Pixel, and data.',
        'Ad spend is paid directly by you to Meta and separated cleanly from management retainers.',
        'Weekly performance summaries focus on qualified enquiries, creative fatigue, and CRM sales feedback.',
      ],
    },
  ],
  faqs: ALL_FAQS.map((f) => ({
    question: f.question,
    answer: f.answer,
  })),
  links: [
    { href: '/questions', label: '10-Category Questions Hub' },
    { href: '/meta-ads-pricing', label: 'Meta Ads Pricing' },
    { href: '/services/meta-ads', label: 'Meta Ads Services' },
    { href: '/contact', label: 'Contact Us' },
  ],
};

for (const legal of [
  { path: '/privacy-policy', h1: 'Privacy Policy | Supreme Metrix', lead: 'How Supreme Metrix collects, protects, and processes enquiry details and website analytics data in accordance with Indian digital privacy expectations.' },
  { path: '/terms-and-conditions', h1: 'Terms & Conditions | Supreme Metrix', lead: 'Terms governing website usage, educational marketing resources, and professional service engagement with Supreme Metrix.' },
  { path: '/cookie-policy', h1: 'Cookie Policy | Supreme Metrix', lead: 'Explanation of essential cookies, analytics tags (GA4/GTM), and advertising measurement technologies (Meta Pixel) used on suprememetrix.com.' },
]) {
  contentMap[legal.path] = {
    h1: legal.h1,
    kicker: 'Legal & Compliance',
    lead: legal.lead,
    sections: [
      {
        heading: 'Questions or Data Requests',
        paragraphs: ['Contact Supreme Metrix via WhatsApp (+91 9667173693) or our Contact page for any privacy, cookie, or terms clarification.'],
      },
    ],
    links: [{ href: '/contact', label: 'Contact Supreme Metrix' }, { href: '/', label: 'Home' }],
  };
}

// 3. Services Index + All 14 Service Detail Pages
contentMap['/services'] = {
  h1: 'Meta Ads, Lead Generation, Websites & CRM Services in India',
  kicker: 'Capabilities',
  lead: 'Every engagement connects advertising strategy, creative testing, accurate conversion tracking, landing pages, and sales follow-up systems.',
  sections: [
    {
      heading: 'All Supreme Metrix Services',
      bullets: Object.values(SERVICE_PAGES).map((s) => `${s.title} — ${s.heroHeading}`),
    },
  ],
  links: [
    ...Object.values(SERVICE_PAGES).map((s) => ({ href: s.path, label: s.title })),
    { href: '/solutions-directory', label: 'Solutions & Search Topics Directory' },
  ],
};

for (const service of Object.values(SERVICE_PAGES)) {
  const sections: SsrSection[] = [
    { heading: 'We Know Your Customer', paragraphs: [service.customerTruth, `Indian Market Context: ${service.indianMarketNuance}`] },
    { heading: 'Who This Service Is Built For', bullets: service.whoIsItFor },
    {
      heading: 'Who This Service Is Not For',
      bullets: [
        'Businesses expecting guaranteed overnight sales, fixed CPL, or instant ROAS promises.',
        'Teams without a dedicated person or WhatsApp workflow to follow up on enquiries promptly.',
        'One-week experiments with insufficient testing budget to let ad platforms gather clean signals.',
      ],
    },
    { heading: `What Supreme Metrix Builds for ${service.title}`, bullets: service.whatWeDo.map((step) => `${step.number}. ${step.title}: ${step.detail}`) },
    {
      heading: 'How the First 90 Days Typically Unfold',
      paragraphs: [
        'Weeks 1–2: Tracking setup, Pixel/CAPI hygiene, offer framing, and launch tests.',
        'Weeks 3–4: Lead-quality review, creative pruning, and audience signal tuning.',
        'Months 2–3: Scaling winning angles aligned with real CRM sales feedback.',
        service.growthConnection,
      ],
    },
  ];
  const links: SsrLink[] = [];
  if (service.guideLink) links.push({ href: service.guideLink.path, label: service.guideLink.label });
  for (const relPath of service.relatedPaths) {
    const rel = Object.values(SERVICE_PAGES).find((item) => item.path === relPath);
    if (rel) links.push({ href: rel.path, label: rel.title });
  }
  links.push({ href: '/contact', label: 'Request a Strategy Audit' });
  contentMap[service.path] = { h1: service.heroHeading, kicker: service.kicker, lead: service.heroSummary, sections, faqs: service.faqs, links };
}

// 4. All SEO / Vertical / City Landing Pages
for (const page of Object.values(SEO_LANDING_PAGES)) {
  contentMap[page.path] = {
    h1: `${page.h1Main} ${page.h1Highlight}`.trim(),
    kicker: page.categoryLabel,
    lead: page.heroIntro,
    sections: [
      { heading: page.aeoSummaryHeading, paragraphs: [page.aeoSummaryAnswer] },
      { heading: page.customerRealityHeading, paragraphs: [page.customerRealityCopy, `Indian Market Nuance: ${page.indianMarketNuance}`] },
      { heading: 'How We Execute', bullets: page.executionPillars.map((p) => `${p.step}. ${p.heading}: ${p.detail}`) },
      ...(page.localContextSections ?? []).map((sec) => ({ heading: sec.heading, paragraphs: [sec.copy] })),
    ],
    faqs: page.aeoQuestions,
    links: [...page.relatedLinks.map((l) => ({ href: l.path, label: l.label })), { href: '/contact', label: 'Talk to Supreme Metrix' }],
  };
}

// 5. Insights Hub + Category Hubs + Tools + Comparison + Experience Pages
contentMap['/insights'] = {
  h1: 'Growth Intelligence — Beyond Ads. Beyond Clicks. Beyond Myths.',
  kicker: 'Supreme Metrix Educational Library',
  lead: 'Practical Meta Ads guides, agency pricing economics, lead qualification systems, creative breakdowns, business economics, and honest founder insights written for Indian decision-makers.',
  sections: [
    { heading: 'Six Core Knowledge Pillars', bullets: INSIGHT_CATEGORIES.map((c) => `${c.name}: ${c.description}`) },
    { heading: 'Interactive Calculators & Experiences', bullets: GROWTH_TOOLS_META.map((t) => `${t.title}: ${t.shortDesc}`) },
  ],
  links: [
    ...INSIGHT_CATEGORIES.map((c) => ({ href: c.path, label: c.name })),
    { href: '/insights/tools', label: 'Growth Calculators' },
    { href: '/meta-ads-updates', label: 'Meta Ads Updates' },
    { href: '/solutions-directory', label: 'Solutions & Search Topics Directory' },
  ],
};

for (const cat of INSIGHT_CATEGORIES) {
  const catArticles = INSIGHT_ARTICLES.filter((a) => a.category === cat.slug);
  contentMap[cat.path] = {
    h1: cat.name,
    kicker: cat.eyebrow,
    lead: cat.description,
    sections: [{ heading: 'Articles in This Pillar', bullets: catArticles.map((a) => `${a.title} — ${a.excerpt}`) }],
    links: [...catArticles.map((a) => ({ href: getArticlePath(a), label: a.title })), { href: cat.relatedServicePath, label: cat.relatedServiceLabel }],
  };
}

contentMap['/insights/tools'] = {
  h1: 'Business Growth & Meta Ads Calculators',
  kicker: 'Interactive Tools',
  lead: 'Objective planning calculators to evaluate CPL, CPQL, CAC, agency fee-to-spend ratios, monthly lead budgets, and customer lifetime economics in INR.',
  sections: [{ heading: 'Available Calculators', bullets: GROWTH_TOOLS_META.map((t) => `${t.title}: ${t.shortDesc}`) }],
  links: [{ href: '/meta-ads-pricing', label: 'Meta Ads Pricing Guide' }, { href: '/insights', label: 'Growth Intelligence Hub' }],
};

contentMap['/insights/agency-selection-test'] = {
  h1: 'Before You Hire a Marketing Agency — Self-Assessment Test',
  kicker: 'Agency Selection Framework',
  lead: 'Check whether an agency gives you execution transparency, account ownership, clean tracking, and honest expectations before signing a retainer.',
  sections: [{ heading: 'Key Evaluation Questions', bullets: AGENCY_SELECTION_QUESTIONS.map((q) => `${q.number}. ${q.question} — ${q.whyItMatters}`) }],
  links: [{ href: '/best-meta-ads-agency-india', label: 'How to Choose a Meta Ads Agency' }, { href: '/contact', label: 'Talk to a Strategist' }],
};

contentMap['/insights/first-30-days-with-an-agency'] = {
  h1: 'What the First 30 Days With a Performance Marketing Agency Should Look Like',
  kicker: 'Onboarding & Expectations',
  lead: 'A realistic week-by-week look at onboarding, Pixel/CAPI audits, creative testing, lead-quality reviews, and reporting.',
  sections: FIRST_30_DAYS_STAGES.map((s) => ({
    heading: `${s.week}: ${s.stageTitle}`,
    paragraphs: [s.summary, `What you should see: ${s.whatYouShouldSee}`],
    bullets: s.activities,
  })),
  links: [{ href: '/meta-ads-management', label: 'Monthly Meta Ads Management Scope' }, { href: '/contact', label: 'Contact Supreme Metrix' }],
};

contentMap['/insights/property-portals-vs-facebook-instagram-ads'] = {
  h1: 'Property Portals vs Facebook & Instagram Ads: Which Is Better for Real Estate Enquiries?',
  kicker: 'Real Estate Acquisition Comparison',
  publishedDate: '2026-12-22',
  updatedDate: '2026-12-22',
  lead: 'An independent comparison of shared property portals (99acres, Magicbricks) versus exclusive Facebook and Instagram Meta Ads pipelines for Indian developers and channel partners. Supreme Metrix is not affiliated with or endorsed by any third-party property portal.',
  sections: [
    {
      heading: 'How Property Portals and Meta Ads Compare Across 5 Real Factors',
      table: {
        caption: 'Side-by-side comparison of Property Portals vs Facebook & Instagram Ads in India',
        headers: ['Factor', 'Property Portals (e.g., 99acres / Magicbricks)', 'Facebook & Instagram Ads (Meta Ads)'],
        rows: [
          ['Buyer Intent', 'Active Search: Buyers visit portals specifically searching to buy, rent, or evaluate nearby resale or ready properties.', 'Discovery & Research: Users scroll Instagram Reels or Facebook Feeds and respond to location, lifestyle, pricing, or project walkthrough creatives.'],
          ['Lead Ownership', 'Often Shared: Depending on the listing package, an enquiry may be routed to multiple brokers or developers serving the same locality.', 'Exclusive to Your Brand: Enquiries submitted on your Meta Lead Form or project landing page belong solely to your sales team.'],
          ['Cost & Pacing Model', 'Package / Subscription Based: Annual or quarterly listing visibility packs and contact credit tiers.', 'Flexible Daily Ad Budget: Direct Meta ad spend plus campaign management that can be paused, shifted across projects, or scaled weekly.'],
          ['Creative & Brand Control', 'Template Listing UI: Your project sits alongside competing developments inside standardized portal cards.', 'Full Brand Narrative: Control video tours, price slabs, RERA highlights, and multi-step buyer qualification questions.'],
          ['Sales Follow-Up Need', 'High Speed-to-Call: Rapid calling matters because buyers often speak with multiple agents from the same search session.', 'Fast Response + Nurturing: Needs instant WhatsApp confirmation within minutes plus 15–60 day CRM reminders ahead of weekend site visits.'],
        ],
      },
    },
    {
      heading: 'When Property Portals Fit Better',
      bullets: [
        'Ready-to-move resale flats or rental inventory where buyers already know the exact sector or pin code.',
        'Local property dealers with a fast telecalling desk ready to reach shared leads immediately.',
      ],
    },
    {
      heading: 'When Facebook & Instagram Ads Fit Better',
      bullets: [
        'New residential launches, commercial SCOs, plotted projects, and luxury homes requiring visual storytelling.',
        'Channel partners and developers wanting exclusive property buyer leads synced directly into their CRM for weekend site visits.',
      ],
    },
    {
      heading: 'How Smart Real Estate Teams Evaluate Any Lead Channel',
      paragraphs: [
        'Do not judge a channel solely by cost per form fill. Track three practical indicators over a full 30-day cycle inside your CRM: how many buyers answer within 10 minutes, how many match your ticket size and location corridor, and your true cost per completed site visit.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is Supreme Metrix affiliated with 99acres or Magicbricks?',
      answer: 'No. Supreme Metrix is an independent digital marketing agency. We are not affiliated with, endorsed by, or partnered with 99acres, Magicbricks, or any third-party property portal, and we do not sell leads sourced from those portals.',
    },
    {
      question: 'When do property portals perform well compared to Facebook Ads?',
      answer: 'Property portals tend to suit ready-to-move resale flats, rentals, and brokers serving urgent neighbourhood buyers who are actively searching today. Facebook and Instagram Ads tend to suit new residential launches, plotted developments, luxury projects, and channel partners seeking exclusive branded enquiries.',
    },
    {
      question: 'Can builders and channel partners combine portals with Meta Ads?',
      answer: 'Yes. Many Indian real estate teams use portals to capture immediate active-search demand while running Facebook and Instagram Ads to build exclusive mid-funnel pipelines routed into one centralized CRM.',
    },
  ],
  links: [
    { href: '/services/real-estate-marketing', label: 'Real Estate Marketing' },
    { href: '/real-estate-leads', label: 'Site-Visit Lead Systems' },
    { href: '/delhi-real-estate-leads', label: 'Delhi NCR Real Estate Leads' },
    { href: '/bangalore-real-estate-leads', label: 'Bangalore Real Estate Leads' },
  ],
};

// All Insight Articles (Full-body parity: tables, callouts, formula cards, creative teardowns, checklists, dates & related links)
for (const article of INSIGHT_ARTICLES) {
  const articlePath = getArticlePath(article);
  const sections: SsrSection[] = [];
  if (article.keyTakeaways.length > 0) {
    sections.push({ heading: 'Key Takeaways', bullets: article.keyTakeaways });
  }
  if (article.highlightBanner) {
    sections.push({
      heading: article.highlightBanner.eyebrow,
      paragraphs: [article.highlightBanner.quote],
    });
  }
  if (article.formulaCard) {
    sections.push({
      heading: `${article.formulaCard.label}: ${article.formulaCard.formula}`,
      paragraphs: [article.formulaCard.exampleTitle, article.formulaCard.note],
      bullets: article.formulaCard.exampleSteps,
    });
  }
  if (article.creativeBreakdown) {
    const cb = article.creativeBreakdown;
    sections.push({
      heading: `Ad Creative Breakdown (${cb.format} · ${cb.industry})`,
      table: {
        caption: `Illustrative creative architecture for ${cb.industry}`,
        headers: ['Element', 'Execution Detail'],
        rows: [
          ['Objective', cb.objective],
          ['Target Audience', cb.targetAudience],
          ['Hook', cb.hook],
          ['Problem Framed', cb.problem],
          ['Offer', cb.offer],
          ['Visual Hierarchy', cb.visualHierarchy],
          ['Copywriting', cb.copywriting],
          ['CTA', cb.cta],
        ],
      },
      bullets: cb.testingOpportunities.map((t) => `Test Idea: ${t}`),
      paragraphs: [cb.disclaimer],
    });
  }
  for (const sec of article.sections) {
    sections.push({
      heading: sec.heading,
      paragraphs: sec.paragraphs,
      ...(sec.bullets?.length ? { bullets: sec.bullets } : {}),
      ...(sec.table ? { table: sec.table } : {}),
      ...(sec.callout ? { callout: sec.callout } : {}),
    });
  }
  if (article.checklist) {
    sections.push({
      heading: article.checklist.title,
      paragraphs: [article.checklist.intro, article.checklist.closingNote],
      bullets: article.checklist.items.map(
        (it) => `${it.number}. ${it.question} — ${it.whyItMatters}`
      ),
    });
  }
  if (article.disclaimer) {
    sections.push({ heading: 'Important Context & Limitations', paragraphs: [article.disclaimer] });
  }
  const cat = INSIGHT_CATEGORIES.find((c) => c.slug === article.category);
  const relatedLinks: SsrLink[] = article.relatedSlugs
    .map((slug) => INSIGHT_ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => ({ href: getArticlePath(a), label: a.title }));

  contentMap[articlePath] = {
    h1: article.title,
    kicker: cat ? cat.name : 'Growth Intelligence',
    publishedDate: article.publishedDate,
    updatedDate: article.updatedDate,
    lead: article.excerpt,
    sections,
    links: [
      { href: article.primaryServicePath, label: article.primaryServiceLabel },
      ...relatedLinks,
      ...(cat ? [{ href: cat.path, label: cat.name }] : []),
      { href: '/insights', label: 'Growth Intelligence Hub' },
    ],
  };
}

// 6. Cost of Marketing Mistakes (Hub + 10 articles)
contentMap['/insights/cost-of-marketing-mistakes'] = {
  h1: 'The Cost of Marketing Mistakes in India',
  kicker: '10 Expensive Errors Explained',
  lead: 'Understand the exact operational and financial mistakes that quietly burn Indian ad budgets—from missing tracking to chasing cheap unqualified leads.',
  sections: [{ heading: 'All 10 Articles', bullets: MARKETING_MISTAKES_ARTICLES.map((a) => `${a.number}. ${a.title} — ${a.excerpt}`) }],
  links: MARKETING_MISTAKES_ARTICLES.map((a) => ({ href: `/insights/cost-of-marketing-mistakes/${a.slug}`, label: a.title })),
};
for (const m of MARKETING_MISTAKES_ARTICLES) {
  contentMap[`/insights/cost-of-marketing-mistakes/${m.slug}`] = {
    h1: m.title,
    kicker: `Mistake ${m.number} · Cost of Marketing Mistakes`,
    lead: m.excerpt,
    sections: [
      { heading: 'Why This Happens', paragraphs: [m.mistakeSummary], bullets: m.whyItHappens },
      { heading: m.illustrativeExample.heading, bullets: m.illustrativeExample.lines, paragraphs: [m.illustrativeExample.bottomLine, `Actual Business Risk: ${m.actualBusinessRisk}`] },
      { heading: 'How to Identify & Prevent It', bullets: [...m.howToIdentify.map((x) => `Identify: ${x}`), ...m.howToPrevent.map((x) => `Prevent: ${x}`)] },
    ],
    links: [{ href: m.relatedServicePath, label: m.relatedServiceLabel }, { href: '/insights/cost-of-marketing-mistakes', label: 'All Marketing Mistakes' }],
  };
}

// 7. Industry Growth Playbooks (Hub + 4 playbooks)
contentMap['/insights/industry-growth-playbooks'] = {
  h1: 'Industry Growth Playbooks for Indian Businesses',
  kicker: 'Vertical Execution Blueprints',
  lead: 'Practical Meta Ads, audience, creative, qualification, and CRM playbooks for Real Estate, Events & Hospitality, E-commerce/D2C, and Retail Showrooms.',
  sections: [{ heading: 'Available Playbooks', bullets: INDUSTRY_PLAYBOOKS.map((p) => `${p.name}: ${p.summary}`) }],
  links: INDUSTRY_PLAYBOOKS.map((p) => ({ href: `/insights/industry-growth-playbooks/${p.slug}`, label: `${p.name} Playbook` })),
};
for (const p of INDUSTRY_PLAYBOOKS) {
  contentMap[`/insights/industry-growth-playbooks/${p.slug}`] = {
    h1: p.headline,
    kicker: `${p.name} Growth Playbook`,
    lead: p.summary,
    sections: [
      { heading: 'Customer Behaviour & Challenges', paragraphs: [p.customerBehaviour], bullets: p.challenges },
      { heading: 'Audience, Creative & Conversion Strategy', bullets: [...p.audienceStrategy, ...p.creativeStrategy, ...p.conversionProcess] },
      { heading: 'Common Mistakes to Avoid', bullets: p.commonMistakes },
    ],
    links: [{ href: p.servicePath, label: p.serviceLabel }, { href: '/insights/industry-growth-playbooks', label: 'All Industry Playbooks' }],
  };
}

// 8. Supreme Metrix Perspective (Hub + 10 essays)
contentMap['/insights/supreme-metrix-perspective'] = {
  h1: 'The Supreme Metrix Perspective',
  kicker: 'Honest Essays for Founders',
  lead: PERSPECTIVE_RECURRING_LINE,
  sections: [{ heading: '10 Perspective Essays', bullets: PERSPECTIVE_ESSAYS.map((e) => `${e.number}. ${e.title} — ${e.excerpt}`) }],
  links: PERSPECTIVE_ESSAYS.map((e) => ({ href: `/insights/supreme-metrix-perspective/${e.slug}`, label: e.title })),
};
for (const e of PERSPECTIVE_ESSAYS) {
  contentMap[`/insights/supreme-metrix-perspective/${e.slug}`] = {
    h1: e.title,
    kicker: `Essay ${e.number} · Supreme Metrix Perspective`,
    lead: e.openingThesis,
    sections: [
      { heading: 'Full Perspective', paragraphs: e.paragraphs },
      { heading: e.practicalTakeaway.label, bullets: e.practicalTakeaway.points },
    ],
    links: [{ href: e.relatedServicePath, label: e.relatedServiceLabel }, { href: '/insights/supreme-metrix-perspective', label: 'All Perspective Essays' }],
  };
}

// 9. Meta Ads Updates Hub + 6 detail records from seo-ops/meta-updates-store.json
const updatesStorePath = path.resolve(rootDir, 'seo-ops', 'meta-updates-store.json');
if (fs.existsSync(updatesStorePath)) {
  const store = JSON.parse(fs.readFileSync(updatesStorePath, 'utf8'));
  const items = Array.isArray(store.items) ? store.items : [];
  contentMap['/meta-ads-updates'] = {
    h1: 'Meta Ads Updates & Intelligence for Indian Advertisers',
    kicker: 'Official Platform & ASCI Policy Tracker',
    lead: 'Stay informed on verified Meta Ads Manager, Advantage+, Business Suite, Instant Forms, WhatsApp, Pixel/CAPI, and Indian ASCI compliance updates.',
    sections: [{ heading: 'Published Updates', bullets: items.map((it: any) => `${it.headline} (${it.category} · ${it.sourceName})`) }],
    links: [...items.map((it: any) => ({ href: `/meta-ads-updates/${it.slug}`, label: it.headline })), { href: '/services/meta-ads', label: 'Meta Ads Management' }],
  };
  for (const it of items) {
    const pubDate = it.publishedDate ? String(it.publishedDate).slice(0, 10) : undefined;
    contentMap[`/meta-ads-updates/${it.slug}`] = {
      h1: it.headline,
      kicker: `${it.category} · Source: ${it.sourceName}`,
      ...(pubDate ? { publishedDate: pubDate, updatedDate: pubDate } : {}),
      lead: it.whatChanged,
      sections: [
        { heading: 'What This Means for Advertisers', paragraphs: [it.meaningForAdvertisers] },
        { heading: 'India Market Context', paragraphs: [it.indiaContext] },
        { heading: 'Recommended Actions', bullets: Array.isArray(it.recommendedActions) ? it.recommendedActions : [] },
      ],
      links: [
        { href: '/meta-ads-updates', label: 'All Meta Ads Updates' },
        { href: '/services/meta-ads', label: 'Meta Ads Services' },
        { href: '/meta-ads-glossary-india', label: 'Meta Ads Glossary India' },
        { href: '/about', label: 'About Supreme Metrix' },
        { href: '/contact', label: 'Contact Supreme Metrix' },
      ],
    };
  }
}

// 10. Meta Ads & Lead Generation Glossary India (52 terms — citeable reference & organic long-tail hub)
contentMap['/meta-ads-glossary-india'] = {
  h1: 'Meta Ads & Lead Generation Glossary India (52 Terms Explained)',
  kicker: 'Supreme Metrix Reference Library · 52 Terms',
  publishedDate: '2026-12-30',
  updatedDate: '2026-12-30',
  lead: 'Straight, jargon-free definitions for every Meta Ads, Facebook Ads, Instagram Ads, Pixel/Conversions API tracking, unit economics (CPL, CPQL, CAC, LTV, ROAS, MER), GST billing, and RERA compliance term—curated by Supreme Metrix India.',
  sections: [
    {
      heading: 'Quick Reference Index (All 52 Terms)',
      table: {
        caption: 'Supreme Metrix India Meta Ads, Tracking & Lead Generation Glossary',
        headers: ['Term', 'Category', 'Plain-English Definition'],
        rows: GLOSSARY_TERMS.map((t) => [t.term, t.category, t.definition]),
      },
    },
    {
      heading: 'Indian Market Context for Key Terms',
      bullets: GLOSSARY_TERMS.map((t) => `${t.term}: ${t.indiaContext}`),
    },
  ],
  links: [
    ...Array.from(
      new Map(GLOSSARY_TERMS.map((t) => [t.relatedPath, { href: t.relatedPath, label: t.relatedLabel }])).values()
    ),
    { href: '/services/meta-ads', label: 'Supreme Metrix Meta Ads' },
    { href: '/solutions-directory', label: 'Solutions & Search Topics Directory' },
    { href: '/about', label: 'About Supreme Metrix' },
  ],
};

// 10b. Solutions & Search Topics Directory (500+ human-readable phrases mapped cleanly to live routes)
contentMap['/solutions-directory'] = {
  h1: `Supreme Metrix Solutions & Search Topics Directory (${TOTAL_DIRECTORY_PHRASES} Topics)`,
  kicker: 'Complete Service, City, Industry & Guide Index · India',
  publishedDate: '2026-12-30',
  updatedDate: '2026-12-30',
  lead: `Search and browse ${TOTAL_DIRECTORY_PHRASES} real Supreme Metrix capabilities, Meta Ads topics, lead generation services, Indian Tier-1 and Tier-2 city hubs, industry verticals, tracking guides, and pricing resources mapped directly to live pages on suprememetrix.com.`,
  sections: SOLUTIONS_DIRECTORY.map((cat) => ({
    heading: `${cat.label} (${cat.items.length} Topics)`,
    paragraphs: [cat.summary],
    table: {
      caption: `Supreme Metrix ${cat.label} — Mapped Search Topics`,
      headers: ['Topic / Search Query', 'Destination Page'],
      rows: cat.items.map((item) => [item.phrase, item.path]),
    },
  })),
  links: [
    ...Array.from(
      new Map(
        SOLUTIONS_DIRECTORY.flatMap((cat) =>
          cat.items.map((item) => [item.path, { href: item.path, label: item.phrase }] as const)
        )
      ).values()
    ),
    { href: '/meta-ads-glossary-india', label: 'Meta Ads Glossary India' },
    { href: '/services', label: 'All Supreme Metrix Services' },
    { href: '/about', label: 'About Supreme Metrix' },
    { href: '/contact', label: 'Contact Supreme Metrix' },
  ],
};

// 10c. Live Multi-City & Dubai New Launch Projects Hub
contentMap['/new-launch-projects'] = {
  h1: 'New Launch Real Estate Projects Across Indian Cities & Dubai',
  kicker: 'Auto-Updated Every 6 Hours · Public Press Feed',
  publishedDate: '2026-12-30',
  updatedDate: '2026-12-30',
  lead: 'Live real estate launch announcements tracker covering Delhi, Gurugram, Noida & Greater Noida, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad, and Dubai—built to help developers and channel partners launch timely Meta Ads buyer pipelines.',
  sections: [
    {
      heading: 'Markets Tracked Automatically',
      bullets: [
        'Delhi NCR: Delhi, Gurugram, Noida & Greater Noida residential, luxury, and commercial launches.',
        'Mumbai & MMR, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, and Ahmedabad Tier-1 metros.',
        'Dubai & UAE: Off-plan launches across Downtown Dubai, Dubai Marina, Business Bay, Palm Jumeirah, Dubai Hills Estate, JVC, Creek Harbour, and Dubai South.',
      ],
    },
    {
      heading: 'Independence & Transparency Note',
      paragraphs: [
        'Announcements refresh automatically every 6 hours from public real estate press feeds with direct source links. Supreme Metrix is not affiliated with 99acres or the developers mentioned; projects are shown as public market benchmarks only.',
      ],
    },
  ],
  links: [
    { href: '/dubai-real-estate-leads', label: 'Dubai Real Estate Leads' },
    { href: '/real-estate-leads', label: 'Real Estate Leads Pan-India' },
    { href: '/delhi-ncr-real-estate-leads', label: 'Delhi NCR Real Estate Leads' },
    { href: '/mumbai-real-estate-leads', label: 'Mumbai Real Estate Leads' },
    { href: '/bangalore-real-estate-leads', label: 'Bengaluru Real Estate Leads' },
    { href: '/hyderabad-real-estate-leads', label: 'Hyderabad Real Estate Leads' },
    { href: '/pune-real-estate-leads', label: 'Pune Real Estate Leads' },
    { href: '/chennai-real-estate-leads', label: 'Chennai Real Estate Leads' },
    { href: '/kolkata-real-estate-leads', label: 'Kolkata Real Estate Leads' },
    { href: '/ahmedabad-real-estate-leads', label: 'Ahmedabad Real Estate Leads' },
    { href: '/clients', label: 'Clients & Real Estate Benchmarks' },
    { href: '/contact', label: 'Plan a Project Launch Campaign' },
  ],
};

// 11. Deterministic Topical Interlink Mesh Pass (Zero Orphans, Zero Dead Ends, Stronger Authority Flow)
const addUniqueLink = (route: string, href: string, label: string) => {
  const payload = contentMap[route];
  if (!payload || route === href || !contentMap[href]) return;
  if (!payload.links) payload.links = [];
  if (!payload.links.some((l) => l.href === href)) {
    payload.links.push({ href, label });
  }
};

// Cross-link all Tier-2 city pages in a ring + hub links so every city has strong inbound/outbound equity
const tier2Paths = TIER_2_CITIES.map((c) => c.path).filter((p) => contentMap[p]);
for (let i = 0; i < tier2Paths.length; i++) {
  const curr = tier2Paths[i];
  const currName = TIER_2_CITIES.find((c) => c.path === curr)?.name || curr;
  addUniqueLink('/digital-marketing-agency-tier-2-india', curr, `Digital Marketing Agency in ${currName}`);
  addUniqueLink('/industries', curr, `${currName} Marketing`);
  const next1 = tier2Paths[(i + 1) % tier2Paths.length];
  const next2 = tier2Paths[(i + 2) % tier2Paths.length];
  const next3 = tier2Paths[(i + 3) % tier2Paths.length];
  for (const n of [next1, next2, next3]) {
    const nName = TIER_2_CITIES.find((c) => c.path === n)?.name || n;
    addUniqueLink(curr, n, `Meta Ads & Digital Marketing in ${nName}`);
  }
  addUniqueLink(curr, '/digital-marketing-agency-tier-2-india', 'Tier-2 Indian Cities Hub');
  addUniqueLink(curr, '/insights/lead-generation/meta-ads-for-multi-city-business-india-strategy', 'Multi-City Meta Ads Strategy India');
  addUniqueLink(curr, '/meta-ads-glossary-india', 'Meta Ads Glossary India');
}

// Cross-link all Cost of Marketing Mistakes articles
const mistakePaths = MARKETING_MISTAKES_ARTICLES.map((m) => `/insights/cost-of-marketing-mistakes/${m.slug}`);
for (let i = 0; i < mistakePaths.length; i++) {
  const curr = mistakePaths[i];
  const m1 = MARKETING_MISTAKES_ARTICLES[(i + 1) % mistakePaths.length];
  const m2 = MARKETING_MISTAKES_ARTICLES[(i + 2) % mistakePaths.length];
  addUniqueLink(curr, `/insights/cost-of-marketing-mistakes/${m1.slug}`, m1.title);
  addUniqueLink(curr, `/insights/cost-of-marketing-mistakes/${m2.slug}`, m2.title);
  addUniqueLink(curr, '/meta-ads-pricing', 'Meta Ads Pricing Guide India');
  addUniqueLink(curr, '/meta-ads-glossary-india', 'Meta Ads Glossary India');
  addUniqueLink(curr, '/contact', 'Talk to Supreme Metrix');
}

// Cross-link all Industry Playbooks
for (const p of INDUSTRY_PLAYBOOKS) {
  const curr = `/insights/industry-growth-playbooks/${p.slug}`;
  for (const other of INDUSTRY_PLAYBOOKS) {
    if (other.slug !== p.slug) {
      addUniqueLink(curr, `/insights/industry-growth-playbooks/${other.slug}`, `${other.name} Growth Playbook`);
    }
  }
  addUniqueLink(curr, '/industries', 'Industries Served by Supreme Metrix');
  addUniqueLink(curr, '/meta-ads-glossary-india', 'Meta Ads Glossary India');
  addUniqueLink(curr, '/contact', 'Discuss Your Industry Funnel');
}

// Cross-link all Supreme Metrix Perspective essays
const perspPaths = PERSPECTIVE_ESSAYS.map((e) => `/insights/supreme-metrix-perspective/${e.slug}`);
for (let i = 0; i < perspPaths.length; i++) {
  const curr = perspPaths[i];
  const p1 = PERSPECTIVE_ESSAYS[(i + 1) % perspPaths.length];
  const p2 = PERSPECTIVE_ESSAYS[(i + 2) % perspPaths.length];
  addUniqueLink(curr, `/insights/supreme-metrix-perspective/${p1.slug}`, p1.title);
  addUniqueLink(curr, `/insights/supreme-metrix-perspective/${p2.slug}`, p2.title);
  addUniqueLink(curr, '/about', 'About Supreme Metrix');
  addUniqueLink(curr, '/best-meta-ads-agency-india', 'Choosing a Meta Ads Agency India');
  addUniqueLink(curr, '/contact', 'Contact Supreme Metrix');
}

// Ensure core hubs link cleanly to legal, glossary, brand, and vertical hubs
for (const hub of ['/about', '/contact', '/clients', '/work', '/services', '/services/meta-ads', '/services/lead-generation', '/questions', '/faqs', '/insights']) {
  addUniqueLink(hub, '/meta-ads-glossary-india', 'Meta Ads Glossary India');
  addUniqueLink(hub, '/solutions-directory', 'Solutions & Search Topics Directory');
  addUniqueLink(hub, '/about', 'About Supreme Metrix');
  addUniqueLink(hub, '/services/meta-ads', 'Supreme Metrix Meta Ads');
  addUniqueLink(hub, '/privacy-policy', 'Privacy Policy');
  addUniqueLink(hub, '/terms-and-conditions', 'Terms & Conditions');
  addUniqueLink(hub, '/cookie-policy', 'Cookie Policy');
}
for (const v of ['/school-admission-lead-generation', '/gym-fitness-lead-generation', '/clinic-healthcare-marketing']) {
  addUniqueLink('/services', v, contentMap[v]?.h1 || v);
  addUniqueLink('/services/lead-generation', v, contentMap[v]?.h1 || v);
  addUniqueLink('/clients', v, contentMap[v]?.h1 || v);
  addUniqueLink(v, '/industries', 'All Industries Served');
  addUniqueLink(v, '/meta-ads-glossary-india', 'Meta Ads Glossary India');
}
addUniqueLink('/services/meta-ads', '/facebook-ads-agency', 'Facebook Ads Agency India');
addUniqueLink('/services/meta-ads', '/instagram-ads-agency', 'Instagram Ads Agency India');
addUniqueLink('/about', '/facebook-ads-agency', 'Facebook Ads Agency India');
addUniqueLink('/about', '/corporate-event-party-lead-generation', 'Corporate Event Leads');
addUniqueLink('/real-estate-leads', '/choosing-a-real-estate-marketing-agency', 'Choosing a Real Estate Marketing Agency');
addUniqueLink('/real-estate-leads', '/new-launch-projects', 'New Launch Projects Tracker (India & Dubai)');
addUniqueLink('/real-estate-leads', '/dubai-real-estate-leads', 'Dubai Real Estate Leads');
addUniqueLink('/services/real-estate-marketing', '/new-launch-projects', 'New Launch Projects Tracker (India & Dubai)');
addUniqueLink('/services/real-estate-marketing', '/dubai-real-estate-leads', 'Dubai Real Estate Leads');
addUniqueLink('/clients', '/new-launch-projects', 'New Launch Projects Tracker (India & Dubai)');
addUniqueLink('/clients', '/dubai-real-estate-leads', 'Dubai Real Estate Leads');
addUniqueLink('/industries', '/dubai-real-estate-leads', 'Dubai Real Estate Leads');
addUniqueLink('/industries', '/new-launch-projects', 'New Launch Projects Tracker');
addUniqueLink('/insights', '/insights/business-growth/instagram-organic-growth-strategy-india', 'Instagram Organic Growth Strategy India');
addUniqueLink('/insights', '/insights/agency-selection-test', 'Agency Selection Test');
addUniqueLink('/insights', '/insights/first-30-days-with-an-agency', 'First 30 Days With an Agency');

// Guarantee every route has >= 3 inbound links from a relevant parent hub & >= 5 outbound links
const allSsrRoutes = Object.keys(contentMap);
const computeInboundCounts = () => {
  const counts: Record<string, number> = {};
  for (const r of allSsrRoutes) counts[r] = 0;
  for (const payload of Object.values(contentMap)) {
    const seen = new Set<string>();
    for (const l of payload.links || []) {
      const tgt = l.href.replace(/\/+$/, '') || '/';
      if (!seen.has(tgt) && counts[tgt] !== undefined) {
        counts[tgt] += 1;
        seen.add(tgt);
      }
    }
  }
  return counts;
};

const inCounts = computeInboundCounts();
const parentHubs = ['/insights', '/services', '/industries', '/about', '/questions', '/clients', '/work', '/faqs'];
for (const r of allSsrRoutes) {
  let deficit = 3 - (inCounts[r] || 0);
  if (deficit > 0) {
    const label = contentMap[r].h1.split('|')[0].split('—')[0].trim();
    const candidates = r.startsWith('/insights/')
      ? ['/insights', '/questions', '/meta-ads-glossary-india', '/faqs', '/about']
      : r.includes('digital-marketing-agency-')
        ? ['/digital-marketing-agency-tier-2-india', '/industries', '/services', '/about']
        : r.includes('real-estate')
          ? ['/real-estate-leads', '/services/real-estate-marketing', '/industries', '/clients']
          : parentHubs;
    for (const hub of candidates) {
      if (deficit <= 0) break;
      if (hub === r || !contentMap[hub]) continue;
      if (!(contentMap[hub].links || []).some((l) => l.href === r)) {
        addUniqueLink(hub, r, label);
        deficit -= 1;
      }
    }
  }
  // Ensure >= 5 outbound links for crawl depth & authority flow
  const fallbackOut: SsrLink[] = [
    { href: '/services/meta-ads', label: 'Supreme Metrix Meta Ads' },
    { href: '/meta-ads-glossary-india', label: 'Meta Ads Glossary India' },
    { href: '/questions', label: 'Marketing Questions Answered' },
    { href: '/about', label: 'About Supreme Metrix' },
    { href: '/contact', label: 'Contact Supreme Metrix' },
  ];
  for (const fb of fallbackOut) {
    if ((contentMap[r].links || []).length >= 5) break;
    addUniqueLink(r, fb.href, fb.label);
  }
}

const outPath = path.resolve(rootDir, 'public', 'ssr-content.json');
fs.writeFileSync(outPath, JSON.stringify(contentMap), 'utf8');
const stats = fs.statSync(outPath);
console.log(`Generated public/ssr-content.json: ${Object.keys(contentMap).length} routes (${Math.round(stats.size / 1024)} KB)`);
