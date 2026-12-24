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

interface SsrSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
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
  lead: 'We are a dedicated lead generation company in India built to give businesses dependable assurance of qualified leads—combining India-first Meta Ads (Facebook & Instagram), audience pre-screening, landing pages, and CRM follow-up systems. Assurance means a verified qualification process (city filtering, intent screening, Pixel/CAPI tracking, and CRM routing)—never a promise of guaranteed sales, CPL, or ROAS.',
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
    { href: '/services/meta-ads', label: 'Meta Ads Management' },
    { href: '/services/lead-generation', label: 'Lead Generation Services' },
    { href: '/services/real-estate-marketing', label: 'Real Estate Marketing' },
    { href: '/services/crm-sales-automation', label: 'CRM & Sales Automation' },
    { href: '/wedding-singer-sufi-band-leads', label: 'Wedding Singer & Sufi Band Leads' },
    { href: '/birthday-party-event-marketing', label: 'Birthday Party Event Marketing' },
    { href: '/multi-business-growth-marketing-agency', label: 'Multi-Business Marketing' },
    { href: '/questions', label: 'Marketing Questions Answered' },
    { href: '/meta-ads-updates', label: 'Meta Ads Updates & Intelligence' },
    { href: '/contact', label: 'Contact Supreme Metrix' },
  ],
};

// 2. Core Brand / Utility / Conversion / Hub Pages
contentMap['/about'] = {
  h1: 'About Supreme Metrix — Strategy-First Meta Ads & Lead Generation',
  kicker: 'We Know Your Customer · India',
  lead: 'Supreme Metrix is a Meta Ads and lead generation company in India built around transparent strategy, honest business economics, clean tracking, and structured sales follow-up—not guaranteed-sales hype.',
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
  ],
  links: [
    { href: '/services/meta-ads', label: 'Meta Ads Agency' },
    { href: '/clients', label: 'Clients & Industries' },
    { href: '/work', label: 'Selected Work' },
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
    { href: '/wedding-singer-sufi-band-leads', label: 'Wedding Singer & Sufi Band Leads' },
    { href: '/birthday-party-event-marketing', label: 'Birthday Party Event Marketing' },
    { href: '/corporate-event-party-lead-generation', label: 'Corporate Event Leads' },
    { href: '/multi-business-growth-marketing-agency', label: 'Multi-Business Marketing' },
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
  lead: 'Straight, jargon-free answers to the exact questions Indian business owners ask about Meta Ads budgets, GST billing, Instant Forms vs landing pages, qualified leads, speed-to-lead, RERA compliance, and agency retainers.',
  sections: [
    {
      heading: 'Topics Covered Inside This Hub',
      bullets: [
        'Getting Started & Realistic Expectations (no guaranteed overnight sales)',
        'Ad Budgets, Agency Fees & 18% GST Structure in India',
        'Campaign Strategy, ODAX Objectives & TOFU/MOFU/BOFU Funnels',
        'Lead Quality, Qualification Questions & WhatsApp Follow-Up',
        'Meta Pixel, Conversions API & Attribution Basics',
        'Industry Notes: Real Estate, Weddings, Events, D2C & Tier-2 Cities',
      ],
    },
  ],
  faqs: [
    {
      question: 'How do I choose between Instant Forms and a landing page on Meta Ads?',
      answer:
        'Use Instant Forms with high-intent screening questions when testing fast or serving mobile-heavy Tier-2 markets; use dedicated landing pages when selling higher-ticket offers requiring deeper proof, RERA details, or stronger self-qualification.',
    },
    {
      question: 'Does Supreme Metrix guarantee fixed leads, CPL, or ROAS?',
      answer:
        'No. Ad performance depends on offer fit, pricing, competition, creative quality, and sales follow-up speed. We commit to disciplined strategy, clean tracking, qualification hygiene, and transparent reporting.',
    },
  ],
  links: [
    { href: '/faqs', label: 'Agency FAQs' },
    { href: '/meta-ads-pricing', label: 'Meta Ads Pricing India' },
    { href: '/insights', label: 'Growth Intelligence Hub' },
    { href: '/contact', label: 'Ask a Strategist' },
  ],
};

contentMap['/faqs'] = {
  h1: 'Frequently Asked Questions — Working With Supreme Metrix',
  kicker: 'Straight Answers',
  lead: 'Direct answers on pricing, Meta ad account ownership, reporting cadence, lead qualification, GST invoicing, and timelines for Indian businesses.',
  sections: [
    {
      heading: 'Common Decision Areas',
      bullets: [
        'You retain 100% ownership of your Meta Business Manager, ad account, Pixel, and data.',
        'Ad spend is paid directly by you to Meta and separated cleanly from management retainers.',
        'Weekly performance summaries focus on qualified enquiries, creative fatigue, and CRM sales feedback.',
      ],
    },
  ],
  links: [
    { href: '/questions', label: '10-Category Questions Hub' },
    { href: '/meta-ads-pricing', label: 'Meta Ads Pricing' },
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
  links: Object.values(SERVICE_PAGES).map((s) => ({ href: s.path, label: s.title })),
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
  links: [...INSIGHT_CATEGORIES.map((c) => ({ href: c.path, label: c.name })), { href: '/insights/tools', label: 'Growth Calculators' }, { href: '/meta-ads-updates', label: 'Meta Ads Updates' }],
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
  h1: 'Property Portals vs Facebook & Instagram Ads: Neutral Real Estate Guide',
  kicker: 'Real Estate Acquisition Comparison',
  lead: 'An independent comparison of shared property portals (99acres, Magicbricks) versus exclusive Facebook and Instagram Meta Ads pipelines for Indian developers and channel partners.',
  sections: [
    { heading: 'Key Trade-Offs', bullets: ['Property portals capture active searchers but typically sell shared leads to multiple brokers.', 'Meta Ads build exclusive mid-funnel buyer pipelines when paired with RERA-clear landing pages, budget screening, WhatsApp automation, and fast CRM follow-up (<20 min).', 'Many Indian developers combine both channels inside one centralized CRM.'] },
  ],
  links: [{ href: '/services/real-estate-marketing', label: 'Real Estate Marketing' }, { href: '/real-estate-leads', label: 'Site-Visit Lead Systems' }],
};

// All Insight Articles
for (const article of INSIGHT_ARTICLES) {
  const articlePath = getArticlePath(article);
  const sections: SsrSection[] = [];
  if (article.keyTakeaways.length > 0) sections.push({ heading: 'Key Takeaways', bullets: article.keyTakeaways });
  for (const sec of article.sections) {
    sections.push({ heading: sec.heading, paragraphs: sec.paragraphs, ...(sec.bullets?.length ? { bullets: sec.bullets } : {}) });
  }
  const cat = INSIGHT_CATEGORIES.find((c) => c.slug === article.category);
  contentMap[articlePath] = {
    h1: article.title,
    kicker: cat ? cat.name : 'Growth Intelligence',
    lead: article.excerpt,
    sections,
    links: [{ href: article.primaryServicePath, label: article.primaryServiceLabel }, ...(cat ? [{ href: cat.path, label: cat.name }] : []), { href: '/insights', label: 'Growth Intelligence Hub' }],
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
    contentMap[`/meta-ads-updates/${it.slug}`] = {
      h1: it.headline,
      kicker: `${it.category} · Source: ${it.sourceName}`,
      lead: it.whatChanged,
      sections: [
        { heading: 'What This Means for Advertisers', paragraphs: [it.meaningForAdvertisers] },
        { heading: 'India Market Context', paragraphs: [it.indiaContext] },
        { heading: 'Recommended Actions', bullets: Array.isArray(it.recommendedActions) ? it.recommendedActions : [] },
      ],
      links: [{ href: '/meta-ads-updates', label: 'All Meta Ads Updates' }, { href: '/services/meta-ads', label: 'Meta Ads Services' }],
    };
  }
}

const outPath = path.resolve(rootDir, 'public', 'ssr-content.json');
fs.writeFileSync(outPath, JSON.stringify(contentMap), 'utf8');
const stats = fs.statSync(outPath);
console.log(`Generated public/ssr-content.json: ${Object.keys(contentMap).length} routes (${Math.round(stats.size / 1024)} KB)`);
