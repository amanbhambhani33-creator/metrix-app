export interface PlaybookTopic {
  title: string;
  body: string[];
  actionTip: string;
}

export interface IndustryPlaybook {
  slug: string;
  name: string;
  shortName: string;
  accent: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  summary: string;
  servicePath: string;
  serviceLabel: string;
  secondaryServicePath?: string;
  secondaryServiceLabel?: string;
  challenges: string[];
  customerBehaviour: string;
  buyingJourney: { stage: string; detail: string }[];
  audienceStrategy: string[];
  creativeStrategy: string[];
  conversionProcess: string[];
  metrics: { name: string; why: string }[];
  commonMistakes: string[];
  topics: PlaybookTopic[];
}

export const INDUSTRY_PLAYBOOKS: IndustryPlaybook[] = [
  {
    slug: 'real-estate',
    name: 'Real Estate',
    shortName: 'Real Estate',
    accent: '#1838E8',
    seoTitle: 'Real Estate Growth Playbook | Supreme Metrix',
    seoDescription:
      'Industry-specific Meta Ads playbook for Indian real estate: buyer positioning, lead qualification, CRM site-visit pipelines, metrics, and common mistakes.',
    headline: 'Turning property attention into qualified weekend site visits.',
    summary:
      'Residential and commercial property purchases carry high family stakes, long evaluation windows, and intense competition from shared portals. Success depends on positioning clarity, budget screening, and rapid CRM follow-up.',
    servicePath: '/services/real-estate-marketing',
    serviceLabel: 'Explore Real Estate Marketing',
    secondaryServicePath: '/real-estate-leads',
    secondaryServiceLabel: 'View Pan-India Property Leads',
    challenges: [
      'Shared portal enquiries force multiple brokers to call the exact same prospect simultaneously.',
      'Stock dusk renders and vague "luxury living" headlines attract curiosity clicks far below ticket size.',
      'Long multi-week decision cycles make raw Ads Manager CPL useless without site-visit CRM tracking.',
    ],
    customerBehaviour:
      'End-user families weigh schools, commute times, layout practicality, RERA clarity, and possession reliability. Investors weigh corridor infrastructure, entry price band, liquidity, and developer execution history. Almost every buyer discusses options with spouses or parents before scheduling a visit.',
    buyingJourney: [
      { stage: '1. Corridor & Format Discovery', detail: 'Noticing a project inside a preferred micro-market with relevant configuration and starting price.' },
      { stage: '2. Credibility Check', detail: 'Inspecting floor plans, RERA details, sample photos, connectivity, and builder track record.' },
      { stage: '3. Qualified Enquiry & First Call', detail: 'Requesting the cost sheet or floor plan and checking budget/timeline fit with sales.' },
      { stage: '4. Site Visit & Comparison', detail: 'Walking the location with family, comparing nearby options, and checking payment plans.' },
      { stage: '5. Final Booking Decision', detail: 'Multi-touch follow-up, unit availability confirmation, and legal/finance checks.' },
    ],
    audienceStrategy: [
      'Build distinct campaigns for end-user families versus investor-focused messaging instead of lumping them together.',
      'Use practical micro-market targeting around employment hubs, feeder neighbourhoods, and relevant commute corridors.',
      'Respect Meta Housing/Special Ad Category rules honestly while letting creative specificity drive self-selection.',
    ],
    creativeStrategy: [
      'Lead directly with Locality + Configuration (2/3/4 BHK or Plot) + Honest Starting Price Band.',
      'Pair daylight interior or balcony visuals with labelled connectivity reality instead of heavy clichés.',
      'Film concise 20–30 second walkthrough Reels showing real road access, sample layout flow, and amenities plainly.',
    ],
    conversionProcess: [
      'Use High Intent Instant Forms or fast RERA-clear project landing pages asking 2–3 key questions (configuration, budget band, visit timeline).',
      'Sync every enquiry straight into a real estate CRM with automatic rep routing—never wait for nightly CSV downloads.',
      'Send an immediate WhatsApp brochure/location pin before the first phone call so prospects recognize the project name.',
      'Tag every lead cleanly (Qualified, Visit Scheduled, Visited, Out of Budget, Unreachable) to guide weekly ad optimization.',
    ],
    metrics: [
      { name: 'CPL (Media)', why: 'Tracks front-end attraction cost only—never judge success here alone.' },
      { name: 'Cost Per Qualified Lead (CPQL)', why: 'Shows whether city, configuration, and budget filters attract genuine prospects.' },
      { name: 'Enquiry-to-Site-Visit Rate', why: 'Measures how well follow-up speed, WhatsApp context, and project clarity convert interest.' },
      { name: 'Cost Per Site Visit (CPSV)', why: 'Gives developers and channel partners an honest operational benchmark.' },
    ],
    commonMistakes: [
      'Hiding the starting price band completely and complaining about out-of-budget calls.',
      'Sending one generic brochure PDF instead of confirming configuration and scheduling a specific visit window.',
      'Running the exact same static render for months across a tight city corridor.',
    ],
    topics: [
      {
        title: 'How to Generate Quality Property Enquiries',
        body: [
          'Quality starts before the prospect taps your ad. When a creative clearly names the micro-market, unit size, possession window, and starting investment range, buyers outside your bracket scroll past voluntarily—saving media budget and sales energy.',
          'Pair transparent ad hooks with concise qualification inside your form or landing page so serious families can request floor plans effortlessly while casual taps pause.',
        ],
        actionTip: 'Add locality, configuration, and starting price band visibly in frame one of every prospecting ad.',
      },
      {
        title: 'Why Real Estate Leads Are Not Converting Into Site Visits',
        body: [
          'A prospect may genuinely like your floor plan yet decline a visit because they were called 18 hours late, greeted with a rushed sales pitch, or never sent a clear location pin and sample-flat timing.',
          'Treat site-visit booking like a helpful appointment—confirm commute convenience, share what they will see onsite, and offer two specific weekend or weekday time slots.',
        ],
        actionTip: 'Audit average minutes from form submission to first WhatsApp + call attempt across your last 50 leads.',
      },
      {
        title: 'How to Target Buyers Based on Property Positioning',
        body: [
          'A compact starter 2 BHK near an IT corridor, a family-sized gated 3 BHK near schools, and a luxury low-density penthouse appeal to completely different decision triggers.',
          'Write separate creative hypotheses for each positioning tier—end-user convenience, community/lifestyle upgrade, or long-term corridor positioning—rather than using one umbrella message.',
        ],
        actionTip: 'Split creative sets by buyer motivation rather than stuffing five benefits onto a single poster.',
      },
      {
        title: 'Why Lead Qualification Matters in Real Estate',
        body: [
          'Because property sales teams have finite daily calling hours, flooding them with 300 unfiltered enquiries hurts conversion on the 40 real buyers mixed inside.',
          'Two thoughtful questions—preferred configuration and approximate buying timeline—let sales prioritize ready families immediately while nurturing longer-horizon prospects cleanly.',
        ],
        actionTip: 'Never remove budget/configuration screening solely to lower headline CPL.',
      },
      {
        title: 'How to Connect Meta Ads With a Real Estate CRM',
        body: [
          'Manual CSV exports create dangerous delays and lost enquiries. Connecting Instant Forms or landing page submissions directly into CRM stages ensures instant rep assignment, automated WhatsApp confirmation, and clean source tracking.',
          'More importantly, weekly CRM status exports tell marketing which exact ad creatives produced site visits—not just cheap form fills.',
        ],
        actionTip: 'Require every sales rep to tag lead disposition within 24 hours so marketing sees real quality weekly.',
      },
      {
        title: 'How to Improve the Enquiry-to-Site-Visit Journey',
        body: [
          'Bridge the gap between clicking an ad and driving to the project. Send a short location map link, a clear floor-plan summary matching their chosen configuration, and a polite reminder the morning of a scheduled visit.',
          'Remove friction around parking, sample-flat availability, and who they will meet at reception.',
        ],
        actionTip: 'Send a concise 3-line WhatsApp visit confirmation with map link and rep name immediately after booking.',
      },
    ],
  },
  {
    slug: 'ecommerce-d2c',
    name: 'Ecommerce & D2C',
    shortName: 'Ecommerce & D2C',
    accent: '#FF6548',
    seoTitle: 'Ecommerce & D2C Growth Playbook | Supreme Metrix',
    seoDescription:
      'Practical Meta Ads playbook for Indian D2C and ecommerce brands covering CAC, add-to-cart drop-off, ROAS vs profit, LTV, positioning, and creative testing.',
    headline: 'Acquiring profitable orders—not just clicks and add-to-carts.',
    summary:
      'Indian D2C brands balance prepaid vs COD preferences, RTO losses, rising auction CPMs, and sharp comparison shopping. Sustainable growth requires honest contribution margins, clear product positioning, and relentless creative iteration.',
    servicePath: '/services/d2c-ecommerce',
    serviceLabel: 'Explore D2C & Ecommerce Growth',
    secondaryServicePath: '/ecommerce-marketing',
    secondaryServiceLabel: 'View Ecommerce Marketing',
    challenges: [
      'High COD return-to-origin (RTO) and shipping costs silently erode headline ROAS screenshots.',
      'Shoppers browse multiple Instagram brands side by side and abandon carts when delivery or trust clarity is missing.',
      'Winning creatives fatigue quickly when scaling spend nationally.',
    ],
    customerBehaviour:
      'Indian online buyers check texture/material realism, ingredient or spec transparency, dispatch timelines, COD availability, and return/exchange policies directly on mobile product pages—often tapping the brand’s Instagram handle before completing a first prepaid order.',
    buyingJourney: [
      { stage: '1. Scroll-Stop Problem Recognition', detail: 'Recognizing an everyday frustration, aesthetic style, or gifting need inside a Reel or feed card.' },
      { stage: '2. Product Proof & Fit Check', detail: 'Evaluating photos, reviews, sizing/ingredients, usage steps, and realistic expectations.' },
      { stage: '3. Cart & Trust Gate', detail: 'Checking final price, shipping fee, dispatch estimate, prepaid vs COD option, and exchange policy.' },
      { stage: '4. Order Fulfilment & Unboxing', detail: 'Experience on delivery directly dictates review trust and repeat likelihood.' },
      { stage: '5. Replenishment & Cross-Sell', detail: 'Repeat orders or referrals earned through quality and timely reminders.' },
    ],
    audienceStrategy: [
      'Pair clean broad / Advantage+ Shopping setups with strong pixel + Conversion API Purchase signals.',
      'Segment catalog/retargeting gently for product viewers and cart abandoners without over-saturating small pools.',
      'Exclude recent purchasers on cold prospecting where appropriate or steer them toward complementary items.',
    ],
    creativeStrategy: [
      'Test genuine problem–solution demonstrations, unedited texture/fit checks, and founder explanations before over-produced studio gloss.',
      'Build distinct hook variants on the exact same body video so you learn what captures qualified attention.',
      'Answer top buyer hesitations directly inside captions (weather fit, wash care, taste, sizing, or delivery window).',
    ],
    conversionProcess: [
      'Route every ad straight to its exact matching SKU or curated bundle page—never a generic cluttered homepage.',
      'Verify mobile checkout speed, clear shipping/COD rules, and zero surprise fees added at the final step.',
      'Follow abandoned checkouts politely via WhatsApp/SMS with helpful clarification rather than automatic deep discounts.',
    ],
    metrics: [
      { name: 'Contribution Margin After Ads', why: 'Shows actual cash left after COGS, shipping, discounts, payment fees, RTO, and ad spend.' },
      { name: 'Break-Even ROAS', why: 'Anchors scaling targets inside business unit economics rather than industry myths.' },
      { name: 'Add-to-Cart → Purchase %', why: 'Diagnoses checkout friction, surprise shipping fees, or missing trust signals.' },
      { name: 'Repeat Purchase Rate', why: 'Determines whether LTV can safely support higher first-order acquisition cost.' },
    ],
    commonMistakes: [
      'Scaling on platform-reported ROAS without deducting COD returns (RTO) and product costs.',
      'Defaulting to flat 25–30% discounts to rescue weak product positioning or product pages.',
      'Sending cold shoppers to slow homepages instead of clean, answer-rich SKU landing pages.',
    ],
    topics: [
      {
        title: 'How to Build a Customer Acquisition Strategy',
        body: [
          'Start with unit economics before turning on ads: know your net contribution margin per order and realistic break-even CAC. Next, identify your sharpest hero SKU—the product with the clearest visual problem, broad appeal, and healthiest repeat potential.',
          'Focus initial creative testing around 2–3 distinct buyer motivations on that hero product rather than spreading a small budget thin across 40 SKUs.',
        ],
        actionTip: 'Calculate break-even ROAS (1 ÷ contribution margin %) and write it at the top of your ad review sheet.',
      },
      {
        title: 'Why Your Ecommerce Ads Generate Add-to-Carts but Not Purchases',
        body: [
          'Strong add-to-cart activity proves the creative and product hook worked. Drop-off inside checkout usually points to friction right after the tap: unexpected shipping fees, slow payment page loading, missing exchange/return clarity, or mandatory long account creation.',
          'Inspect the exact checkout flow on a mid-range mobile phone over regular data and remove every unnecessary step.',
        ],
        actionTip: 'State shipping timelines, prepaid/COD policy, and exchange rules visibly above the Add to Cart button.',
      },
      {
        title: 'Understanding ROAS and Profitability',
        body: [
          'A ₹3,00,000 sales month on ₹1,00,000 ad spend reads as 3x ROAS—yet only contribution margin tells you if money remained after COGS, packaging, freight, discounts, payment fees, and RTO.',
          'Judge ad accounts on net contribution alongside top-line ROAS so scaling always strengthens bank balance rather than only vanity revenue.',
        ],
        actionTip: 'Reconcile Ads Manager revenue against confirmed, delivered net orders monthly.',
      },
      {
        title: 'How Repeat Purchases Affect Customer Lifetime Value',
        body: [
          'If customers genuinely reorder your product, first-order break-even can still build a healthy compounding business over time. Remember, though: lifetime revenue is not profit, and repeat purchases must be earned through delivery reliability and product quality.',
          'Verify historical repeat intervals before using LTV to justify spending more on cold CAC.',
        ],
        actionTip: 'Track Cohort Repeat % at 60 and 90 days before raising upfront CAC ceilings.',
      },
      {
        title: 'Why Product Positioning Matters in Advertising',
        body: [
          'On crowded social feeds, saying "premium quality" means nothing because every competitor claims the same words. Clear positioning clarifies who the product is built for, the exact situation it improves, and why it differs honestly from ordinary alternatives.',
          'Sharp positioning lifts CTR, eases price sensitivity, and gives creative teams endless grounded ad angles.',
        ],
        actionTip: 'Test finishing this line cleanly: "Built specifically for [buyer/condition] who are tired of [specific frustration]."',
      },
      {
        title: 'How to Build a Creative Testing System',
        body: [
          'Separate concept testing from scaling winners. Every cycle, test 3–4 genuinely distinct hypotheses (problem demo, founder explanation, myth correction, visual comparison). Once a concept proves itself on downstream purchases, iterate fresh opening hooks around it before fatigue sets in.',
        ],
        actionTip: 'Maintain a simple spreadsheet tracking Hypothesis → Format → Hook → Downstream Result → Next Iteration.',
      },
    ],
  },
  {
    slug: 'retail-showrooms',
    name: 'Retail & Showrooms',
    shortName: 'Retail & Showrooms',
    accent: '#8657E8',
    seoTitle: 'Retail & Showroom Growth Playbook | Supreme Metrix',
    seoDescription:
      'Local Meta Ads playbook for Indian retail stores and showrooms: driving qualified store enquiries, physical visits, offer positioning, and offline tracking.',
    headline: 'Turning local social scrolling into real showroom walk-ins.',
    summary:
      'Brick-and-mortar showrooms—furniture, jewellery, bridalwear, tiles, automotive, electronics, and specialist retail—win through neighbourhood trust, visual experience, and easy in-store appointment cues rather than generic discount blasts.',
    servicePath: '/services/b2c-marketing',
    serviceLabel: 'Explore Local B2C Growth',
    secondaryServicePath: '/services/lead-generation',
    secondaryServiceLabel: 'View Lead Generation',
    challenges: [
      'Physical walk-ins happen offline, making it harder to connect every Instagram impression to a register bill.',
      'Running wide city/state targeting wastes spend on shoppers who live too far to realistically visit.',
      'Competing only through "Flat 40% Off" attracts bargain-hunters instead of loyal showroom buyers.',
    ],
    customerBehaviour:
      'Local shoppers check exact neighbourhood distance, parking convenience, collection depth, price-tier clarity, and store hours before leaving home. Many message on WhatsApp first to confirm whether a style, size, or model is available in-store today.',
    buyingJourney: [
      { stage: '1. Local Awareness', detail: 'Recognizing a nearby showroom featuring the exact collection or style they want.' },
      { stage: '2. Quick Verification', detail: 'Checking location landmark, store photos, Instagram highlights, and starting price context.' },
      { stage: '3. WhatsApp / Call Inquiry', detail: 'Confirming stock availability, timings, or booking a guided showroom slot.' },
      { stage: '4. Physical Store Visit', detail: 'Touching material, comparing finishes, and speaking with floor staff.' },
      { stage: '5. Purchase & Referral', detail: 'Satisfied buyers bring family members and neighbours back for future occasions.' },
    ],
    audienceStrategy: [
      'Keep tight, realistic pin-code or radius boundaries reflecting actual driving/travel habits in that city.',
      'Tailor messaging by neighbourhood landmarks people recognize instantaneously.',
      'Layer retargeting gently for recent local Instagram profile engagers ahead of weekends or festive windows.',
    ],
    creativeStrategy: [
      'Film calm aisle walkthroughs, real material textures, lighting, and honest starting range labels inside the actual store.',
      'Show store exterior + recognizable landmark briefly so directions feel effortless before someone taps.',
      'Build occasion-led collections (festive hosting, wedding trousseau, home renovation) instead of generic sale banners.',
    ],
    conversionProcess: [
      'Use Click-to-WhatsApp ads with pre-filled prompts referencing the exact collection shown plus quick replies for store map & hours.',
      'Train front-desk staff to greet online enquiries politely with clear availability and a simple store-visit invitation.',
      'Log walk-in source lightly ("Saw us on Instagram / WhatsApp?") so offline sales feedback flows back to ad planning.',
    ],
    metrics: [
      { name: 'Local Reach & Profile Checks', why: 'Confirms ads saturate the right surrounding catchment rather than distant cities.' },
      { name: 'Qualified WhatsApp / Call Enquiries', why: 'Measures real local purchase interest before store hours.' },
      { name: 'Confirmed Store Visits / Redemptions', why: 'Tracks offline footfall impact beyond online form counts.' },
      { name: 'Blended Store Revenue Context', why: 'Compares showroom lift cleanly around launch/festive campaigns.' },
    ],
    commonMistakes: [
      'Forgetting to mention the city neighbourhood, landmark, or store timings inside local ads.',
      'Training shoppers to wait endlessly for seasonal discount posters.',
      'Never telling floor staff what offers or collections are currently running on Instagram ads.',
    ],
    topics: [
      {
        title: 'How to Generate Local Store Enquiries',
        body: [
          'Local buyers act fast when three questions are answered in frame one: what collection is inside, which landmark it sits near, and roughly what range it starts from.',
          'Pairing short real-store Reels with Click-to-WhatsApp lets hesitant shoppers confirm stock or timings effortlessly before stepping out.',
        ],
        actionTip: 'Pin your showroom address landmark and Google Maps link directly inside your first WhatsApp quick reply.',
      },
      {
        title: 'How Advertising Can Support Physical Store Visits',
        body: [
          'Online ads remove the guesswork of driving across traffic to an unknown showroom. Showing genuine display depth, material close-ups, parking ease, and welcoming floor teams lowers first-visit friction substantially.',
        ],
        actionTip: 'Run weekend-focused collection showcases starting Thursday evening when families plan visits.',
      },
      {
        title: 'Why Local Audience Understanding Matters',
        body: [
          'A 10 km radius in South Delhi behaves completely differently from a 10 km radius in Surat, Indore, or Kochi. Local shopping habits, family decision timing, festival calendars, and preferred languages directly shape whether ads feel native or imported.',
        ],
        actionTip: 'Use everyday neighbourhood references and seasonal timings natural to your local shoppers.',
      },
      {
        title: 'How to Promote Offers Without Depending on Discounts',
        body: [
          'Endless markdowns cut margins and weaken showroom perception. Highlight value-driven hooks instead: new-season arrivals, guided styling or layout consultations, customization options, clear delivery commitments, or bundled festive sets.',
        ],
        actionTip: 'Frame ads around "why visit this collection now" rather than defaulting to percentage-off banners.',
      },
      {
        title: 'How to Measure Advertising Beyond Online Leads',
        body: [
          'Not every showroom customer fills a form first—many simply recognize your store from Reels and walk in directly. Combine WhatsApp enquiry tracking, optional redeemable consultation codes, simple "how did you hear about us?" counter prompts, and weekend footfall logs for an honest full picture.',
        ],
        actionTip: 'Brief showroom staff weekly on active ad collections and tally walk-ins referencing Instagram.',
      },
    ],
  },
  {
    slug: 'events-hospitality',
    name: 'Events & Hospitality',
    shortName: 'Events & Hospitality',
    accent: '#101D35',
    seoTitle: 'Events & Hospitality Playbook | Supreme Metrix',
    seoDescription:
      'Meta Ads growth playbook for Indian event venues, wedding planners, banquet halls, artists, and private screening lounges: bookings, pacing, and metrics.',
    headline: 'Filling peak calendar dates with confirmed, right-fit bookings.',
    summary:
      'Event venues, wedding planners, luxury decorators, live entertainers, and boutique screening lounges sell fixed calendar inventory—an empty Saturday cannot be stored and resold tomorrow. Winning requires early demand capture and capacity screening.',
    servicePath: '/services/wedding-lead-generation',
    serviceLabel: 'Explore Wedding & Venue Leads',
    secondaryServicePath: '/services/event-marketing',
    secondaryServiceLabel: 'View Event Marketing',
    challenges: [
      'Unscreened enquiries waste hours answering tiny guest counts or unavailable peak dates.',
      'Seasonal booking windows mean late launches miss families who already locked venues months earlier.',
      'Couples and event planners respond to atmosphere, while families and corporate hosts scrutinize logistics and pricing clarity.',
    ],
    customerBehaviour:
      'For weddings and private celebrations, emotion opens the conversation and logistics close it—evening ambiance, catering quality, parking, guest capacity, room availability, and transparent starting package bands. Corporate hosts prioritize punctuality, tech specs, invoicing clarity, and reliable execution.',
    buyingJourney: [
      { stage: '1. Occasion & Mood Inspiration', detail: 'Imagining their own celebration, concert, or milestone inside the venue or experience.' },
      { stage: '2. Fit & Date Check', detail: 'Checking guest capacity, city/corridor access, open dates, and approximate budget fit.' },
      { stage: '3. Brochure & Walkthrough Enquiry', detail: 'Requesting packages, layouts, or booking an in-person/video venue walkthrough.' },
      { stage: '4. Multi-Stakeholder Evaluation', detail: 'Reviewing options with parents, partners, or internal event committees.' },
      { stage: '5. Token & Date Confirmation', detail: 'Locking the date slot with signed terms and deposit.' },
    ],
    audienceStrategy: [
      'Target feeder cities early ahead of destination weddings and major seasonal dates—not just the week before.',
      'Segment occasion creatives cleanly (weddings vs corporate events vs birthday/proposal rooms).',
      'Separate B2B outreach (planners, HR/event managers) from direct family/couple bookings.',
    ],
    creativeStrategy: [
      'Open vertical Reels on real evening lighting, live stage energy, or clean room transitions—never slow text logos.',
      'Overlay guest capacity range and city directly inside frame one so inquiries match real inventory.',
      'Pair atmospheric storytelling with crisp carousel slides showing room counts, parking, and sample layout setups.',
    ],
    conversionProcess: [
      'Ask 3 respectful screening fields upfront: tentative month/date, approximate guest count, and event type.',
      'Deliver a clean brochure instantly via WhatsApp highlighting capacities and next walkthrough slots.',
      'Track open vs sold peak dates weekly so spend dynamically shifts toward slower weekday or shoulder inventory.',
    ],
    metrics: [
      { name: 'Qualified Date Enquiries', why: 'Counts only prospects matching your guest capacity, city, and open calendar windows.' },
      { name: 'Walkthrough / Tasting Booking Rate', why: 'Measures how smoothly brochure sharing transitions into serious meetings.' },
      { name: 'Confirmed Bookings & Slot Utilization', why: 'Separates busy enquiry volume from actual occupied calendar revenue.' },
      { name: 'Cost Per Confirmed Booking', why: 'Keeps acquisition cost balanced against venue margin or package value.' },
    ],
    commonMistakes: [
      'Treating 100 "price please?" WhatsApp chats the same as confirmed walkthroughs.',
      'Hiding guest capacity bands, filling calendars with mismatched event sizes.',
      'Running the exact same creative all year instead of adapting to wedding, festive, or weekday slots.',
    ],
    topics: [
      {
        title: 'How to Generate Event Bookings Through Meta Ads',
        body: [
          'Event marketing succeeds when ads sell both emotion and calendar clarity simultaneously. Showcase the atmosphere prospects want to host, state clearly what capacity and city you serve, and invite them to check date availability rather than filling a vague "Contact Us" box.',
        ],
        actionTip: 'Pair one evocative evening Reel with a clean static/carousel breakdown answering capacity, rooms, and location.',
      },
      {
        title: 'How to Target the Right Audience for Events',
        body: [
          'Match geography to actual attendee or host origin. Local private lounges thrive inside tight 8–12 km radii, whereas destination wedding venues and live artists benefit from targeting major feeder metro families and planners months in advance.',
        ],
        actionTip: 'Create separate campaigns for direct hosts/families versus B2B planners or corporate coordinators.',
      },
      {
        title: 'Why Enquiry Volume and Confirmed Bookings Are Different',
        body: [
          'Social platforms easily generate dozens of casual "send rate card" taps. Confirmed bookings only happen when prospects actually fit your date availability, guest count, and package floor—and receive timely, helpful responses while comparing venues.',
        ],
        actionTip: 'Track enquiries → qualified dates → walkthroughs → confirmed deposits separately inside your booking sheet.',
      },
      {
        title: 'How to Improve Booking Conversion',
        body: [
          'Speed and clarity remove buyer hesitation during hectic event planning. Send a mobile-friendly package PDF summarizing inclusions, capacity, and optional add-ons immediately, then invite prospects to lock a brief walkthrough window before peak dates fill.',
        ],
        actionTip: 'Offer two exact walkthrough slots in your follow-up rather than an open-ended "let us know when you are free."',
      },
      {
        title: 'How Creative and Offer Positioning Affect Event Enquiries',
        body: [
          'Low-effort flyer posters attract bargain inquiries. Real footage of lighting, crowd enjoyment, hospitality polish, and organized setups attracts families and brands willing to invest seriously in a memorable occasion.',
        ],
        actionTip: 'Organize highlights and ad sets cleanly by occasion type so every viewer sees their exact celebration.',
      },
    ],
  },
];

export function getIndustryPlaybookBySlug(slug?: string): IndustryPlaybook | undefined {
  if (!slug) return undefined;
  return INDUSTRY_PLAYBOOKS.find((p) => p.slug === slug);
}
