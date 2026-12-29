export const QUESTION_CATEGORIES = [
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

export type QuestionCategory = (typeof QUESTION_CATEGORIES)[number];

export interface HubQuestion {
  id: string;
  question: string;
  category: Exclude<QuestionCategory, 'All Categories'>;
  directAnswer: string;
  indiaExample: string;
  limitation: string;
  linkLabel: string;
  linkPath: string;
}

export const HUB_QUESTIONS: HubQuestion[] = [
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
