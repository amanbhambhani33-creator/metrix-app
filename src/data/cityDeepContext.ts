export interface LocalContextSection {
  heading: string;
  copy: string;
}

export interface CityCrossLink {
  label: string;
  path: string;
}

/**
 * Modular deep-dive local context sections and bidirectional cross-links for:
 * - All 8 Tier-1 Real Estate City Lead pages (with state RERA authorities & <20 min CRM handoff)
 * - Top 8 Metro Digital Marketing Agency pages
 * - Top 6 Tier-2 / Regional Digital Marketing Agency pages
 *
 * Strictly zero fake branch offices, zero fabricated client metrics, zero fake reviews.
 * Supreme Metrix operates nationally from its Delhi NCR base across India.
 */
export const CITY_DEEP_CONTEXT: Record<string, LocalContextSection[]> = {
  // === 8 TIER-1 REAL ESTATE CITY PAGES ===
  'delhi-ncr-real-estate-leads': [
    {
      heading: 'Multi-State RERA Compliance (RERA Delhi, HRERA & UP-RERA)',
      copy: 'Delhi NCR spans three distinct regulatory jurisdictions. Residential and commercial Meta Ads targeting Gurugram, Sohna, or Faridabad must display valid HRERA registration details; Noida, Greater Noida West, and Yamuna Expressway projects require UP-RERA disclosures; and NCT Delhi projects follow RERA Delhi rules. We include the project RERA number and official authority portal reference inside landing pages and ad compliance reviews—never omitting mandatory disclosures under Meta’s Housing Special Ad Category.',
    },
    {
      heading: 'Corridor-Level Intent & Budget Filtering',
      copy: 'A ₹90L buyer searching Noida Extension expects fundamentally different possession timelines, builder trust proof, and floor-plan layouts than a ₹4 Cr+ buyer evaluating Golf Course Extension Road or Dwarka Expressway. Separating ad sets by micro-market corridor and adding mandatory configuration + budget-bracket dropdowns prevents sales desks from wasting hours on mismatched enquiries.',
    },
    {
      heading: 'Sub-20-Minute WhatsApp & CRM Speed-to-Lead',
      copy: 'In competitive NCR launches, property buyers typically submit enquiries across 2–4 projects within one evening. Connecting Meta Instant Forms and landing pages via webhook directly into your CRM (such as Zoho, Sell.Do, or Telecrm) triggers an immediate WhatsApp brochure, verified pin location, and assigned sales-rep callback within 5–20 minutes—dramatically improving site-visit confirmation rates over end-of-day CSV downloads.',
    },
  ],
  'mumbai-real-estate-leads': [
    {
      heading: 'MahaRERA Registration & QR Code Disclosure',
      copy: 'Maharashtra enforces strict real estate advertising standards under MahaRERA, including mandatory project registration numbers, the official MahaRERA website reference, and QR code disclosure rules across promotional creatives and digital brochures. Every Mumbai campaign architecture incorporates Meta’s Housing Special Ad Category setup alongside clean landing-page MahaRERA footer blocks.',
    },
    {
      heading: 'Separating Western Suburbs, South Mumbai, Thane & Navi Mumbai',
      copy: 'Buyer commute realities in Mumbai create sharp micro-markets. Combining South Mumbai luxury redevelopment, Andheri–Borivali Western Suburbs, Powai–Mulund Central Belt, Thane Ghodbunder Road, and Navi Mumbai Ulwe/Panvel into a single broad ad set inflates CPL and hurts sales fit. Dedicated corridor creatives highlighting metro line connectivity, carpet area clarity, and builder delivery history filter genuine homebuyers quickly.',
    },
    {
      heading: 'NRI & Upgrade-Buyer WhatsApp Follow-Up (<20 Min)',
      copy: 'Mumbai residential and commercial projects draw significant NRI and family-upgrade interest. Pairing immediate WhatsApp floor-plan PDFs with calendar-based virtual site tours and sub-20-minute inside-sales callbacks protects your high-ticket lead pipeline against slow response drop-off.',
    },
  ],
  'bangalore-real-estate-leads': [
    {
      heading: 'K-RERA Compliance & Housing Special Ad Category',
      copy: 'Residential apartments, plotted developments, and villa projects marketed in Karnataka fall under Karnataka RERA (K-RERA). We ensure project registration numbers, verified builder entity details, and realistic possession timelines remain transparent on landing pages and Instant Forms while configuring compliant Meta Housing Special Ad Category targeting.',
    },
    {
      heading: 'East, North, South & West IT Corridor Nuances',
      copy: 'Bengaluru homebuyers heavily weigh daily commute to Whitefield, Sarjapur Road, Outer Ring Road, Electronic City, Devanahalli Airport Corridor, or Hebbal–Manyata. Highlighting actual driving proximity, water/infrastructure disclosures, carpet area, and starting all-inclusive price bands filters casual curiosity away from serious weekend site-visit prospects.',
    },
    {
      heading: 'IT-Professional Preferred Communication & CRM Routing',
      copy: 'Tech-sector buyers often ignore unknown midday spam calls. An immediate WhatsApp message with a clean PDF floor plan, pricing sheet range, and a quick option to pick a Saturday/Sunday site-visit slot—backed by CRM call-stage tracking within 5–20 minutes—drives far stronger connect rates than aggressive cold calling.',
    },
  ],
  'hyderabad-real-estate-leads': [
    {
      heading: 'TGRERA Registration & Transparent Project Claims',
      copy: 'Real estate advertising across Telangana must align with TGRERA (Telangana Real Estate Regulatory Authority) registration requirements. Every gated-community apartment, villa, or HMDA-approved plotted campaign is structured with clear RERA numbers, layout transparency, and Meta Housing Special Ad Category compliance.',
    },
    {
      heading: 'West Hyderabad High-Rise vs Emerging Growth Belts',
      copy: 'Buyers comparing Kokapet, Financial District, Gachibowli, and Narsingi against Kompally, Tellapur, Kollur, and Shankarpally differ sharply in ticket size and investment horizon. Running separate creative sets for end-user IT families versus long-term plot investors keeps lead qualification consistent.',
    },
    {
      heading: 'Fast NRI & Local WhatsApp Nurturing (<20 Min)',
      copy: 'Hyderabad draws steady NRI investment alongside local IT-corridor demand. Connecting Meta Leads instantly to WhatsApp brochures, Zoom walkthrough links, and CRM round-robin assignment ensures every high-value enquiry receives a structured response within minutes.',
    },
  ],
  'pune-real-estate-leads': [
    {
      heading: 'MahaRERA Disclosures & QR Compliance',
      copy: 'Pune developers and channel partners operate under MahaRERA advertising rules requiring visible registration numbers, official authority URLs, and QR disclosures on promotional assets and landing pages. We pair MahaRERA readiness with compliant Meta Housing Special Ad Category setups.',
    },
    {
      heading: 'Hinjawadi, Baner, Kharadi & Wagholi Micro-Markets',
      copy: 'Pune’s east and west IT hubs attract distinct buyer personas—from first-time 2 BHK buyers near Wagholi and Undri to premium 3–4 BHK upgrades across Baner, Balewadi, Wakad, Kharadi, and Koregaon Park Annexe. Clear carpet-area cues and honest ticket-size ranges filter out mismatched enquiries before tele-callers dial.',
    },
    {
      heading: 'Automated Site-Visit Confirmation (<20 Min)',
      copy: 'Pune families frequently plan weekend site visits across 2–3 competing projects. Sending an instant WhatsApp location pin, project brochure, and slot-confirmation message within 5–20 minutes of form submission keeps your launch top-of-mind through Saturday morning.',
    },
  ],
  'chennai-real-estate-leads': [
    {
      heading: 'TNRERA Compliance & Honest Approval Details',
      copy: 'All residential towers, villa enclaves, and CMDA/DTCP-approved layouts promoted in Tamil Nadu require TNRERA transparency. Landing pages and creatives clearly reference registration details and realistic completion timelines within Meta’s Housing Special Ad Category rules.',
    },
    {
      heading: 'OMR, ECR, Porur & Central Chennai Buyer Behaviour',
      copy: 'Chennai buyers tend to be research-oriented and value documented approvals, water-source clarity, school proximity, and reputed builder track records over flashy urgency tactics. Tailoring Tamil-English hybrid ad hooks for corridors like OMR, Sholinganallur, Medavakkam, Porur, and Anna Nagar builds higher-trust enquiries.',
    },
    {
      heading: 'Family-Friendly WhatsApp Follow-Up (<20 Min)',
      copy: 'Immediate delivery of floor-plan PDFs, approval checklists, and Google Maps pins via WhatsApp—paired with polite CRM-tracked follow-ups within 15–20 minutes during working hours—resonates strongly with Chennai households evaluating multi-crore purchases.',
    },
  ],
  'kolkata-real-estate-leads': [
    {
      heading: 'WBRERA Compliance & Clear Project Documentation',
      copy: 'West Bengal property campaigns fall under WBRERA (West Bengal Real Estate Regulatory Authority). Structuring project ads and landing pages with valid WBRERA numbers, realistic handover windows, and Housing Special Ad Category settings protects long-term account and brand trust.',
    },
    {
      heading: 'New Town, Rajarhat, EM Bypass & South Kolkata Nuances',
      copy: 'Kolkata residential buyers distinguish sharply between gated IT-corridor communities in New Town/Rajarhat, premium EM Bypass towers, and established neighbourhoods in Ballygunge, Tollygunge, and Behala. Localised Bengali-English nuances and transparent flat-size/price starting brackets lift lead seriousness.',
    },
    {
      heading: 'Structured CRM & WhatsApp Handoff (<20 Min)',
      copy: 'Because multi-generational families often co-decide home purchases in Kolkata, delivering shareable WhatsApp brochures and price-sheet ranges instantly—followed by a consultative call within 20 minutes—improves family-visit turnout.',
    },
  ],
  'ahmedabad-real-estate-leads': [
    {
      heading: 'GujRERA Compliance & Housing Ad Standards',
      copy: 'Developers and channel partners marketing across Gujarat follow GujRERA registration and disclosure guidelines. We ensure valid GujRERA references appear cleanly across landing pages and promotional flows alongside Meta’s Housing Special Ad Category setup.',
    },
    {
      heading: 'SG Highway, Science City, GIFT City & Bopal Corridors',
      copy: 'Ahmedabad combines strong end-user family upgrades across Bopal, Prahlad Nagar, Science City, and Vaishnodevi with investment-led commercial/residential demand near GIFT City and Sindhu Bhavan Road. Segmenting ad sets by corridor and BHK/ticket bracket avoids mixing ₹50L first-home buyers with commercial investors.',
    },
    {
      heading: 'WhatsApp-First Gujarat Buyer Nurturing (<20 Min)',
      copy: 'Gujarati and English bilingual messaging cues, honest super-built-up vs carpet-area transparency, and sub-20-minute WhatsApp brochure + site-visit scheduling consistently improve weekend walk-in efficiency.',
    },
  ],

  // === TOP 8 METRO DIGITAL MARKETING AGENCY PAGES ===
  'digital-marketing-agency-delhi-ncr': [
    {
      heading: 'Why Delhi NCR Demands Separate Delhi, Gurugram & Noida Strategies',
      copy: 'Treating Delhi NCR as a single homogeneous targeting pin hides wildly different buyer habits, commute friction, and CPMs. Luxury South Delhi retail, Gurugram high-ticket real estate and corporate B2B, Noida IT/residential launches, and Faridabad/Ghaziabad industrial SMEs perform far better inside segmented campaigns with city-specific creatives and WhatsApp routing.',
    },
    {
      heading: 'Language, Offer Clarity & WhatsApp Conversion Habits',
      copy: 'NCR decision-makers scroll fast and spot vague agency copy immediately. Combining crisp English or Hinglish hooks, upfront INR pricing bands where appropriate, genuine walkthrough Reels, and sub-20-minute WhatsApp callbacks consistently lowers wasted ad spend compared to boosted posts.',
    },
    {
      heading: 'Honest Service Model — Delhi NCR Base Serving Pan-India',
      copy: 'Supreme Metrix operates from Delhi NCR and partners directly with business owners across Delhi, Gurugram, Noida, Faridabad, Ghaziabad, and pan-India growth markets. You retain 100% ownership of your Meta Ad Account, Pixel, and CRM data with zero hidden lock-in.',
    },
  ],
  'digital-marketing-agency-delhi': [
    {
      heading: 'Capturing High-Intent Buyers Across South, West, Central & North Delhi',
      copy: 'Delhi spans boutique luxury markets (South Delhi, Lutyens periphery, Mehrauli), thriving wedding and showroom clusters (West Delhi, Rajouri Garden, Pitampura, Karol Bagh), and commercial hubs (Okhla, Nehru Place, Connaught Place). Separating neighbourhood messaging and pin-code filters prevents retail and service budgets from drifting into low-fit pockets.',
    },
    {
      heading: 'Standing Out Inside One of India’s Highest-Competition Ad Auctions',
      copy: 'Meta CPMs inside NCT Delhi are elevated during wedding, festive, and Q4 retail windows. Winning profitable acquisition requires disciplined creative testing—hook variations, real founder/showroom walkthroughs, transparent pricing cues—paired with Pixel + Conversions API tracking so Meta optimises for qualified leads rather than casual link clicks.',
    },
    {
      heading: 'CRM Follow-Up & Attribution Without Vanity Metrics',
      copy: 'Every Delhi campaign connects directly to your sales desk through structured Instant Forms, fast mobile landing pages, or Click-to-WhatsApp routing—reporting on cost per qualified lead (CPQL), booked visits, and real sales feedback instead of inflated reach numbers.',
    },
  ],
  'digital-marketing-agency-gurugram': [
    {
      heading: 'Targeting Corporate Buyers, Affluent Households & Real Estate Corridors',
      copy: 'Gurugram combines high-income residential demand across Golf Course Road, Golf Course Extension, DLF phases, and Dwarka Expressway with dense B2B SaaS, consulting, healthcare, and hospitality ecosystems around Cyber City and Sohna Road. High-ticket messaging works best when creative reflects clarity, restraint, and verifiable proof rather than loud discount banners.',
    },
    {
      heading: 'Balancing High CPMs With Strong Pre-Qualification',
      copy: 'Because Gurugram auctions compete aggressively across real estate, aesthetic clinics, luxury interiors, and corporate events, cheap raw leads often eat sales capacity. Pre-screening budget brackets, property/service preferences, and timeline inside forms protects closing efficiency.',
    },
    {
      heading: 'Speed-to-Lead & CRM Integrations for Busy NCR Teams',
      copy: 'Gurugram buyers frequently enquire between meetings and expect immediate digital details before picking up a call. Instant WhatsApp brochures, calendar booking prompts, and automated CRM lead assignment keep response times under 20 minutes during business hours.',
    },
  ],
  'digital-marketing-agency-noida': [
    {
      heading: 'Separating Noida, Greater Noida West & Expressway Buyer Demand',
      copy: 'Noida covers distinct consumer clusters: established residential/commercial sectors (18, 62, 75, 137), high-velocity housing belts along Noida Extension and Yamuna Expressway, plus growing manufacturing, IT, education, and clinic ecosystems. Segmenting ad angles by sector cluster yields far cleaner sales pipelines.',
    },
    {
      heading: 'Hinglish-Friendly Reels & Trust-First Enquiry Flows',
      copy: 'Across Noida real estate, coaching, showrooms, and home-improvement businesses, straightforward Hindi-English hybrid creative hooks paired with honest starting-cost context outperform generic stock templates and lift call connect rates.',
    },
    {
      heading: 'Connecting Clicks to Real Sales Accountability',
      copy: 'We link Meta Ads directly to WhatsApp, mobile landing pages, and CRM pipelines so Noida founders track which exact ad set produces scheduled showroom visits, site visits, and closed invoices—never just raw form counts.',
    },
  ],
  'digital-marketing-agency-mumbai': [
    {
      heading: 'High-Velocity Creative Testing for Mumbai’s Crowded Feed',
      copy: 'Mumbai brands—from D2C fashion/beauty and hospitality to South Mumbai luxury real estate, clinics, and B2B services—compete in one of India’s sharpest digital auctions. Beating creative fatigue requires structured weekly Reels, static, and founder-led testing angles rather than running one ad for months.',
    },
    {
      heading: 'Micro-Market Precision Across Mumbai, Thane & Navi Mumbai',
      copy: 'Commute reality shapes purchasing behaviour across Western Suburbs, Central Line, South Mumbai, Thane, and Navi Mumbai. Hyper-local pin-code campaigns keep clinics, gyms, wedding venues, and real estate developments tightly focused on reachable households.',
    },
    {
      heading: 'Transparent Meta Account Ownership & Remote Execution',
      copy: 'Supreme Metrix supports Mumbai founders remotely from our Delhi NCR base with direct strategist access, weekly plain-English reviews, Conversions API hygiene, and 100% client ownership of ad accounts and analytics.',
    },
  ],
  'digital-marketing-agency-bangalore': [
    {
      heading: 'Reaching Analytical, Mobile-First Bengaluru Buyers',
      copy: 'Bengaluru’s SaaS, D2C, real estate, interior design, fitness, and clinic audiences respond strongly to product specificity, calm visual design, and transparent expectations. Over-hyped countdown timers and vague “best in town” claims typically underperform against clear value breakdowns.',
    },
    {
      heading: 'Corridor-Level Localisation Beyond City-Wide Pins',
      copy: 'Traffic patterns turn Whitefield, Indiranagar, Koramangala, HSR Layout, Sarjapur, Hebbal, and Jayanagar into distinct local economies. Segmenting radiuses and mentioning familiar landmarks improves both CTR and walk-in conversion.',
    },
    {
      heading: 'WhatsApp-First Follow-Up & Conversion API Tracking',
      copy: 'Because tech professionals frequently screen unknown calls, automated WhatsApp context packs (pricing band, brochure, booking link) paired with accurate CAPI server events deliver dramatically cleaner optimisation data back into Meta.',
    },
  ],
  'digital-marketing-agency-hyderabad': [
    {
      heading: 'Serving West Hyderabad Growth Belts & Established Old/Central Hubs',
      copy: 'Hyderabad blends rapid high-rise/IT growth across Gachibowli, HITEC City, Kondapur, Kokapet, and Financial District with established retail, jewellery, healthcare, and wedding markets across Jubilee Hills, Banjara Hills, Secunderabad, and Kukatpally. Tailoring tone and language cues by segment improves enquiry fit.',
    },
    {
      heading: 'High-Ticket Pre-Qualification & NRI Campaign Capability',
      copy: 'Whether generating gated-community property enquiries, aesthetic clinic appointments, or destination-wedding bookings, structured budget/date screening and NRI feeder-city ad sets help Hyderabad businesses focus sales hours on serious decision-makers.',
    },
    {
      heading: 'Full-Funnel Transparency From Ad Spend to Closed Revenue',
      copy: 'We manage strategy, creative testing, landing pages, and CRM integration remotely from our Delhi NCR base—giving Hyderabad business owners direct ad-account access and clear CPQL/CAC reporting.',
    },
  ],
  'digital-marketing-agency-pune': [
    {
      heading: 'Localising Campaigns for Pune’s IT, Manufacturing & Education Economy',
      copy: 'Pune buyers span young IT families in Hinjawadi, Kharadi, and Wakad; legacy industrial and B2B exporters around Pimpri-Chinchwad and Chakan; premium residential and lifestyle consumers in Koregaon Park, Baner, and Kothrud; plus education and coaching clusters.',
    },
    {
      heading: 'Direct Value Clarity & Weekend Visit Momentum',
      copy: 'Pune households research thoroughly before committing to property, interiors, clinics, or wedding venues. Clear starting-price bands, honest walkthrough videos, and WhatsApp reminders tailored toward weekend visits consistently outperform urgency gimmicks.',
    },
    {
      heading: 'End-to-End Tracking Without Agency Jargon',
      copy: 'From Pixel + Conversions API configuration to CRM webhook routing and weekly performance reviews, Supreme Metrix aligns Pune ad spend squarely around qualified enquiries and measurable business pipelines.',
    },
  ],

  // === TOP 6 TIER-2 / REGIONAL GROWTH CITIES ===
  'digital-marketing-agency-jaipur': [
    {
      heading: 'Two Distinct Funnels: Local Pink City Demand vs Pan-India Buyers',
      copy: 'Jaipur houses both hyper-local businesses (clinics, schools, showrooms, Vaishali Nagar/Ajmer Road real estate) and national/global export brands (jewellery, ethnic D2C, heritage palace wedding venues). We strictly separate Jaipur pin-code ad sets from Delhi, Mumbai, Bengaluru, and NRI feeder campaigns so budgets never blur.',
    },
    {
      heading: 'Visual Heritage Storytelling & Price Transparency',
      copy: 'Jaipur buyers respond warmly to authentic venue/product walkthroughs, Hindi-English hybrid hooks, and clear INR starting indicators—building immediate trust across family-led purchases like weddings, jewellery, and residential plots.',
    },
    {
      heading: 'Lower Tier-2 CPMs Paired With Strict Qualification',
      copy: 'Because CPMs in Jaipur remain meaningfully lower than Delhi NCR or Mumbai, unscreened ads can quickly overwhelm small sales teams with casual enquiries. Adding simple locality, date, or budget questions keeps WhatsApp follow-ups high-value.',
    },
  ],
  'digital-marketing-agency-udaipur': [
    {
      heading: 'Feeder-City Acquisition for Destination Weddings & Luxury Hospitality',
      copy: 'For Udaipur palace resorts, boutique hotels, planners, decorators, and live Sufi bands, the majority of buyout decision-makers reside in Delhi NCR, Mumbai, Ahmedabad, Surat, Bengaluru, and Hyderabad—researching 5–9 months ahead of peak muhurat windows. Feeder-city Meta campaigns convert far better than advertising only inside Udaipur.',
    },
    {
      heading: 'Room-Block, Date & Guest-Count Qualification',
      copy: 'Sharing room capacity, indoor/outdoor sangeet options, and starting package context inside Instant Forms or curated landing pages filters casual browsers out early so hospitality teams spend time preparing real buyout proposals.',
    },
    {
      heading: 'Supporting Local Udaipur Real Estate, Stone B2B & Showrooms',
      copy: 'Beyond hospitality, we also manage focused local radius and B2B export lead-generation campaigns for Udaipur residential villas, marble/granite suppliers, clinics, and retail businesses.',
    },
  ],
  'digital-marketing-agency-surat': [
    {
      heading: 'Built Around Surat’s D2C Apparel, Textile B2B & Diamond Economy',
      copy: 'Surat is one of India’s strongest commerce engines across ethnic/saree D2C brands, wholesale B2B textiles, jewellery, and fast-rising residential real estate along Vesu, Adajan, Pal, and Dumas Road. Each model needs a distinct funnel—B2B wholesale requires GST/MOQ screening, while D2C focuses tightly on COD vs prepaid RTO economics.',
    },
    {
      heading: 'Protecting Net Profit Against High Return-to-Origin (RTO)',
      copy: 'For Surat e-commerce sellers, chasing cheap Cost Per Purchase without monitoring prepaid incentives, size-guide clarity, and RTO rates erodes cash flow fast. We measure contribution margin and repeat-order quality alongside Meta ROAS.',
    },
    {
      heading: 'Gujarati-English Nuances & Fast WhatsApp Trade Desks',
      copy: 'Direct pricing context, catalog walkthrough Reels, and swift WhatsApp trade desk replies consistently outperform long corporate brochures across both B2B dealer acquisition and local retail showrooms.',
    },
  ],
  'digital-marketing-agency-ahmedabad': [
    {
      heading: 'Strong Commercial Fit Across Real Estate, D2C, B2B & Healthcare',
      copy: 'Ahmedabad combines high-trust family businesses, industrial B2B exporters, thriving D2C and fashion brands, modern healthcare clinics, and steady residential/commercial launches across SG Highway, Bopal, Science City, and GIFT City corridors.',
    },
    {
      heading: 'Practical Value Framing Over Flashy Hype',
      copy: 'Gujarat buyers evaluate ROI, durability, and transparent pricing quickly. Calm ad copy featuring factual product specs, honest fee structures, and real facility/project footage drives stronger qualification than exaggerated urgency banners.',
    },
    {
      heading: 'Integrated WhatsApp, Landing Pages & GujRERA Awareness',
      copy: 'Whether capturing dealer enquiries or property site visits, connecting Meta Ads to mobile-fast landing pages, GujRERA-compliant real estate disclosures, and CRM tracking keeps every rupee accountable.',
    },
  ],
  'digital-marketing-agency-chandigarh': [
    {
      heading: 'Tricity Precision Across Chandigarh, Mohali & Panchkula',
      copy: 'A single ad strategy treating the Tricity uniformly misses key nuances between Chandigarh sectors, rapidly expanding Mohali/Kharar/Zirakpur housing corridors, and Panchkula family businesses. Segmenting creative hooks and pin-code filters sharpens lead relevance across real estate, education, immigration-adjacent services, clinics, and weddings.',
    },
    {
      heading: 'Punjabi-English Cultural Fit & High-Trust Visuals',
      copy: 'Tricity audiences respond strongly to polished, aspirational yet grounded video storytelling—showcasing real venue ambience, clinic hygiene, or project construction status without noisy gimmicks.',
    },
    {
      heading: 'Structured CRM & Sub-20-Minute Callbacks',
      copy: 'With elevated competition across Tricity property and aesthetic-clinic ads, immediate WhatsApp confirmations and clean lead-stage tracking prevent paid enquiries from cooling off.',
    },
  ],
  'digital-marketing-agency-ludhiana': [
    {
      heading: 'Industrial B2B, Luxury Weddings & Showroom Demand',
      copy: 'Ludhiana brings together legacy B2B manufacturing (hosiery, textiles, auto parts, machinery), high-ticket retail and bridal/jewellery showrooms (Model Town, Sarabha Nagar, Ferozepur Road), live wedding entertainment, and residential developments. B2B dealer campaigns run separately from consumer showroom footfall ads.',
    },
    {
      heading: 'Screening Serious Wholesale & High-Ticket Family Enquiries',
      copy: 'Adding straightforward MOQ/city fields for B2B manufacturers or date/budget brackets for bridal/wedding vendors stops casual curiosity from crowding WhatsApp business numbers.',
    },
    {
      heading: 'Remote Execution With Direct Accountability',
      copy: 'Supreme Metrix supports Ludhiana owners directly from our Delhi NCR base—keeping 100% ad account ownership with your brand and delivering plain-English weekly progress reviews.',
    },
  ],
};

/**
 * Bidirectional cross-links ensuring every Tier-1 real estate city page links back
 * to its matching metro agency hub AND every matching metro agency hub links forward
 * to its dedicated real estate lead guide.
 */
export const CITY_CROSS_LINKS: Record<string, CityCrossLink[]> = {
  // Real Estate City -> Matching Metro Agency Hub + Pillar
  'delhi-ncr-real-estate-leads': [
    { label: 'Digital Marketing Agency Delhi NCR', path: '/digital-marketing-agency-delhi-ncr' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'mumbai-real-estate-leads': [
    { label: 'Digital Marketing Agency Mumbai', path: '/digital-marketing-agency-mumbai' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'bangalore-real-estate-leads': [
    { label: 'Digital Marketing Agency Bengaluru', path: '/digital-marketing-agency-bangalore' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'hyderabad-real-estate-leads': [
    { label: 'Digital Marketing Agency Hyderabad', path: '/digital-marketing-agency-hyderabad' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'pune-real-estate-leads': [
    { label: 'Digital Marketing Agency Pune', path: '/digital-marketing-agency-pune' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'chennai-real-estate-leads': [
    { label: 'Digital Marketing Agency Chennai', path: '/digital-marketing-agency-chennai' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'kolkata-real-estate-leads': [
    { label: 'Digital Marketing Agency Kolkata', path: '/digital-marketing-agency-kolkata' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],
  'ahmedabad-real-estate-leads': [
    { label: 'Digital Marketing Agency Ahmedabad', path: '/digital-marketing-agency-ahmedabad' },
    { label: 'Real Estate Meta Ads (RERA Guide)', path: '/real-estate-meta-ads' },
  ],

  // Metro Agency Hub -> Matching Real Estate City Page
  'digital-marketing-agency-delhi-ncr': [
    { label: 'Delhi NCR Real Estate Leads', path: '/delhi-ncr-real-estate-leads' },
  ],
  'digital-marketing-agency-delhi': [
    { label: 'Delhi NCR Real Estate Leads', path: '/delhi-ncr-real-estate-leads' },
  ],
  'digital-marketing-agency-gurugram': [
    { label: 'Delhi NCR Real Estate Leads', path: '/delhi-ncr-real-estate-leads' },
  ],
  'digital-marketing-agency-noida': [
    { label: 'Delhi NCR Real Estate Leads', path: '/delhi-ncr-real-estate-leads' },
  ],
  'digital-marketing-agency-mumbai': [
    { label: 'Mumbai Real Estate Leads', path: '/mumbai-real-estate-leads' },
  ],
  'digital-marketing-agency-bangalore': [
    { label: 'Bengaluru Real Estate Leads', path: '/bangalore-real-estate-leads' },
  ],
  'digital-marketing-agency-hyderabad': [
    { label: 'Hyderabad Real Estate Leads', path: '/hyderabad-real-estate-leads' },
  ],
  'digital-marketing-agency-pune': [
    { label: 'Pune Real Estate Leads', path: '/pune-real-estate-leads' },
  ],
  'digital-marketing-agency-chennai': [
    { label: 'Chennai Real Estate Leads', path: '/chennai-real-estate-leads' },
  ],
  'digital-marketing-agency-kolkata': [
    { label: 'Kolkata Real Estate Leads', path: '/kolkata-real-estate-leads' },
  ],
  'digital-marketing-agency-ahmedabad': [
    { label: 'Ahmedabad Real Estate Leads', path: '/ahmedabad-real-estate-leads' },
  ],
};
