import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

const FAQ_CATEGORIES = [
  'All Topics',
  'Meta Ads & Facebook Advertising',
  'Performance Marketing',
  'Real Estate Lead Generation',
  'E-commerce & D2C',
  'Social Media Marketing',
  'Pricing & Agency Services',
  'Tracking, Reporting & Conversion Optimisation',
] as const;

type FaqCategory = (typeof FAQ_CATEGORIES)[number];

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: Exclude<FaqCategory, 'All Topics'>;
  relatedLabel: string;
  relatedPath: string;
}

const ALL_FAQS: FaqItem[] = [
  {
    id: 'what-does-supreme-metrix-do',
    question: 'What does Supreme Metrix do?',
    category: 'Pricing & Agency Services',
    answer:
      'Supreme Metrix is a digital growth and performance marketing agency helping Indian businesses attract customers through Meta Ads (Facebook & Instagram), conversion-focused websites, WhatsApp workflows, and structured CRM follow-up systems. We align audience research, ad creatives, landing pages, and lead management so marketing spend translates into real customer conversations and sales.',
    relatedLabel: 'Explore All Services',
    relatedPath: '/services',
  },
  {
    id: 'industries-we-work-with',
    question: 'Which industries does Supreme Metrix work with?',
    category: 'Pricing & Agency Services',
    answer:
      'We partner with brands across Fashion & D2C Apparel, E-commerce & Consumer FMCG, Luxury Weddings, Live Entertainment & Artist Management, Event Production & Private Screening Rooms, Kids & Family Experiences, Health & Wellness, B2B Manufacturing, and Real Estate marketing.',
    relatedLabel: 'View Clients & Industries',
    relatedPath: '/clients',
  },
  {
    id: 'how-meta-ads-help',
    question: 'How do Meta Ads help businesses generate leads and sales?',
    category: 'Meta Ads & Facebook Advertising',
    answer:
      'Meta Ads put your product or service directly in front of ideal buyers across Instagram Reels, Stories, and Facebook Feeds using geographic, behavioral, and creative hooks. For service businesses and real estate, campaigns route intent into custom qualification forms or Click-to-WhatsApp chats; for online stores, Dynamic Catalog and Conversion API campaigns optimize directly toward online purchases.',
    relatedLabel: 'Meta Ads Agency',
    relatedPath: '/meta-ads-agency',
  },
  {
    id: 'fb-vs-ig-difference',
    question: 'What is the difference between Facebook Ads and Instagram Ads?',
    category: 'Meta Ads & Facebook Advertising',
    answer:
      'Both run inside the Meta Ads Manager ecosystem but excel with slightly different formats and buyer stages. Instagram Ads lean heavily on vertical Reels and Story storytelling suited to visual discovery in fashion, weddings, and lifestyle D2C; Facebook Feeds and Instant Forms frequently deliver strong reach among family decision-makers, homeowners, and B2B owners across metro and regional markets.',
    relatedLabel: 'Compare Facebook & Instagram Ads',
    relatedPath: '/facebook-ads-agency',
  },
  {
    id: 'budget-to-start',
    question: 'How much budget is needed to start Meta Ads?',
    category: 'Pricing & Agency Services',
    answer:
      'Starter campaigns depend on your city competition and product ticket size. Local service businesses and focused B2C campaigns can begin testing cleanly with disciplined starter budgets focused on one city radius and offer, whereas competitive luxury real estate or multi-SKU pan-India e-commerce stores require higher testing headroom so Meta exits the learning phase cleanly.',
    relatedLabel: 'Discuss Your Budget Plan',
    relatedPath: '/contact',
  },
  {
    id: 'time-to-results',
    question: 'How long does it take to see results from performance marketing?',
    category: 'Performance Marketing',
    answer:
      'Enquiries and storefront traffic often begin within days of campaign launch, while reliable signal optimization usually takes 14 to 30 days as Meta learns from real buyer interactions and creative winners emerge. Longer-ticket industries like luxury weddings and residential real estate naturally involve longer multi-week sales follow-up cycles before final bookings close.',
    relatedLabel: 'Performance Marketing Approach',
    relatedPath: '/performance-marketing',
  },
  {
    id: 'guaranteed-leads-sales',
    question: 'Do you guarantee a specific number of leads, ROI or sales?',
    category: 'Performance Marketing',
    answer:
      'No—and any agency promising guaranteed fixed CPLs, exact lead quotas, or fixed ROAS numbers before studying your market is guessing. Ad auction prices fluctuate dynamically with competition, seasonality, product price, and sales team follow-up speed. What we do commit to is transparent tracking, honest reporting, disciplined creative testing, and rapid optimization.',
    relatedLabel: 'Read Terms & Transparency Standards',
    relatedPath: '/terms-and-conditions',
  },
  {
    id: 'lead-generation-pricing',
    question: 'How is lead generation pricing structured?',
    category: 'Pricing & Agency Services',
    answer:
      'Pricing consists of two transparent parts: your direct ad media spend paid straight to Meta or ad platforms from your own account, plus a structured monthly retainer or project fee covering strategy, ad creative production, campaign optimization, and optional landing page or CRM pipeline integration.',
    relatedLabel: 'Lead Generation Services',
    relatedPath: '/lead-generation',
  },
  {
    id: 'ad-budget-payment',
    question: 'Is ad spend separate from agency management fees?',
    category: 'Pricing & Agency Services',
    answer:
      'Yes. Your ad spend is billed directly inside your own Meta Business Manager ad account via your card or billing profile, giving you 100% visibility into every rupee spent on media alongside clear invoicing for agency execution.',
    relatedLabel: 'Meta Ads Management',
    relatedPath: '/meta-ads-management',
  },
  {
    id: 'real-estate-lead-gen',
    question: 'How can real estate developers and brokers generate qualified buyer leads?',
    category: 'Real Estate Lead Generation',
    answer:
      'Real estate teams convert more site visits when ads separate end-user families from investors, state transparent starting price bands and corridor connectivity, ask qualifying budget/timeline questions in custom Lead Forms or project landing pages, and sync enquiries immediately into a CRM for rapid WhatsApp and phone follow-ups.',
    relatedLabel: 'Real Estate Marketing',
    relatedPath: '/real-estate-marketing',
  },
  {
    id: 'real-estate-ncr-delhi',
    question: 'Do you handle campaigns for Delhi NCR and Gurugram real estate?',
    category: 'Real Estate Lead Generation',
    answer:
      'Yes. We build city-corridor and pin-code campaigns tailored to buyers evaluating developments across Gurugram, Delhi, Noida, Greater Noida, and major Indian metropolitan markets—respecting Meta housing ad rules and micro-market nuances.',
    relatedLabel: 'Real Estate Meta Ads',
    relatedPath: '/real-estate-meta-ads',
  },
  {
    id: 'ecommerce-d2c-growth',
    question: 'How do you help e-commerce and D2C brands grow online sales?',
    category: 'E-commerce & D2C',
    answer:
      'We pair weekly creative testing (problem-solution videos, styling Reels, ingredient or quality breakdowns) with Advantage+ Shopping campaigns, Dynamic Catalog retargeting, mobile product-page clarity checks, and post-purchase WhatsApp retention flows.',
    relatedLabel: 'E-commerce & D2C Marketing',
    relatedPath: '/ecommerce-marketing',
  },
  {
    id: 'landing-pages-creatives',
    question: 'Do you create ad creatives and landing pages as well?',
    category: 'Tracking, Reporting & Conversion Optimisation',
    answer:
      'Yes. Ads and landing pages must speak the exact same promise. Depending on your engagement scope, Supreme Metrix designs static/carousel ad creatives, short-form Reels direction, custom conversion landing pages, and CRM-integrated lead forms.',
    relatedLabel: 'Website Development',
    relatedPath: '/services/website-development',
  },
  {
    id: 'how-to-start',
    question: 'How do I get started with Supreme Metrix?',
    category: 'Pricing & Agency Services',
    answer:
      'Book a quick discovery conversation through our Contact page or message us directly on WhatsApp (+91 9667173693). Share your business category, city, and goals—we will review your current customer journey and walk through practical next steps with zero pushy sales scripts.',
    relatedLabel: 'Contact Supreme Metrix',
    relatedPath: '/contact',
  },
  {
    id: 'social-media-vs-paid',
    question: 'Should we invest in Social Media Management alongside Paid Ads?',
    category: 'Social Media Marketing',
    answer:
      'Yes. Almost every Indian buyer taps your brand handle or checks recent Instagram posts before submitting a high-value lead or placing a prepaid D2C order. Consistent organic grids, helpful highlights, and genuine reels directly reduce buyer hesitation and strengthen ad efficiency.',
    relatedLabel: 'Social Media Management',
    relatedPath: '/services/social-media-management',
  },
  {
    id: 'pixel-capi-tracking',
    question: 'How do you set up tracking and reporting for campaigns?',
    category: 'Tracking, Reporting & Conversion Optimisation',
    answer:
      'We verify clean Meta Pixel, Conversion API, Google Analytics 4 (GA4), Google Tag Manager events, and UTM parameters tied to your enquiry forms or checkout steps, paired with plain-English weekly reports highlighting enquiry quality and sales feedback.',
    relatedLabel: 'CRM & Sales Automation',
    relatedPath: '/services/crm-sales-automation',
  },
  {
    id: 'how-meta-ads-work-faq',
    question: 'How do Meta Ads work for lead generation and online sales?',
    category: 'Meta Ads & Facebook Advertising',
    answer:
      'Meta Ads match your creatives to high-intent Instagram and Facebook users through real-time auction optimization. By sending clean Conversion API and Pixel signals back from qualified lead forms, WhatsApp chats, or website checkouts, Meta learns who your best customers are during the initial 50-event learning phase and scales delivery efficiently.',
    relatedLabel: 'Read How Meta Ads Work Guide',
    relatedPath: '/how-meta-ads-work',
  },
  {
    id: 'portals-vs-meta-new-projects',
    question: 'Are property portals (like 99acres or Magicbricks) or Meta Ads better for new project leads?',
    category: 'Real Estate Lead Generation',
    answer:
      'Property portals capture active searchers looking at resale or ready-to-move apartments—often sharing leads with multiple agents. Meta Ads excel at building an exclusive, branded pipeline for new project launches, gated residential towers, and luxury developments where visual storytelling and ticket-size qualification matter.',
    relatedLabel: 'Portals vs Meta Ads Comparison',
    relatedPath: '/insights/property-portals-vs-facebook-instagram-ads',
  },
  {
    id: 'bangalore-delhi-pan-india-real-estate',
    question: 'Do you generate real estate and business leads in Bangalore, Delhi NCR, and pan-India?',
    category: 'Real Estate Lead Generation',
    answer:
      'Yes. We run micro-market campaigns across Delhi, Gurugram, Noida, Greater Noida, Bengaluru (Whitefield, Sarjapur Road, ORR, North Bangalore), Mumbai, Pune, Hyderabad, Chennai, and Ahmedabad—tailoring ad hooks, budget filters, and WhatsApp CRM pipelines to each local buyer profile.',
    relatedLabel: 'Explore Bangalore Real Estate Leads',
    relatedPath: '/bangalore-real-estate-leads',
  },
  {
    id: 'meta-ads-vs-google-ads-faq',
    question: 'Should we run Meta Ads or Google Ads first for our business in India?',
    category: 'Meta Ads & Facebook Advertising',
    answer:
      'Meta Ads (Facebook & Instagram) work best when buyers need visual storytelling, lifestyle proof, or discovery—such as D2C brands, weddings, private venues, and new real estate launches—often at lower entry cost than competitive Google Search CPCs. Combining strong Meta Ads with clean organic search SEO gives you both demand creation and search capture.',
    relatedLabel: 'Compare Meta Ads vs Google Ads',
    relatedPath: '/meta-ads-vs-google-ads',
  },
  {
    id: 'meta-ads-services-scope-faq',
    question: 'What is included in Supreme Metrix Meta Ads services?',
    category: 'Meta Ads & Facebook Advertising',
    answer:
      'Our Meta Ads services cover Meta Business Manager and Pixel/Conversion API setup, cold prospecting and retargeting campaign architecture, weekly Reels and static creative testing, custom lead-qualification forms or landing pages, and WhatsApp/CRM routing inside your own ad account.',
    relatedLabel: 'Explore Meta Ads Services',
    relatedPath: '/meta-ads-services',
  },
  {
    id: 'big-fat-wedding-planners-faq',
    question: 'How do wedding planners and decorators get high-budget big fat wedding enquiries?',
    category: 'Performance Marketing',
    answer:
      'High-budget wedding planners and luxury decorators attract qualified families by showcasing full-scale venue transformations and guest hospitality in Instagram Reels ads, targeting feeder Tier-1 and NRI households months before muhurat dates, and pre-screening guest count, city, and budget range inside custom forms.',
    relatedLabel: 'Explore Wedding Planner Marketing',
    relatedPath: '/wedding-planner-marketing',
  },
  {
    id: 'event-artists-singers-booking-faq',
    question: 'Can you generate bookings for live singers, artist management companies, and stage production?',
    category: 'Social Media Marketing',
    answer:
      'Yes. Working with live entertainment, musical phera vocalists, and LED production brands, we convert authentic stage performance Reels into targeted Meta Ads reaching both wedding families/corporate teams directly and B2B wedding planners.',
    relatedLabel: 'Artist & Singer Event Marketing',
    relatedPath: '/artist-booking-event-marketing',
  },
  {
    id: 'marriage-bureau-leads-faq',
    question: 'How can marriage bureaus and matchmaking agencies get verified family leads online?',
    category: 'Performance Marketing',
    answer:
      'Marriage bureaus win serious enquiries through dignified, privacy-led Meta Ads separating parent campaigns from self-registered professional campaigns—paired with discreet intake qualification (city, profile preferences, advisory membership fit) and organized CRM follow-up.',
    relatedLabel: 'Marriage Bureau Marketing',
    relatedPath: '/marriage-bureau-marketing',
  },
  {
    id: 'why-agencies-charge-5k-vs-25k-faq',
    question: 'Why does one agency charge ₹5,000 and another ₹25,000 for Meta Ads?',
    category: 'Pricing & Agency Services',
    answer:
      'The fee gap usually reflects how much skilled time, research, creative testing, tracking setup, and weekly lead-quality auditing can realistically fit inside the retainer. Lower fees can work for simple lean setups, while structured retainers cover deeper strategy, creative iteration, Conversion API hygiene, and sales-aligned reporting.',
    relatedLabel: 'Read ₹5,000 vs ₹25,000 Breakdown',
    relatedPath: '/insights/agency-pricing/why-agencies-charge-5000-vs-25000',
  },
  {
    id: 'why-cheap-leads-expensive-faq',
    question: 'Why are cheaper leads often more expensive for my business?',
    category: 'Performance Marketing',
    answer:
      'Unfiltered ads and default autofill forms lower Cost Per Lead (CPL) by attracting low-intent browsers. Once you measure qualified leads and actual closed sales, a higher CPL with proper budget screening frequently yields a much lower Cost Per Customer (CAC) and saves hours of wasted sales calls.',
    relatedLabel: 'Read Cheap Leads vs CAC Guide',
    relatedPath: '/insights/lead-generation/why-cheap-leads-are-expensive',
  },
  {
    id: 'freelancer-vs-agency-faq',
    question: 'Should I hire a freelancer or a marketing agency for Meta Ads?',
    category: 'Pricing & Agency Services',
    answer:
      'A focused freelancer can be a great fit when you already have internal designers, landing pages, and time to coordinate execution. A structured agency adds value when media buying, ad creatives, tracking, web conversion pages, and CRM pipelines need coordinated weekly execution with backup coverage.',
    relatedLabel: 'Compare Freelancer vs Agency',
    relatedPath: '/insights/agency-pricing/freelancer-vs-agency-real-difference',
  },
  {
    id: 'meet-strategist-before-hiring-faq',
    question: 'Should I speak to the person executing my campaigns before hiring an agency?',
    category: 'Pricing & Agency Services',
    answer:
      'Yes. Sales conversations help clarify commercial fit and scope, while meeting the actual campaign strategist confirms how they think about your customer, creative testing, tracking, and lead quality before you commit budget.',
    relatedLabel: 'Read 5 Questions to Ask',
    relatedPath: '/insights/founder-insights/before-hiring-marketing-agency-talk-to-strategist',
  },
  {
    id: '3x-roas-not-profitable-faq',
    question: 'Does a 3x ROAS on Meta Ads always mean my campaign is profitable?',
    category: 'E-commerce & D2C',
    answer:
      'No. ROAS divides top-line sales revenue by ad spend without subtracting product cost (COGS), shipping, packaging, returns/RTO, discounts, payment fees, or agency retainers. Only contribution margin after variable costs shows whether a campaign actually makes money.',
    relatedLabel: 'Read Contribution Margin Guide',
    relatedPath: '/insights/business-growth/3x-roas-not-profitable',
  },
];

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(ALL_FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_FAQS.filter((item) => {
      const categoryMatch =
        selectedCategory === 'All Topics' || item.category === selectedCategory;
      const searchMatch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Frequently Asked Questions — Supreme Metrix',
        url: `${SITE_URL}/faqs`,
        description:
          'Answers to common questions about Meta Ads, performance marketing, real estate lead generation, D2C e-commerce growth, pricing, and tracking at Supreme Metrix.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'FAQs', item: `${SITE_URL}/faqs` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: ALL_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="FAQs — Meta Ads, Lead Generation & Pricing | Supreme Metrix"
        description="Straight answers about Meta Ads, Facebook & Instagram campaigns, real estate buyer leads, D2C e-commerce, pricing structure, and reporting at Supreme Metrix."
        path="/faqs"
        schema={faqSchema}
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">FAQs</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#FF6548] sm:text-sm">
              Knowledge Base &amp; Honest Answers
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="FREQUENTLY ASKED"
                speedMs={24}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">QUESTIONS.</span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              Everything Indian business owners ask before starting Meta Ads, real estate
              campaigns, e-commerce scaling, social media management, or CRM systems with Supreme
              Metrix.
            </p>
          </div>

          {/* Search Input */}
          <div className="mt-8 max-w-xl">
            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-4 w-4 text-[#596579]"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics (e.g. Meta Ads, real estate, budget, D2C, tracking)..."
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-[#F5F8FC] pl-11 pr-10 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:border-[#1838E8] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#596579] hover:text-[#101D35]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#1838E8] bg-[#1838E8] text-white'
                      : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="text-[#596579]">Looking for deeper search-intent answers?</span>
            <Link
              to="/questions"
              className="inline-flex items-center gap-1 text-[#1838E8] hover:underline"
            >
              <span>Explore the 10-Category Marketing Questions Hub</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <Link
              to="/meta-ads-updates"
              className="text-[#202431] hover:text-[#1838E8] hover:underline"
            >
              Meta Ads Updates &amp; Policy News
            </Link>
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="bg-[#F5F8FC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between text-xs font-semibold text-[#596579]">
            <span>
              Showing {filteredFaqs.length} of {ALL_FAQS.length} answers
            </span>
            {(selectedCategory !== 'All Topics' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Topics');
                  setSearchQuery('');
                }}
                className="font-bold text-[#1838E8] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-3xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="font-heading text-xl font-bold text-[#202431]">
                No matching question found
              </p>
              <p className="mt-2 text-sm text-[#596579]">
                Try clearing your search term or reach out directly on WhatsApp for a quick answer.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                          {faq.category}
                        </p>
                        <h2 className="mt-1 font-heading text-base font-bold text-[#202431] sm:text-lg">
                          {faq.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#596579] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#1838E8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E5EAF2] bg-[#F5F8FC]/40 px-5 py-5 sm:px-7">
                        <p className="text-[15px] leading-relaxed text-[#202431]">{faq.answer}</p>
                        <div className="mt-4">
                          <Link
                            to={faq.relatedPath}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
                          >
                            <span>{faq.relatedLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Direct Support Strip */}
          <div className="mt-12 rounded-3xl bg-[#202431] p-7 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                  Still Have a Question?
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Ask our team directly before committing a budget.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl('Hello Supreme Metrix, I have a question from your FAQ page.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A5E65A] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
                >
                  <span>Contact Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
