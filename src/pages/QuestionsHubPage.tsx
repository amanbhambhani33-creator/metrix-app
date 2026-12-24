import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

const QUESTION_CATEGORIES = [
  'All Categories',
  'Meta Ads Questions',
  'Facebook Advertising Questions',
  'Instagram Advertising Questions',
  'Lead Generation Questions',
  'Advertising Budget Questions',
  'Cost Per Lead Questions',
  'Real Estate Marketing Questions',
  'D2C Marketing Questions',
  'Performance Marketing Questions',
  'CRM and Lead Management Questions',
] as const;

type QuestionCategory = (typeof QUESTION_CATEGORIES)[number];

interface HubQuestion {
  id: string;
  question: string;
  category: Exclude<QuestionCategory, 'All Categories'>;
  directAnswer: string;
  indiaExample: string;
  limitation: string;
  linkLabel: string;
  linkPath: string;
}

const HUB_QUESTIONS: HubQuestion[] = [
  {
    id: 'what-are-meta-ads',
    category: 'Meta Ads Questions',
    question: 'What are Meta Ads and how do they work in India?',
    directAnswer:
      'Meta Ads are paid placements across Facebook, Instagram, Messenger, and WhatsApp managed through Meta Ads Manager. Every time someone scrolls, Meta runs an instant auction balancing your bid, predicted action rate, and ad quality to decide which business shows up.',
    indiaExample:
      'A residential developer in Noida or a Sufi band in Delhi can show a 20-second Reel only to high-intent buyers in chosen cities and route taps directly into an Instant Form or WhatsApp chat.',
    limitation:
      'Ad delivery works best when Meta receives real conversion signals via Pixel and Conversion API—not just vanity link clicks or likes.',
    linkLabel: 'How Meta Ads Work',
    linkPath: '/how-meta-ads-work',
  },
  {
    id: 'boost-vs-ads-manager',
    category: 'Meta Ads Questions',
    question: 'Is boosting a post better than running an Ads Manager campaign?',
    directAnswer:
      'No—boosting a post is designed for quick profile visibility and engagement, not qualified enquiries or measurable sales. Ads Manager gives full control over campaign objectives, custom audiences, placement splits, Conversion API tracking, and A/B creative testing.',
    indiaExample:
      'If a birthday venue in Bengaluru boosts a Reel, it may collect cheap likes from teenagers outside its radius. Inside Ads Manager, the same budget optimizes strictly for parent enquiries within driving distance.',
    limitation:
      'Boosting can occasionally warm up an organic post for brand awareness, but it should not replace structured lead or sales campaigns.',
    linkLabel: 'Boosting Posts vs Ads Manager',
    linkPath: '/insights/meta-ads/boosting-posts-vs-ads-manager',
  },
  {
    id: 'fb-vs-ig-ads',
    category: 'Facebook Advertising Questions',
    question: 'Should I run Facebook Ads or Instagram Ads for my Indian business?',
    directAnswer:
      'Most Indian businesses benefit from running Advantage+ or carefully separated tests across both inside the same Meta ecosystem, because buyers move between Reels, Stories, and Facebook Feeds every day. Let real cost-per-qualified-lead data decide which placement converts better.',
    indiaExample:
      'Visual discovery verticals like bridal fashion, wedding singers, and private theatres often convert strongly on Instagram Reels, while homeowners, B2B buyers, and older family decision-makers frequently convert well on Facebook Feeds.',
    limitation:
      'Avoid shutting off one placement purely on gut feel before measuring qualified enquiry rates across both.',
    linkLabel: 'Facebook vs Instagram Placements',
    linkPath: '/insights/meta-ads/facebook-vs-instagram-placements-india',
  },
  {
    id: 'campaign-not-delivering',
    category: 'Facebook Advertising Questions',
    question: 'Why is my Meta Ads campaign not delivering or stuck in learning?',
    directAnswer:
      'Delivery stalls usually come from over-narrow targeting, tiny daily budgets spread across too many ad sets, rejected ads, payment holds, or frequent edits that reset Meta’s learning phase. Consolidating ad sets helps the algorithm reach steady signal volume faster.',
    indiaExample:
      'Splitting ₹1,000/day across five city ad sets starves every ad set of data. Running one consolidated campaign with strong creative hooks lets the auction exit learning cleanly.',
    limitation:
      'Reaching ~50 optimization events per week per ad set is a platform stabilization guideline, not a guarantee of lower cost.',
    linkLabel: 'Meta Learning Phase Guide',
    linkPath: '/insights/meta-ads/meta-ads-learning-phase-explained',
  },
  {
    id: 'ig-enquiries-to-customers',
    category: 'Instagram Advertising Questions',
    question: 'How do I convert Instagram enquiries and DMs into paying customers?',
    directAnswer:
      'Speed, clarity, and structured follow-up turn Instagram enquiries into real revenue. Reply within 5 minutes with a concise summary, starting price cue or package range, proof video/brochure, and one clear next step (call slot, site visit, or date hold).',
    indiaExample:
      'Wedding planners and birthday venues that reply immediately on WhatsApp with a 2-option package card routinely book more calls than teams answering 18 hours later with "please share your number."',
    limitation:
      'Even great ads cannot rescue slow replies, unclear pricing, or a weak offer on WhatsApp or phone.',
    linkLabel: 'Click-to-WhatsApp Lead Guide',
    linkPath: '/insights/lead-generation/click-to-whatsapp-lead-quality-guide',
  },
  {
    id: 'irrelevant-leads-fix',
    category: 'Lead Generation Questions',
    question: 'Why do Meta Ads generate irrelevant or low-intent leads?',
    directAnswer:
      'Low-intent leads happen when Instant Forms use frictionless auto-fill without screening questions, ads promise vague freebies, or Meta optimizes purely for the cheapest form submit rather than qualified prospects. Adding clear price/location cues and 2–3 qualifying questions filters out casual taps.',
    indiaExample:
      'Instead of asking only Name and Phone, a Jaipur wedding decorator or Gurugram builder should ask event/possession timeline, city, and realistic budget bracket.',
    limitation:
      'Tighter filtering slightly reduces raw lead volume and often raises raw CPL—which is healthy when cost per qualified lead (CPQL) drops.',
    linkLabel: 'How Qualification Questions Filter Junk',
    linkPath: '/insights/lead-generation/how-qualification-questions-filter-junk-leads',
  },
  {
    id: 'leads-vs-conversions',
    category: 'Lead Generation Questions',
    question: 'What is the difference between leads and conversions?',
    directAnswer:
      'A lead is someone who submits contact details or starts a chat showing interest; a conversion is the completed business outcome—such as a booked site visit, paid deposit, confirmed wedding date, or completed online order. High lead volume does not automatically mean high revenue.',
    indiaExample:
      '100 enquiry forms at ₹80 each mean little if only 2 pick up the phone. 25 qualified enquiries at ₹240 each that produce 6 real sales calls are far more valuable.',
    limitation:
      'Track both raw CPL and downstream CPQL/CAC inside a simple CRM or lead sheet so decisions stay rooted in sales truth.',
    linkLabel: 'CPL vs CPQL vs CAC Explained',
    linkPath: '/insights/lead-generation/cpl-vs-cpql-vs-cac',
  },
  {
    id: 'meta-ads-budget-india',
    category: 'Advertising Budget Questions',
    question: 'How much should a business spend on Meta Ads in India?',
    directAnswer:
      'Meta Ads run on a live auction with no fixed rate card—typical Indian SMBs start testing around ₹500 to ₹1,500 per day (₹15,000–₹45,000/month), plus 18% GST on Indian ad account billing. Higher-ticket real estate, pan-India D2C, or multi-city launches require proportionally higher headroom.',
    indiaExample:
      'A local birthday party venue targeting one neighbourhood can validate creative demand on a starter radius budget, while a luxury MMR residential tower competes in a much higher CPM auction.',
    limitation:
      'Direct ad spend paid to Meta should always be separated transparently from any agency management fee.',
    linkLabel: 'Meta Ads Pricing & Budget Guide',
    linkPath: '/meta-ads-pricing',
  },
  {
    id: 'thousand-rupee-daily-budget',
    category: 'Advertising Budget Questions',
    question: 'How many leads should I expect from a ₹1,000 daily budget?',
    directAnswer:
      'No honest agency can quote an exact fixed lead count for ₹1,000/day before testing your market. Using broad directional Indian ranges as context only, local services may see far lower CPL than real estate or B2B—meaning the same ₹1,000/day produces very different volumes across industries.',
    indiaExample:
      'At ₹100–₹200 illustrative CPL, a local service sees roughly 5–10 raw enquiries/day; at ₹500–₹1,200 illustrative CPL, a competitive metro real estate campaign may see 1–2 enquiries/day before qualification.',
    limitation:
      'Published benchmarks vary sharply with seasonality (like Diwali), creative quality, city tier, and form friction—treat them as planning ranges, never guarantees.',
    linkLabel: 'Use Lead Budget Planner Tool',
    linkPath: '/insights/tools',
  },
  {
    id: 'good-cost-per-lead',
    category: 'Cost Per Lead Questions',
    question: 'What is a good cost per lead (CPL) in India?',
    directAnswer:
      'A "good" CPL is any cost that leaves healthy profit after your lead-to-customer conversion rate, product margin, and sales costs. A ₹600 real estate lead that closes a high-value unit can be dramatically more profitable than a ₹40 low-intent click that never buys.',
    indiaExample:
      'Local salons and kids’ venues need lower CPLs to stay profitable on smaller ticket sizes, whereas wedding planners, builders, and B2B manufacturers can comfortably afford higher CPLs for verified high-budget enquiries.',
    limitation:
      'Always judge CPL alongside booking rate and final revenue—not in isolation against another industry’s screenshot.',
    linkLabel: 'How to Calculate CPL',
    linkPath: '/insights/lead-generation/what-is-cpl-and-how-to-calculate-it',
  },
  {
    id: 'real-estate-portal-vs-meta',
    category: 'Real Estate Marketing Questions',
    question: 'Should Indian builders rely on property portals or Meta Ads?',
    directAnswer:
      'Property portals capture active searchers immediately but often share the same lead across multiple brokers. Meta Ads build an exclusive, first-party buyer pipeline inside your own ad account—letting you screen budget, corridor, and possession timeline before your sales team calls.',
    indiaExample:
      'Many developers in Delhi NCR, Mumbai, Bengaluru, and Hyderabad pair portal visibility with exclusive Meta Ads corridor campaigns routed straight to CRM for weekend site visits.',
    limitation:
      'Meta Ads require fresh site walkthrough Reels, RERA-clear messaging, and disciplined site-visit follow-ups to outperform shared portals.',
    linkLabel: 'Portals vs Meta Ads Comparison',
    linkPath: '/insights/property-portals-vs-facebook-instagram-ads',
  },
  {
    id: 'd2c-roas-profitability',
    category: 'D2C Marketing Questions',
    question: 'Why can a 3x ROAS on Meta Ads still lose money for Indian D2C brands?',
    directAnswer:
      'ROAS measures top-line revenue against ad spend—not profit. After accounting for COGS, payment gateway fees, shipping, packaging, returns/RTO on COD orders, GST, and discounts, a 3x dashboard ROAS can break even or lose money on low-margin SKUs.',
    indiaExample:
      'If a ₹1,200 apparel order carries high COD return-to-origin (RTO) rates and shipping costs, contribution margin shrinks fast even when Meta Ads Manager looks green.',
    limitation:
      'Scale budgets using real contribution margin, net delivered orders, and repeat-purchase LTV rather than platform-reported ROAS alone.',
    linkLabel: 'Why 3x ROAS Isn’t Always Profitable',
    linkPath: '/insights/business-growth/3x-roas-not-profitable',
  },
  {
    id: 'agency-guarantee-sales',
    category: 'Performance Marketing Questions',
    question: 'Can a marketing agency guarantee leads, CPL, or sales?',
    directAnswer:
      'No—and any agency promising guaranteed sales, exact CPLs, or overnight growth before reviewing your market, offer, and sales desk is making guesses. What a responsible agency can assure is disciplined process: clean tracking, audience research, creative testing, screening forms, and transparent reporting.',
    indiaExample:
      'Two businesses running identical Meta Ads can see wildly different sales outcomes depending on product pricing, reviews, delivery promise, and how fast their team answers calls.',
    limitation:
      'Treat Supreme Metrix’s lead assurance strictly as a process commitment—screening, tracking, and optimization inside your own ad account—not a fixed sales guarantee.',
    linkLabel: 'Agency vs Client Responsibilities',
    linkPath: '/insights/founder-insights/agency-client-responsibility-matrix-and-operating-framework',
  },
  {
    id: 'how-long-meta-results',
    category: 'Performance Marketing Questions',
    question: 'How long does it take for Meta Ads to stabilize and show clear results?',
    directAnswer:
      'Initial enquiries and traffic typically begin within the first few days of launch, while reliable creative winners and stable lead quality usually take 14 to 30 days of testing. Higher-ticket decisions like luxury weddings, commercial real estate, or B2B retainers close over longer sales cycles.',
    indiaExample:
      'Week 1 gathers initial hook and form-friction signals, Weeks 2–3 refine weak ads and screening questions, and Week 4 clarifies which angles merit scaling.',
    limitation:
      'Pause judgment on day two—short-term noise often misleads founders into killing promising campaigns prematurely.',
    linkLabel: 'First 30 Days With an Agency',
    linkPath: '/insights/first-30-days-with-an-agency',
  },
  {
    id: 'meta-pixel-how-it-works',
    category: 'CRM and Lead Management Questions',
    question: 'How do Meta Pixel and Conversions API track website visitors and enquiries?',
    directAnswer:
      'Meta Pixel tracks actions in the user’s browser (like page views, button clicks, and form submits), while Conversions API (CAPI) sends verified server-side events directly to Meta. Running both with deduplication prevents data loss from ad blockers or iOS privacy restrictions.',
    indiaExample:
      'Sending verified "Qualified Lead" or "Site Visit Booked" events back from your CRM trains Meta to find more buyers like your best enquiries—not accidental form fillers.',
    limitation:
      'Broken or duplicate event tracking misleads bidding algorithms and inflates reported conversions inside Ads Manager.',
    linkLabel: 'Pixel & Conversions API Basics',
    linkPath: '/insights/meta-ads/meta-pixel-and-conversion-api-basics',
  },
  {
    id: 'what-to-check-before-hiring',
    category: 'CRM and Lead Management Questions',
    question: 'What should I check before hiring a Meta Ads agency in India?',
    directAnswer:
      'Verify five essentials: (1) you keep 100% ownership of your Meta Business Manager and ad account; (2) direct Meta spend is billed separately from management fees; (3) Pixel/CAPI deduplication is included; (4) you speak directly with the strategist running campaigns; and (5) reporting separates raw leads from qualified sales feedback.',
    indiaExample:
      'Never let an agency run ads from their personal account where you lose your pixel data, creative history, and customer audiences if you ever part ways.',
    limitation:
      'A low monthly retainer often costs far more in wasted ad spend if tracking, testing, and qualification discipline are missing.',
    linkLabel: 'Take the Agency Selection Test',
    linkPath: '/insights/agency-selection-test',
  },
];

export default function QuestionsHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory>('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(HUB_QUESTIONS[0].id);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HUB_QUESTIONS.filter((item) => {
      const catMatch =
        selectedCategory === 'All Categories' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.directAnswer.toLowerCase().includes(q) ||
        item.indiaExample.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/questions#webpage`,
        name: 'Marketing Questions Answered | Supreme Metrix',
        description:
          'Plain-English answers to real Google searches by Indian businesses about Meta Ads, budgets, GST, CPL, lead quality, real estate, D2C, and CRM tracking.',
        url: `${SITE_URL}/questions`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Marketing Questions', item: `${SITE_URL}/questions` },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Marketing Questions Answered | Supreme Metrix"
        description="Direct answers to common Indian business questions on Meta Ads, Facebook & Instagram ads, daily budgets, GST, CPL, lead quality, real estate, D2C & CRM."
        path="/questions"
        schema={pageSchema}
      />

      <section className="bg-white pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579]"
          >
            <Link to="/" className="hover:text-[#1838E8]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1838E8]">Marketing Questions</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              Search Questions Hub · 10 Core Topics
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="MARKETING QUESTIONS"
                speedMs={22}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">ANSWERED.</span>
            </h1>
            <p className="type-body mt-4 max-w-2xl text-[#596579]">
              Straightforward, research-backed answers to the exact questions Indian founders ask
              about Meta Ads budgets, cost per lead, fake enquiries, placements, real estate, D2C
              margins, and CRM follow-ups. No jargon, no unrealistic guarantees.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#596579]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search budget, CPL, WhatsApp, D2C, real estate..."
                aria-label="Search marketing questions"
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-[#F5F8FC] pl-11 pr-10 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:border-[#1838E8] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#596579] hover:bg-[#E5EAF2] hover:text-[#101D35]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                to="/faqs"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Agency &amp; Onboarding FAQs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/meta-ads-updates"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Meta Ads Updates</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter questions by topic"
            className="mt-6 flex flex-wrap gap-2"
          >
            {QUESTION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'border-[#1838E8] bg-[#1838E8] text-white'
                    : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                }`}
              >
                {cat.replace(' Questions', '')}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-6 lg:px-8">
          <p className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#596579]">
            Showing {filteredQuestions.length} answer{filteredQuestions.length === 1 ? '' : 's'}
          </p>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#101D35]">
                No matching questions found.
              </p>
              <p className="mt-2 text-sm text-[#596579]">
                Try clearing your search term or selecting another topic category.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <article
                    key={item.id}
                    id={item.id}
                    className="overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white transition-colors hover:border-[#C7D6FF]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                          {item.category}
                        </p>
                        <h2 className="mt-1.5 font-heading text-lg font-extrabold leading-snug text-[#202431] sm:text-xl">
                          {item.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#596579] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1838E8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E5EAF2] px-6 pb-6 pt-5 text-[15px] leading-relaxed text-[#202431]">
                        <p className="font-medium text-[#101D35]">{item.directAnswer}</p>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="rounded-xl bg-[#F5F8FC] p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                              Indian Business Example
                            </p>
                            <p className="mt-1.5 text-sm text-[#596579]">{item.indiaExample}</p>
                          </div>
                          <div className="rounded-xl bg-[#FFF7F5] p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                              Important Limitation
                            </p>
                            <p className="mt-1.5 text-sm text-[#596579]">{item.limitation}</p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                          <Link
                            to={item.linkPath}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1838E8] hover:underline"
                          >
                            <span>Read deeper: {item.linkLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <Link
                            to="/contact"
                            className="text-xs font-semibold text-[#596579] hover:text-[#101D35] hover:underline"
                          >
                            Discuss your account &rarr;
                          </Link>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-12 rounded-3xl bg-[#101D35] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h2 className="font-heading text-2xl font-extrabold text-white">
                  Still have a question about your ad account or leads?
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  Share your industry, target city, and current funnel—we respond directly with
                  honest, practical feedback.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl('Hi Supreme Metrix, I have a question about Meta Ads for my business.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3 text-sm font-bold text-[#101D35] hover:bg-[#95d64a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>Book a Call</span>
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
