export const GLOSSARY_CATEGORIES = [
  'All Terms',
  'Meta Ads Platform',
  'Lead Generation & Funnels',
  'Tracking & Attribution',
  'Budget & Unit Economics',
  'Creative & Formats',
  'India Market & Compliance',
] as const;

export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

export interface GlossaryTerm {
  id: string;
  term: string;
  category: Exclude<GlossaryCategory, 'All Terms'>;
  definition: string;
  indiaContext: string;
  relatedLabel: string;
  relatedPath: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'ad-auction',
    term: 'Ad Auction (Meta Ads)',
    category: 'Meta Ads Platform',
    definition:
      'The real-time bidding mechanism Meta runs every time an impression slot opens on Facebook, Instagram, Messenger, or Audience Network. The winning ad balances bid value, estimated action rate, and ad quality—not just the highest rupee spend.',
    indiaContext:
      'Competitive metro auctions such as Mumbai real estate or Diwali D2C sales raise auction CPMs even when your targeting stays unchanged.',
    relatedLabel: 'How Meta Ads Work',
    relatedPath: '/how-meta-ads-work',
  },
  {
    id: 'ad-fatigue',
    term: 'Ad Fatigue',
    category: 'Creative & Formats',
    definition:
      'The drop in click-through rate and rise in cost per lead that occurs when the same target audience sees identical ad creatives repeatedly. Rotating genuinely new hooks and visual angles delays fatigue.',
    indiaContext:
      'Tight city-radius campaigns for birthday venues, clinics, or local real estate projects fatigue much faster than pan-India D2C campaigns.',
    relatedLabel: 'Recognizing & Fixing Ad Fatigue',
    relatedPath: '/insights/ad-creative/recognizing-and-fixing-ad-fatigue',
  },
  {
    id: 'advantage-plus-audience',
    term: 'Advantage+ Audience',
    category: 'Meta Ads Platform',
    definition:
      'Meta’s automated audience layer where Locations, Minimum Age, Languages, and Custom Audience Exclusions act as hard Controls, while interests, behaviors, and lookalikes act as flexible Suggestions that AI can expand beyond.',
    indiaContext:
      'Indian service businesses should always keep serviceable cities and existing-buyer exclusions locked inside hard Controls so budget stays local.',
    relatedLabel: 'Advantage+ vs Manual Targeting',
    relatedPath: '/insights/meta-ads/advantage-plus-vs-manual-targeting',
  },
  {
    id: 'advantage-plus-shopping',
    term: 'Advantage+ Shopping Campaign (ASC)',
    category: 'Meta Ads Platform',
    definition:
      'A streamlined Meta Sales campaign setup built for e-commerce brands to combine prospecting and retargeting inside fewer ad sets using automated placements and creative testing.',
    indiaContext:
      'Works best for Indian D2C brands with clean Pixel/CAPI purchase tracking and steady product margins after factoring COD RTO.',
    relatedLabel: 'E-commerce & D2C Marketing',
    relatedPath: '/services/d2c-ecommerce',
  },
  {
    id: 'asci-guidelines',
    term: 'ASCI Influencer Disclosure Guidelines',
    category: 'India Market & Compliance',
    definition:
      'Advertising Standards Council of India rules requiring clear, prominent disclosure (such as Paid Partnership, Ad, or Sponsored) whenever creators promote a product or service in exchange for money, gifts, or commissions.',
    indiaContext:
      'Applies across Indian Instagram Reels, Stories, YouTube Shorts, and creator whitelisting/Partnership Ads.',
    relatedLabel: 'ASCI Disclosure Checklist India',
    relatedPath: '/insights/business-growth/asci-influencer-disclosure-guidelines-india',
  },
  {
    id: 'attribution-window',
    term: 'Attribution Window',
    category: 'Tracking & Attribution',
    definition:
      'The lookback timeframe Meta uses to credit a conversion to an ad click or view—commonly 7-day click and 1-day view. Following API deprecations, 7-day view and 28-day view windows are no longer returned in Meta Ads Insights API.',
    indiaContext:
      'High-ticket sales cycles like Indian weddings and residential property often close weeks after the click, requiring CRM attribution alongside Ads Manager.',
    relatedLabel: 'Meta Ads Rules & Changes (Dec 2026)',
    relatedPath: '/insights/meta-ads/meta-ads-rules-and-platform-changes-2026',
  },
  {
    id: 'b2b-lead-generation',
    term: 'B2B Lead Generation',
    category: 'Lead Generation & Funnels',
    definition:
      'Generating qualified enquiry pipelines from business decision-makers, procurement teams, dealers, or distributors rather than individual consumers, typically judged by RFQ quality and sales-qualified opportunities.',
    indiaContext:
      'Industrial hubs like Pune, Chennai, Ludhiana, and Ahmedabad rely on structured RFQ forms and multi-week CRM follow-up stages.',
    relatedLabel: 'B2B Marketing Services',
    relatedPath: '/services/b2b-marketing',
  },
  {
    id: 'bofu',
    term: 'BOFU (Bottom of Funnel)',
    category: 'Lead Generation & Funnels',
    definition:
      'The decision stage of a paid social funnel aimed at warm prospects who already watched videos, visited a landing page, or started a chat—focused on proof, pricing clarity, FAQs, and direct booking or purchase calls to action.',
    indiaContext:
      'Retargeting warm Instagram engagers with real site-walkthrough proof or client testimonials helps convert hesitant Indian buyers.',
    relatedLabel: 'Full-Funnel TOFU/MOFU/BOFU Guide',
    relatedPath: '/insights/meta-ads/full-funnel-meta-ads-tofu-mofu-bofu-india',
  },
  {
    id: 'boosting-post',
    term: 'Boosting a Post',
    category: 'Meta Ads Platform',
    definition:
      'Using the quick Boost button directly on an Instagram or Facebook post to buy visibility and engagement. Unlike Meta Ads Manager, boosting offers limited objective control, weak lead screening, and minimal attribution tracking.',
    indiaContext:
      'Many Indian local businesses waste budgets collecting cheap likes outside their neighbourhood before switching to Ads Manager lead campaigns.',
    relatedLabel: 'Boosting Posts vs Ads Manager',
    relatedPath: '/insights/meta-ads/boosting-posts-vs-ads-manager',
  },
  {
    id: 'cac',
    term: 'CAC (Customer Acquisition Cost)',
    category: 'Budget & Unit Economics',
    definition:
      'Total sales and marketing cost (ad spend, agency fee, creative cost, and relevant closing spend) divided by the number of actual paying customers acquired in the same period.',
    indiaContext:
      'Judging campaigns by CAC rather than raw CPL prevents Indian founders from scaling cheap junk enquiries that never close.',
    relatedLabel: 'CPL vs CPQL vs CAC Explained',
    relatedPath: '/insights/lead-generation/cpl-vs-cpql-vs-cac',
  },
  {
    id: 'cac-payback-period',
    term: 'CAC Payback Period',
    category: 'Budget & Unit Economics',
    definition:
      'The number of days or months it takes for a newly acquired customer’s gross profit contribution to fully recover the cost spent acquiring that customer.',
    indiaContext:
      'Repeat-purchase Indian D2C brands and subscription gyms can tolerate slightly longer payback than one-time event bookings.',
    relatedLabel: 'CAC Payback Period Explained',
    relatedPath: '/insights/business-growth/cac-payback-period-explained-for-founders',
  },
  {
    id: 'capi',
    term: 'Conversions API (CAPI)',
    category: 'Tracking & Attribution',
    definition:
      'Meta’s server-side tracking connection that sends verified conversion events (Lead, QualifiedLead, Purchase) directly from your server or CRM to Meta, reducing signal loss caused by ad blockers, cookie limits, or mobile browser dropouts.',
    indiaContext:
      'Pairing CAPI with browser Pixel using matching event_id deduplication improves optimization accuracy on both D2C checkouts and lead funnels.',
    relatedLabel: 'Meta Pixel & CAPI Basics',
    relatedPath: '/insights/meta-ads/meta-pixel-and-conversion-api-basics',
  },
  {
    id: 'click-to-whatsapp',
    term: 'Click-to-WhatsApp Ads (CTWA)',
    category: 'Lead Generation & Funnels',
    definition:
      'Meta ad units on Facebook and Instagram that open a direct WhatsApp conversation with a pre-filled greeting message instead of sending users to a website form.',
    indiaContext:
      'Because Indian buyers heavily prefer conversational WhatsApp chats, CTWA works well for venues, clinics, weddings, and property enquiries when paired with fast replies.',
    relatedLabel: 'Click-to-WhatsApp Lead Quality Guide',
    relatedPath: '/insights/lead-generation/click-to-whatsapp-lead-quality-guide',
  },
  {
    id: 'cod-rto',
    term: 'COD & RTO (Return to Origin)',
    category: 'India Market & Compliance',
    definition:
      'Cash on Delivery (COD) orders allow buyers to pay upon parcel arrival; Return to Origin (RTO) tracks shipments refused or undelivered that bounce back to the seller—creating double shipping cost and eroded margins.',
    indiaContext:
      'Indian D2C stores must subtract RTO rates and two-way logistics from platform-reported ROAS before scaling ad spend.',
    relatedLabel: 'Why 3x ROAS Isn’t Always Profitable',
    relatedPath: '/insights/business-growth/3x-roas-not-profitable',
  },
  {
    id: 'contribution-margin',
    term: 'Contribution Margin',
    category: 'Budget & Unit Economics',
    definition:
      'Revenue left over from each sale after subtracting all variable costs—COGS, shipping, packaging, payment gateway fees, returns/RTO, discounts, and variable ad spend—before fixed overheads.',
    indiaContext:
      'Contribution margin is the true financial yardstick for scaling Indian e-commerce or multi-city service campaigns profitably.',
    relatedLabel: 'Customer Economics Calculator',
    relatedPath: '/insights/tools',
  },
  {
    id: 'conversion-location',
    term: 'Conversion Location',
    category: 'Meta Ads Platform',
    definition:
      'The exact destination inside an ad set where a prospect completes your desired action—such as Website, Instant Forms, Messaging Apps (WhatsApp/IG DM), App, or Calls.',
    indiaContext:
      'Choosing Instant Forms vs a dedicated landing page changes both lead volume and lead intent across Indian Tier-1 and Tier-2 audiences.',
    relatedLabel: 'Instant Forms vs Landing Pages India',
    relatedPath: '/insights/lead-generation/instant-forms-vs-landing-pages-india',
  },
  {
    id: 'cpc',
    term: 'CPC (Cost Per Click)',
    category: 'Budget & Unit Economics',
    definition:
      'Total ad spend divided by clicks generated. Low CPC only signals curiosity or tap volume; it does not prove that visitors qualify or intend to buy.',
    indiaContext:
      'Never judge a Meta lead campaign strictly on cheap ₹2–₹5 link clicks if landing page conversion or sales call quality is poor.',
    relatedLabel: 'CPM, CTR, CPC, CPL & CAC Explained',
    relatedPath: '/insights/meta-ads/understanding-cpm-ctr-cpc-cpl-cac',
  },
  {
    id: 'cpl',
    term: 'CPL (Cost Per Lead)',
    category: 'Budget & Unit Economics',
    definition:
      'Total direct ad spend divided by the total number of raw enquiries, form submissions, or lead chats generated during a given timeframe.',
    indiaContext:
      'A ₹600 real estate lead that closes into a site visit can be far healthier than a ₹50 unfiltered form that never answers the phone.',
    relatedLabel: 'How to Calculate CPL',
    relatedPath: '/insights/lead-generation/what-is-cpl-and-how-to-calculate-it',
  },
  {
    id: 'cpm',
    term: 'CPM (Cost Per 1,000 Impressions)',
    category: 'Budget & Unit Economics',
    definition:
      'The amount paid to show an ad 1,000 times inside the Meta auction. CPM rises with tighter audience pools, peak festive seasons, competitive industries, and lower ad quality scores.',
    indiaContext:
      'CPM spikes noticeably across India during Diwali, wedding peak months, and year-end sale windows.',
    relatedLabel: 'Meta Ads Pricing India',
    relatedPath: '/meta-ads-pricing',
  },
  {
    id: 'cpql',
    term: 'CPQL (Cost Per Qualified Lead)',
    category: 'Budget & Unit Economics',
    definition:
      'Total ad spend divided strictly by leads that meet agreed buyer criteria—such as serviceable city, realistic budget bracket, valid phone number, and genuine buying timeline.',
    indiaContext:
      'CPQL is the core commercial bridge between Supreme Metrix campaign reporting and real sales-team revenue.',
    relatedLabel: 'Why Cheap Leads Are Expensive',
    relatedPath: '/insights/lead-generation/why-cheap-leads-are-expensive',
  },
  {
    id: 'creative-diversification',
    term: 'Creative Diversification',
    category: 'Creative & Formats',
    definition:
      'Producing genuinely distinct ad concepts—different hooks, visual formats, buyer objections, proof styles, and messaging angles—rather than swapping background colors on one banner.',
    indiaContext:
      'Modern Meta retrieval systems match distinct creative concepts to different Indian buyer pockets inside broad audiences.',
    relatedLabel: 'Creative Testing Plan Guide',
    relatedPath: '/insights/ad-creative/how-to-build-a-structured-creative-testing-plan',
  },
  {
    id: 'crm-pipeline',
    term: 'CRM & Sales Pipeline Automation',
    category: 'Lead Generation & Funnels',
    definition:
      'Software and workflow automation that captures incoming ad enquiries immediately, assigns them to the right sales owner, triggers instant WhatsApp confirmations, tracks follow-up stages, and feeds outcome signals back to marketing.',
    indiaContext:
      'Essential for multi-city Indian teams and real estate launches where missing the first 15–20 minute response window kills contact rates.',
    relatedLabel: 'CRM & Sales Automation Services',
    relatedPath: '/services/crm-sales-automation',
  },
  {
    id: 'ctr',
    term: 'CTR (Click-Through Rate)',
    category: 'Creative & Formats',
    definition:
      'The percentage of impressions that result in a click (Link CTR measures clicks leaving Meta to your site or form). Helps diagnose whether your hook and offer capture attention.',
    indiaContext:
      'High CTR paired with poor lead qualification often means the ad copy promises something too broad or omits starting price context.',
    relatedLabel: 'First 3 Seconds Hook Framework',
    relatedPath: '/insights/ad-creative/first-three-seconds-hook-framework',
  },
  {
    id: 'custom-audience-exclusion',
    term: 'Custom Audience Exclusion',
    category: 'Meta Ads Platform',
    definition:
      'Uploading or dynamically tracking lists (existing buyers, active leads, internal staff) inside Audience Controls to stop cold prospecting campaigns from wasting spend on people who already converted.',
    indiaContext:
      'Since Meta removed Detailed Targeting Exclusions, Custom Audience Exclusions are the primary supported way to keep cold budgets clean.',
    relatedLabel: 'Meta Ads Audit Before Scaling',
    relatedPath: '/insights/meta-ads/how-to-audit-meta-ads-account-before-scaling-india',
  },
  {
    id: 'dpdp-hygiene',
    term: 'DPDP Privacy & Consent Hygiene',
    category: 'India Market & Compliance',
    definition:
      'Aligning lead forms, landing pages, cookies, and WhatsApp CRM routing with India’s Digital Personal Data Protection principles—clearly stating why contact details are collected and providing transparent privacy notices.',
    indiaContext:
      'Indian advertisers collecting phone numbers via Meta Instant Forms or web forms should link a live Privacy Policy and restrict unauthorized list sharing.',
    relatedLabel: 'Supreme Metrix Privacy Policy',
    relatedPath: '/privacy-policy',
  },
  {
    id: 'event-deduplication',
    term: 'Event Deduplication (event_id)',
    category: 'Tracking & Attribution',
    definition:
      'Passing an identical unique event_id from both browser Meta Pixel and server-side Conversions API so Meta counts a single real lead or purchase once instead of double counting it.',
    indiaContext:
      'Without deduplication, Ads Manager inflates leads and trains bidding algorithms on distorted cost-per-result math.',
    relatedLabel: 'Meta Pixel & CAPI Basics',
    relatedPath: '/insights/meta-ads/meta-pixel-and-conversion-api-basics',
  },
  {
    id: 'event-match-quality',
    term: 'Event Match Quality (EMQ)',
    category: 'Tracking & Attribution',
    definition:
      'A diagnostic score in Meta Events Manager showing how effectively hashed server-side customer parameters (email, phone, city, fbp/fbc) match submitted events back to real Meta profiles.',
    indiaContext:
      'Hashing normalized Indian phone numbers (+91) and city details on consented enquiries strengthens CAPI matching accuracy.',
    relatedLabel: 'Tracking & CRM Automation',
    relatedPath: '/services/crm-sales-automation',
  },
  {
    id: 'frequency',
    term: 'Frequency',
    category: 'Creative & Formats',
    definition:
      'The average number of times each unique person inside your audience saw your ad during a selected date range (Impressions ÷ Reach).',
    indiaContext:
      'Rising frequency above healthy levels inside a local clinic, school, or showroom radius is an early signal to refresh creatives.',
    relatedLabel: 'Why Results Drop After Scaling',
    relatedPath: '/insights/meta-ads/why-roas-dropped-after-scaling',
  },
  {
    id: 'gst-on-meta-ads',
    term: 'GST on Meta Ads Billing (India)',
    category: 'India Market & Compliance',
    definition:
      'India’s 18% Goods and Services Tax billed on direct Meta ad spend in Indian ad accounts (and applicable GST invoicing on professional agency management fees). Always budget media spend inclusive of GST cash-flow.',
    indiaContext:
      'A ₹50,000/month ad spend budget actually requires ₹59,000 cash flow when billed inside an Indian GST-registered Meta account.',
    relatedLabel: 'Ad Spend vs Agency Fee India',
    relatedPath: '/insights/agency-pricing/ad-spend-vs-agency-fee-india',
  },
  {
    id: 'higher-intent-form',
    term: 'Higher Intent Instant Form',
    category: 'Lead Generation & Funnels',
    definition:
      'A Meta native lead form setting that adds a swipe/review confirmation screen plus optional custom qualifying questions, intentionally adding slight friction to filter accidental taps.',
    indiaContext:
      'Often lifts raw CPL slightly while substantially improving phone-pickup and qualified-enquiry ratios for Indian service businesses.',
    relatedLabel: 'How Qualification Questions Filter Junk',
    relatedPath: '/insights/lead-generation/how-qualification-questions-filter-junk-leads',
  },
  {
    id: 'hook-rate',
    term: 'Hook Rate (3-Second Hold)',
    category: 'Creative & Formats',
    definition:
      'The share of video impressions where viewers watch at least the first three seconds. Diagnoses whether your opening visual, headline caption, or spoken line stops thumb scrolling.',
    indiaContext:
      'In Indian Reels feeds, clear city/outcome callouts in the first 3 seconds (e.g., Gurugram 3BHK families or Delhi NCR wedding dates) filter out irrelevant scrollers fast.',
    relatedLabel: 'First 3 Seconds Hook Framework',
    relatedPath: '/insights/ad-creative/first-three-seconds-hook-framework',
  },
  {
    id: 'instant-forms',
    term: 'Meta Instant Forms (Lead Ads)',
    category: 'Lead Generation & Funnels',
    definition:
      'Mobile-native forms that open directly inside Facebook or Instagram without loading an external browser page—supporting auto-filled contact fields alongside custom multiple-choice qualifying questions.',
    indiaContext:
      'High completion rates on slower mobile networks make Instant Forms popular in Tier-2 cities and rapid local tests.',
    relatedLabel: 'Lead Generation Services',
    relatedPath: '/services/lead-generation',
  },
  {
    id: 'landing-page',
    term: 'Conversion Landing Page',
    category: 'Lead Generation & Funnels',
    definition:
      'A dedicated, mobile-fast web page built specifically to match one ad offer—presenting proof, clear scope/pricing cues, FAQs, trust signals, and a focused enquiry form or WhatsApp CTA without distracting navigation.',
    indiaContext:
      'Outperforms generic homepages for higher-ticket real estate projects, B2B equipment, clinics, and luxury wedding packages.',
    relatedLabel: 'Website & Landing Page Development',
    relatedPath: '/services/website-development',
  },
  {
    id: 'lead-assurance-process',
    term: 'Lead Assurance Process (Supreme Metrix)',
    category: 'Lead Generation & Funnels',
    definition:
      'Supreme Metrix’s documented qualification framework—combining India-only city filtering, custom screening forms, Pixel/CAPI deduplication, CRM routing, and invalid-lead review—explicitly distinct from unrealistic guaranteed-sales promises.',
    indiaContext:
      'Built so Indian founders understand exactly what an agency controls versus pricing, offer fit, and sales follow-up speed.',
    relatedLabel: 'About Supreme Metrix',
    relatedPath: '/about',
  },
  {
    id: 'learning-phase',
    term: 'Learning Phase & Learning Limited',
    category: 'Meta Ads Platform',
    definition:
      'The calibration stage where Meta’s delivery system explores who best converts on your chosen event—generally stabilizing around ~50 optimization events per ad set within 7 days. Fragmented budgets stall in Learning Limited.',
    indiaContext:
      'Avoid pausing, cloning, or making daily major edits on active Indian SME campaigns; batch adjustments cleanly once per week.',
    relatedLabel: 'Meta Learning Phase Explained',
    relatedPath: '/insights/meta-ads/meta-ads-learning-phase-explained',
  },
  {
    id: 'ltv',
    term: 'LTV (Customer Lifetime Value)',
    category: 'Budget & Unit Economics',
    definition:
      'The total gross profit margin a business earns from an average customer across all repeat purchases, renewals, referrals, or upsells over the entire relationship.',
    indiaContext:
      'Measuring LTV helps D2C skincare, gyms, clinics, and multi-event planners invest profitably in initial acquisition.',
    relatedLabel: 'LTV vs One-Time Revenue',
    relatedPath: '/insights/business-growth/customer-lifetime-value-vs-one-time-revenue',
  },
  {
    id: 'mer',
    term: 'MER (Marketing Efficiency Ratio)',
    category: 'Budget & Unit Economics',
    definition:
      'Blended total business revenue divided by total paid advertising spend across all channels. Cuts through platform attribution overlap to show macro growth efficiency.',
    indiaContext:
      'Particularly useful when Indian buyers discover you on Instagram Reels, Google "Supreme Metrix" or your brand name, and close later via WhatsApp or phone.',
    relatedLabel: 'Reading a Marketing Report',
    relatedPath: '/insights/founder-insights/reading-a-marketing-report-like-a-business-owner',
  },
  {
    id: 'meta-business-manager',
    term: 'Meta Business Portfolio / Business Manager',
    category: 'Meta Ads Platform',
    definition:
      'The central ownership hub holding your company’s Facebook Page, Instagram account, ad accounts, Meta Pixel/Datasets, domains, and billing methods. Partner agencies should receive access—never own your core assets.',
    indiaContext:
      'Never run ads inside an agency’s personal ad account where you lose your historical Pixel data and audiences if you part ways.',
    relatedLabel: 'Who Should Own Your Meta Ad Account?',
    relatedPath: '/insights/founder-insights/who-should-own-your-meta-ad-account',
  },
  {
    id: 'meta-pixel',
    term: 'Meta Pixel',
    category: 'Tracking & Attribution',
    definition:
      'A lightweight JavaScript snippet installed on your website that tracks browser events—PageView, ViewContent, Lead, InitiateCheckout, Purchase—to measure campaign performance and build retargeting audiences.',
    indiaContext:
      'Should always be paired with server-side Conversions API (CAPI) and clean UTM tags on Indian websites.',
    relatedLabel: 'Meta Pixel & CAPI Guide',
    relatedPath: '/insights/meta-ads/meta-pixel-and-conversion-api-basics',
  },
  {
    id: 'mofu',
    term: 'MOFU (Middle of Funnel)',
    category: 'Lead Generation & Funnels',
    definition:
      'The evaluation stage connecting cold discovery to final enquiry—educating warm viewers with walkthroughs, FAQs, pricing breakdowns, side-by-side comparisons, and real objection handling.',
    indiaContext:
      'Essential for considered Indian purchases such as residential projects, luxury wedding planners, schools, and B2B retainers.',
    relatedLabel: 'Full-Funnel Meta Ads Strategy',
    relatedPath: '/insights/meta-ads/full-funnel-meta-ads-tofu-mofu-bofu-india',
  },
  {
    id: 'odax',
    term: 'ODAX (Outcome-Driven Ad Experiences)',
    category: 'Meta Ads Platform',
    definition:
      'Meta’s streamlined 6-objective framework inside Ads Manager: Awareness, Traffic, Engagement, Leads, Sales, and App Promotion. Choosing the wrong objective instructs the auction to optimize for the wrong user behavior.',
    indiaContext:
      'Lead generation businesses should almost always test under Leads or Sales (CAPI)—not Traffic or Engagement likes.',
    relatedLabel: 'All 6 Meta ODAX Objectives Guide',
    relatedPath: '/insights/meta-ads/meta-odax-campaign-objectives-guide',
  },
  {
    id: 'partnership-ads',
    term: 'Partnership Ads (Whitelisting)',
    category: 'Creative & Formats',
    definition:
      'Running paid Meta ads simultaneously under both your brand handle and an approved creator or influencer handle, combining creator trust with full Ads Manager targeting and conversion tracking.',
    indiaContext:
      'Requires explicit creator permission and clear ASCI disclosure compliance in India.',
    relatedLabel: 'Influencer Marketing Guide India',
    relatedPath: '/insights/business-growth/influencer-marketing-guide-india',
  },
  {
    id: 'performance-marketing',
    term: 'Performance Marketing',
    category: 'Meta Ads Platform',
    definition:
      'Paid digital advertising managed around measurable commercial outcomes—qualified leads, booked site visits, calls, or profitable net sales—rather than unmeasured brand impressions or follower counts.',
    indiaContext:
      'Supreme Metrix combines Meta Ads execution with landing pages, tracking, and CRM feedback loops for measurable Indian growth.',
    relatedLabel: 'Performance Marketing Services',
    relatedPath: '/performance-marketing',
  },
  {
    id: 'rera-compliance',
    term: 'RERA Advertising Compliance (India)',
    category: 'India Market & Compliance',
    definition:
      'State Real Estate Regulatory Authority mandates across India (such as MahaRERA, HRERA, UP-RERA, K-RERA, RERA Delhi, TGRERA) requiring verified project registration numbers and honest factual disclosures on real estate ads and landing pages.',
    indiaContext:
      'Including clear RERA registration details on landing pages protects developers and boosts buyer trust immediately.',
    relatedLabel: 'Real Estate Lead Generation India',
    relatedPath: '/real-estate-leads',
  },
  {
    id: 'retargeting',
    term: 'Retargeting (Remarketing)',
    category: 'Lead Generation & Funnels',
    definition:
      'Showing tailored follow-up ads to people who already interacted with your Instagram profile, watched part of a Reel, opened a Lead Form without submitting, or visited your website or checkout.',
    indiaContext:
      'High-consideration Indian buyers frequently interact multiple times before enquiring or placing a prepaid order.',
    relatedLabel: 'Meta Ads Management Services',
    relatedPath: '/services/meta-ads',
  },
  {
    id: 'roas',
    term: 'ROAS (Return on Ad Spend)',
    category: 'Budget & Unit Economics',
    definition:
      'Attributed gross sales revenue divided by direct ad spend (for example, ₹3,00,000 sales ÷ ₹1,00,000 ad spend = 3x ROAS). Does NOT subtract COGS, GST, shipping, returns/RTO, or agency fees.',
    indiaContext:
      'Always calculate break-even ROAS using contribution margin before treating a 3x dashboard metric as profitable.',
    relatedLabel: 'Why 3x ROAS May Lose Money',
    relatedPath: '/insights/business-growth/3x-roas-not-profitable',
  },
  {
    id: 'special-ad-categories',
    term: 'Special Ad Categories (SAC)',
    category: 'India Market & Compliance',
    definition:
      'Mandatory Meta ad declarations for Housing, Employment, Financial Products & Services, and Social Issues/Elections/Politics—enforcing regional targeting safeguards and policy review checks.',
    indiaContext:
      'Indian real estate, recruitment, loan/fintech, and education advertisers must check SAC applicability before launching cross-border or sensitive campaigns.',
    relatedLabel: 'Special Ad Categories India Guide',
    relatedPath: '/insights/meta-ads/meta-special-ad-categories-india-guide',
  },
  {
    id: 'speed-to-lead',
    term: 'Speed-to-Lead',
    category: 'Lead Generation & Funnels',
    definition:
      'The elapsed time between a prospect submitting an enquiry form or starting a WhatsApp chat and your sales team making its first meaningful human or automated response.',
    indiaContext:
      'Reaching Indian property, clinic, school, and wedding enquiries inside 5–20 minutes noticeably improves phone pickup and booking rates.',
    relatedLabel: 'Speed-to-Lead Reality Guide',
    relatedPath: '/insights/lead-generation/speed-to-lead-sales-follow-up-reality',
  },
  {
    id: 'tier-2-cities-strategy',
    term: 'Tier-2 City Meta Ads Strategy',
    category: 'India Market & Compliance',
    definition:
      'Separating regional Indian growth markets (such as Jaipur, Lucknow, Indore, Surat, Kochi, Coimbatore, Ludhiana, Chandigarh) from metro auctions, pairing lower CPM opportunities with Hinglish/regional creatives and local trust cues.',
    indiaContext:
      'Prevents cheaper Tier-2 raw leads from starving high-ticket Delhi NCR, Mumbai, or Bengaluru budgets inside shared campaigns.',
    relatedLabel: 'Multi-City Meta Ads Strategy',
    relatedPath: '/insights/lead-generation/meta-ads-for-multi-city-business-india-strategy',
  },
  {
    id: 'tofu',
    term: 'TOFU (Top of Funnel)',
    category: 'Lead Generation & Funnels',
    definition:
      'Cold prospecting campaigns introducing your brand, problem, or offer to people who have never heard of you—using scroll-stopping Reels, founder explainers, or clear visual proof.',
    indiaContext:
      'Strong TOFU creative pre-qualifies your buyer before they click, lowering downstream junk enquiries.',
    relatedLabel: 'Full-Funnel Strategy India',
    relatedPath: '/insights/meta-ads/full-funnel-meta-ads-tofu-mofu-bofu-india',
  },
  {
    id: 'utm-parameters',
    term: 'UTM Parameters',
    category: 'Tracking & Attribution',
    definition:
      'Standardized URL tracking tags (utm_source, utm_medium, utm_campaign, utm_content) appended to ad links so GA4 and your CRM pinpoint exactly which campaign and creative drove every real enquiry or sale.',
    indiaContext:
      'Allows founders to audit Meta Ads side-by-side against Google Search, Instagram organic links, and property portals inside one CRM.',
    relatedLabel: 'Contact Supreme Metrix for Audit',
    relatedPath: '/contact',
  },
  {
    id: 'whatsapp-crm-handoff',
    term: 'WhatsApp Business API & CRM Handoff',
    category: 'Lead Generation & Funnels',
    definition:
      'Connecting Meta Instant Forms, landing pages, or Click-to-WhatsApp ads directly to automated WhatsApp Business templates and CRM stages so every lead receives an instant brochure, slot link, or qualification prompt.',
    indiaContext:
      'Eliminates manual Excel downloads and keeps multi-member Indian sales desks accountable for follow-ups.',
    relatedLabel: 'CRM & Sales Automation',
    relatedPath: '/services/crm-sales-automation',
  },
];
