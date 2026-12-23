import { IMAGES } from './siteData';

export const PORTFOLIO_INDUSTRIES = [
  'All Industries',
  'Fashion & Lifestyle',
  'Real Estate & Infrastructure',
  'Weddings & Luxury Events',
  'Entertainment & Artist Management',
  'Kids & Family Experiences',
  'Health & Wellness',
  'FMCG & Consumer Brands',
  'E-commerce & D2C',
  'Event Production & Technology',
] as const;

export type PortfolioIndustry = (typeof PORTFOLIO_INDUSTRIES)[number];

export interface ClientPortfolioItem {
  id: string;
  indexNumber: string;
  name: string;
  monogram: string;
  industryLabel: string;
  filterCategories: Exclude<PortfolioIndustry, 'All Industries'>[];
  websiteUrl?: string;
  instagramUrl?: string;
  accentColor: string;
  surfaceTint: string;
  image: string;
  imageAlt: string;
  positioningSummary: string;
  brandFocus: string;
  marketContext: string;
}

export const ACTUAL_CLIENTS: ClientPortfolioItem[] = [
  {
    id: 'to-be-que',
    indexNumber: '01',
    name: 'TO BE QUE',
    monogram: 'TBQ',
    industryLabel: 'Fashion & Apparel / D2C E-commerce',
    filterCategories: ['Fashion & Lifestyle', 'E-commerce & D2C'],
    websiteUrl: 'https://tobeque.com/',
    instagramUrl: 'https://www.instagram.com/tobeque_official/',
    accentColor: '#FF6548',
    surfaceTint: '#FFF5F2',
    image: IMAGES.d2cProduct,
    imageAlt: 'Modern D2C fashion and lifestyle retail showcase representing TO BE QUE',
    positioningSummary:
      'Contemporary apparel and statement fashion label selling directly to style-conscious shoppers online.',
    brandFocus:
      'Visual merchandising, seasonal collection discovery, and direct-to-consumer shopping journeys.',
    marketContext: 'Online Apparel Storefront & Instagram Brand Community',
  },
  {
    id: 'live-artists-club',
    indexNumber: '02',
    name: 'Live Artists Club',
    monogram: 'LAC',
    industryLabel: 'Entertainment & Artist Management',
    filterCategories: ['Entertainment & Artist Management', 'Weddings & Luxury Events'],
    instagramUrl: 'https://www.instagram.com/liveartistsclub/',
    accentColor: '#8657E8',
    surfaceTint: '#F6F2FE',
    image: IMAGES.weddingVenue,
    imageAlt: 'Evening live performance atmosphere representing Live Artists Club',
    positioningSummary:
      'Curated live music, performer curation, and entertainment talent programming for weddings, social galas, and private events.',
    brandFocus:
      'Connecting event hosts, wedding planners, and corporate organizers with verified live performance talent.',
    marketContext: 'Live Performance Programming & Event Talent Bookings',
  },
  {
    id: 'dazzling-screens',
    indexNumber: '03',
    name: 'Dazzling Screens',
    monogram: 'DS',
    industryLabel: 'Event Production & LED Technology',
    filterCategories: ['Event Production & Technology', 'Entertainment & Artist Management'],
    websiteUrl: 'https://dazzlingscreens.com/',
    instagramUrl: 'https://www.instagram.com/dazzlingscreens/',
    accentColor: '#1838E8',
    surfaceTint: '#F2F5FF',
    image: IMAGES.privateTheatre,
    imageAlt: 'Bespoke screening and celebration experience representing Dazzling Screens',
    positioningSummary:
      'Bespoke private cinema rooms and high-impact screening experiences built for birthdays, proposals, anniversaries, and curated celebrations.',
    brandFocus:
      'Occasion-led celebration booking experiences supported by immersive visual staging and projection setup.',
    marketContext: 'Private Celebration Rooms & Visual Experience Venues',
  },
  {
    id: 'spiritual-melodies-by-ankit',
    indexNumber: '04',
    name: 'Spiritual Melodies by Ankit',
    monogram: 'SMA',
    industryLabel: 'Music & Wedding Entertainment',
    filterCategories: ['Weddings & Luxury Events', 'Entertainment & Artist Management'],
    instagramUrl: 'https://www.instagram.com/spiritual_melodies_by_ankit/',
    accentColor: '#FF6548',
    surfaceTint: '#FFF6F0',
    image: IMAGES.weddingVenue,
    imageAlt: 'Warm devotional and wedding celebration ambience representing Spiritual Melodies by Ankit',
    positioningSummary:
      'Devotional, Sufi, and soulful live musical performances tailored for sacred ceremonies, intimate gatherings, and destination weddings.',
    brandFocus:
      'Creating memorable acoustic atmosphere for families planning wedding rituals, bhajan evenings, and spiritual celebrations.',
    marketContext: 'Bespoke Live Devotional & Wedding Music Bookings',
  },
  {
    id: 'dream-weddings-by-tripn',
    indexNumber: '05',
    name: 'Dream Weddings by TRIPN',
    monogram: 'DWT',
    industryLabel: 'Luxury Weddings & Destination Events',
    filterCategories: ['Weddings & Luxury Events'],
    instagramUrl: 'https://www.instagram.com/dwtripn/',
    accentColor: '#1838E8',
    surfaceTint: '#F4F7FF',
    image: IMAGES.weddingVenue,
    imageAlt: 'Luxury floral wedding courtyard stage representing Dream Weddings by TRIPN',
    positioningSummary:
      'Full-service luxury wedding planning, spatial design, hospitality coordination, and destination celebration execution.',
    brandFocus:
      'Guiding families across multi-day Indian and destination weddings from venue curation to final guest hospitality.',
    marketContext: 'Luxury Wedding Design & Destination Planning',
  },
  {
    id: 'zigzagzoh',
    indexNumber: '06',
    name: 'ZigZagZoh',
    monogram: 'ZZZ',
    industryLabel: 'Kids Entertainment & Family Experiences',
    filterCategories: ['Kids & Family Experiences', 'Entertainment & Artist Management'],
    websiteUrl: 'https://www.zigzagzoh.com/',
    instagramUrl: 'https://www.instagram.com/zigzagzoh_india/',
    accentColor: '#699B24',
    surfaceTint: '#F5FBEC',
    image: IMAGES.privateTheatre,
    imageAlt: 'Family-friendly interactive venue lounge representing ZigZagZoh',
    positioningSummary:
      'Interactive indoor play zone, sensory activity space, and themed birthday party destination built for young children and families.',
    brandFocus:
      'Reaching parents looking for safe, engaging weekend play sessions and memorable kids birthday celebrations.',
    marketContext: 'Family Play Destinations & Kids Party Bookings',
  },
  {
    id: 'srt-wellbeing',
    indexNumber: '07',
    name: 'SRT Wellbeing',
    monogram: 'SRT',
    industryLabel: 'Health, Wellness & FMCG',
    filterCategories: ['Health & Wellness', 'FMCG & Consumer Brands', 'E-commerce & D2C'],
    websiteUrl: 'https://www.srtwellbeing.com/',
    accentColor: '#8657E8',
    surfaceTint: '#F6F2FE',
    image: IMAGES.d2cProduct,
    imageAlt: 'Natural wellness product formulation display representing SRT Wellbeing',
    positioningSummary:
      'Natural wellbeing brand focused on pure Himalayan wellness formulations including shilajit resin and honey sticks.',
    brandFocus:
      'Ingredient transparency, educational D2C storytelling, and building long-term consumer trust in daily vitality products.',
    marketContext: 'Online Wellness & Natural Nutrition Storefront',
  },
  {
    id: 'wsh-mouth',
    indexNumber: '08',
    name: 'WSH Mouth',
    monogram: 'WSH',
    industryLabel: 'Oral Care & Personal Care',
    filterCategories: ['Health & Wellness', 'FMCG & Consumer Brands', 'E-commerce & D2C'],
    websiteUrl: 'https://wshmouth.com/',
    accentColor: '#1838E8',
    surfaceTint: '#F2F6FF',
    image: IMAGES.d2cProduct,
    imageAlt: 'Minimalist personal care bottle aesthetic representing WSH Mouth',
    positioningSummary:
      'Modern oral care and personal hygiene consumer brand bringing clean-formulation oral care essentials to online shoppers.',
    brandFocus:
      'Educating urban consumers on modern oral hygiene ingredients while simplifying direct online trial and replenishment.',
    marketContext: 'D2C Oral Care & Consumer FMCG Storefront',
  },
  {
    id: 'swastik-entertainments',
    indexNumber: '09',
    name: 'Swastik Entertainments',
    monogram: 'SE',
    industryLabel: 'Events & Entertainment',
    filterCategories: ['Entertainment & Artist Management', 'Event Production & Technology'],
    instagramUrl: 'https://www.instagram.com/swastikentertainments/',
    accentColor: '#FF6548',
    surfaceTint: '#FFF5F2',
    image: IMAGES.weddingVenue,
    imageAlt: 'Live stage and social event atmosphere representing Swastik Entertainments',
    positioningSummary:
      'Events, live programming, and celebration entertainment management handling social galas, stage moments, and corporate gatherings.',
    brandFocus:
      'Seamless artist curation, stage orchestration, and high-energy event execution for celebratory audiences.',
    marketContext: 'Live Events, Stage Production & Entertainment Curation',
  },
  {
    id: 'safaid-sufi',
    indexNumber: '10',
    name: 'Safaid Sufi',
    monogram: 'SS',
    industryLabel: 'Sufi Music, Weddings & Live Entertainment',
    filterCategories: ['Weddings & Luxury Events', 'Entertainment & Artist Management'],
    instagramUrl: 'https://www.instagram.com/safaidsufiofficial/',
    accentColor: '#8657E8',
    surfaceTint: '#F6F2FE',
    image: IMAGES.weddingVenue,
    imageAlt: 'Live Sufi music and evening wedding celebration ambience representing Safaid Sufi',
    positioningSummary:
      'Live Sufi music, Bollywood melodies, and shayari performance act led by vocalist Akshat Rawal for weddings, private celebrations, and corporate events.',
    brandFocus:
      'Niche-targeted lead generation capturing qualified enquiries from wedding families, planners, and corporate event hosts across multiple countries.',
    marketContext: 'Niche Sufi & Wedding Bookings — Multi-Country Lead Generation',
  },
];

export interface RealEstateDeveloperItem {
  name: string;
  monogram: string;
  websiteUrl: string;
  primaryCorridors: string;
}

export const REAL_ESTATE_DEVELOPERS: RealEstateDeveloperItem[] = [
  { name: 'DLF', monogram: 'DLF', websiteUrl: 'https://www.dlf.in/', primaryCorridors: 'Gurugram · Delhi' },
  { name: 'Godrej Properties', monogram: 'GP', websiteUrl: 'https://www.godrejproperties.com/', primaryCorridors: 'Gurugram · Noida · Delhi' },
  { name: 'M3M India', monogram: 'M3M', websiteUrl: 'https://m3mindia.com/', primaryCorridors: 'Gurugram · Noida' },
  { name: 'Emaar India', monogram: 'EMR', websiteUrl: 'https://in.emaar.com/', primaryCorridors: 'Gurugram · NCR' },
  { name: 'ACE Group', monogram: 'ACE', websiteUrl: 'https://www.acegroupindia.com/', primaryCorridors: 'Noida · Greater Noida' },
  { name: 'Unity Group', monogram: 'UG', websiteUrl: 'https://www.unitygroup.in/', primaryCorridors: 'Central & West Delhi' },
  { name: 'ATS', monogram: 'ATS', websiteUrl: 'https://atsgreens.com/', primaryCorridors: 'Noida · Greater Noida · Gurugram' },
  { name: 'Signature Global', monogram: 'SG', websiteUrl: 'https://www.signatureglobal.in/', primaryCorridors: 'Gurugram · Sohna' },
  { name: 'Smartworld', monogram: 'SW', websiteUrl: 'https://www.smartworlddevelopers.com/', primaryCorridors: 'Gurugram · Golf Course Ext.' },
  { name: 'Max Estates', monogram: 'MAX', websiteUrl: 'https://www.maxestates.in/', primaryCorridors: 'Noida · Gurugram · Delhi' },
  { name: 'Sobha', monogram: 'SBH', websiteUrl: 'https://www.sobha.com/', primaryCorridors: 'Gurugram · NCR' },
  { name: 'Experion', monogram: 'EXP', websiteUrl: 'https://www.experion.co/', primaryCorridors: 'Gurugram · Noida' },
  { name: 'Elan Group', monogram: 'ELN', websiteUrl: 'https://www.elanlimited.com/', primaryCorridors: 'Gurugram · Dwarka Exp.' },
  { name: 'BPTP', monogram: 'BPTP', websiteUrl: 'https://www.bptpltd.com/', primaryCorridors: 'Faridabad · Gurugram' },
  { name: 'Adani Realty', monogram: 'ADN', websiteUrl: 'https://www.adanirealty.com/', primaryCorridors: 'Gurugram · NCR' },
  { name: 'Central Park', monogram: 'CP', websiteUrl: 'https://www.centralpark.in/', primaryCorridors: 'Gurugram · Sohna Road' },
  { name: 'Conscient', monogram: 'CNS', websiteUrl: 'https://www.conscient.in/', primaryCorridors: 'Gurugram · Noida' },
  { name: 'Bhutani Group', monogram: 'BHT', websiteUrl: 'https://www.bhutanigroup.com/', primaryCorridors: 'Noida · Greater Noida' },
];

export const REAL_ESTATE_PROJECT_FILTERS = [
  'All Projects',
  'Luxury Residential',
  'Premium Residential',
  'Commercial',
  'Retail & Mixed Use',
  'Delhi',
  'Gurugram',
  'Noida',
  'Greater Noida',
] as const;

export type RealEstateFilterOption = (typeof REAL_ESTATE_PROJECT_FILTERS)[number];

export interface RealEstateProjectShowcase {
  name: string;
  developer: string;
  city: 'Delhi' | 'Gurugram' | 'Noida' | 'Greater Noida';
  microMarket: string;
  category: 'Luxury Residential' | 'Premium Residential' | 'Commercial' | 'Retail & Mixed Use';
  officialUrl: string;
  accentColor: string;
  buyerBehaviorNote: string;
}

export const REAL_ESTATE_PROJECTS: RealEstateProjectShowcase[] = [
  {
    name: 'DLF The Camellias',
    developer: 'DLF',
    city: 'Gurugram',
    microMarket: 'Sector 42, Golf Course Road',
    category: 'Luxury Residential',
    officialUrl: 'https://thecamellias.dlf.in/',
    accentColor: '#1838E8',
    buyerBehaviorNote:
      'Ultra-luxury residences evaluated for golf-course frontage, club privacy, and institutional resale value.',
  },
  {
    name: 'Godrej Astra',
    developer: 'Godrej Properties',
    city: 'Gurugram',
    microMarket: 'Sector 54, Golf Course Road',
    category: 'Luxury Residential',
    officialUrl: 'https://www.godrejproperties.com/',
    accentColor: '#FF6548',
    buyerBehaviorNote:
      'Discerning families comparing Sector 54 connectivity, low-density living, and developer delivery track record.',
  },
  {
    name: 'M3M Golf Estate',
    developer: 'M3M India',
    city: 'Gurugram',
    microMarket: 'Sector 65, Golf Course Extension Road',
    category: 'Luxury Residential',
    officialUrl: 'https://m3mindia.com/',
    accentColor: '#8657E8',
    buyerBehaviorNote:
      'Large-format luxury apartments evaluated on golf-themed landscaping, club amenities, and ready neighbourhood infrastructure.',
  },
  {
    name: 'Emaar Amaris',
    developer: 'Emaar India',
    city: 'Gurugram',
    microMarket: 'Sector 62, Golf Course Extension Road',
    category: 'Premium Residential',
    officialUrl: 'https://in.emaar.com/',
    accentColor: '#1838E8',
    buyerBehaviorNote:
      'Upgrader end-users and NRI buyers evaluating floor efficiency, smart home specs, and Sector 62 social infrastructure.',
  },
  {
    name: 'ACE Divino',
    developer: 'ACE Group',
    city: 'Greater Noida',
    microMarket: 'Sector 1, Greater Noida West',
    category: 'Premium Residential',
    officialUrl: 'https://www.acegroupindia.com/',
    accentColor: '#699B24',
    buyerBehaviorNote:
      'NCR end-user families comparing 2BHK, 3BHK, and penthouse configurations alongside Noida Expressway access.',
  },
  {
    name: 'Unity The Amaryllis',
    developer: 'Unity Group',
    city: 'Delhi',
    microMarket: 'Karol Bagh, Central Delhi',
    category: 'Luxury Residential',
    officialUrl: 'https://theamaryllis.in/',
    accentColor: '#FF6548',
    buyerBehaviorNote:
      'Old & Central Delhi business families seeking gated high-rise security and central connectivity without leaving the city core.',
  },
  {
    name: 'Max Square',
    developer: 'Max Estates',
    city: 'Noida',
    microMarket: 'Sector 129, Noida-Greater Noida Expressway',
    category: 'Commercial',
    officialUrl: 'https://www.maxestates.in/',
    accentColor: '#1838E8',
    buyerBehaviorNote:
      'Corporate occupiers and Grade-A office teams comparing wellness-certified workspaces and expressway transit.',
  },
  {
    name: 'Bhutani Cyberthum',
    developer: 'Bhutani Group',
    city: 'Noida',
    microMarket: 'Sector 140A, Noida Expressway',
    category: 'Commercial',
    officialUrl: 'https://www.bhutanigroup.com/',
    accentColor: '#8657E8',
    buyerBehaviorNote:
      'Commercial investors evaluating Sector 140A office suites, high-street retail visibility, and highway catchment.',
  },
  {
    name: 'Elan Epic',
    developer: 'Elan Group',
    city: 'Gurugram',
    microMarket: 'Sector 70, Southern Peripheral Road',
    category: 'Retail & Mixed Use',
    officialUrl: 'https://www.elanlimited.com/',
    accentColor: '#FF6548',
    buyerBehaviorNote:
      'Retail brands and commercial buyers assessing SPR residential catchment, atrium visibility, and F&B footfall.',
  },
];
