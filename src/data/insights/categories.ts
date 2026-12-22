import type { InsightCategory } from './types';

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    slug: 'meta-ads',
    name: 'Meta Ads Intelligence',
    shortName: 'Meta Ads',
    accent: '#1838E8',
    path: '/insights/meta-ads',
    eyebrow: 'Pillar 01 · Meta Ads Intelligence',
    description:
      'Clear, practical explanations of how Meta auctions, learning phases, targeting, placements, Pixel, and Conversion API actually work for Indian businesses.',
    seoTitle: 'Meta Ads Intelligence & Guides | Supreme Metrix',
    seoDescription:
      'Practical Meta Ads guides covering Facebook and Instagram auctions, learning phase, Conversion API, Advantage+ targeting, and campaign diagnostics in India.',
    relatedServicePath: '/services/meta-ads',
    relatedServiceLabel: 'Explore Meta Ads Services',
  },
  {
    slug: 'agency-pricing',
    name: 'Agency Pricing & Economics',
    shortName: 'Agency Pricing',
    accent: '#101D35',
    path: '/insights/agency-pricing',
    eyebrow: 'Pillar 02 · Agency Pricing & Economics',
    description:
      'Understand what really separates a ₹5,000 fee from a ₹25,000 retainer, freelancer vs agency trade-offs, and how to separate ad spend from management costs.',
    seoTitle: 'Agency Pricing & Economics Guides | Supreme Metrix',
    seoDescription:
      'Honest breakdown of Meta Ads agency fees in India, freelancer vs agency trade-offs, retainers, deliverables, and ad spend versus management costs.',
    relatedServicePath: '/meta-ads-pricing',
    relatedServiceLabel: 'View Meta Ads Pricing Guide',
  },
  {
    slug: 'lead-generation',
    name: 'Lead Generation & CPL',
    shortName: 'Lead Gen & CPL',
    accent: '#FF6548',
    path: '/insights/lead-generation',
    eyebrow: 'Pillar 03 · Lead Generation & CPL',
    description:
      'Learn how to calculate CPL, CPQL, and CAC, why cheap leads often hurt sales teams, and how qualification forms and WhatsApp follow-up protect lead quality.',
    seoTitle: 'Lead Generation & CPL Guides India | Supreme Metrix',
    seoDescription:
      'Learn CPL, CPQL, and CAC formulas, why cheap leads waste sales time, landing pages vs instant forms, and real estate lead qualification across India.',
    relatedServicePath: '/services/lead-generation',
    relatedServiceLabel: 'Explore Lead Generation',
  },
  {
    slug: 'ad-creative',
    name: 'Creative Intelligence',
    shortName: 'Ad Creative',
    accent: '#8657E8',
    path: '/insights/ad-creative',
    eyebrow: 'Pillar 04 · Creative Intelligence',
    description:
      'Original Creative Breakdown analyses, hook structures, format choices, testing plans, and ad fatigue fixes designed to win attention from real buyers.',
    seoTitle: 'Ad Creative Strategy & Breakdowns | Supreme Metrix',
    seoDescription:
      'Explore original Meta Ads Creative Breakdowns, 3-second hook structures, Reels vs static testing plans, and practical ad fatigue solutions.',
    bannerQuote: 'Original Editorial Creative Breakdowns',
    bannerSubtext:
      'Each breakdown illustrates strategy principles using original hypothetical campaign examples—never third-party private ad accounts.',
    relatedServicePath: '/meta-ads-services',
    relatedServiceLabel: 'Explore Meta Ads Execution',
  },
  {
    slug: 'business-growth',
    name: 'Customer Economics & Business Growth',
    shortName: 'Business Growth',
    accent: '#1838E8',
    path: '/insights/business-growth',
    eyebrow: 'Pillar 05 · Customer Economics & Business Growth',
    description:
      'Move past vanity metrics like clicks and top-line ROAS. Examine contribution margin, customer lifetime value, payback windows, and long-term trust building.',
    seoTitle: 'Customer Economics & Growth Guides | Supreme Metrix',
    seoDescription:
      'Understand contribution margin vs ROAS, customer lifetime value, CAC payback periods, retention, and building lasting brand trust beyond ads.',
    relatedServicePath: '/services/crm-sales-automation',
    relatedServiceLabel: 'Explore CRM & Retention Systems',
  },
  {
    slug: 'founder-insights',
    name: 'Founder Insights & Market Reality',
    shortName: 'Founder Insights',
    accent: '#FF6548',
    path: '/insights/founder-insights',
    eyebrow: 'Pillar 06 · Founder Insights & Market Reality',
    description:
      'Plain-spoken perspectives on hiring agencies, speaking directly with execution teams, ad account ownership, and separating real accountability from sales promises.',
    seoTitle: 'Founder Insights & Agency Reality | Supreme Metrix',
    seoDescription:
      'Honest perspectives for Indian founders on hiring marketing agencies, questioning retainers, ad account ownership, and evaluating execution teams.',
    bannerQuote:
      "Before you hire an agency, don't just meet the person who wants your business. Meet the person who will be responsible for growing it.",
    bannerSubtext:
      'Good sales conversations help clarify goals. Meeting the campaign strategist helps verify execution thinking.',
    relatedServicePath: '/about',
    relatedServiceLabel: 'About Supreme Metrix',
  },
];

export const INSIGHT_CATEGORY_MAP = Object.fromEntries(
  INSIGHT_CATEGORIES.map((cat) => [cat.slug, cat])
) as Record<InsightCategory['slug'], InsightCategory>;
