export type InsightCategorySlug =
  | 'meta-ads'
  | 'agency-pricing'
  | 'lead-generation'
  | 'ad-creative'
  | 'business-growth'
  | 'founder-insights';

export interface InsightCategory {
  slug: InsightCategorySlug;
  name: string;
  shortName: string;
  accent: string;
  path: string;
  eyebrow: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  bannerQuote?: string;
  bannerSubtext?: string;
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  callout?: {
    label: string;
    text: string;
  };
}

export interface FormulaCard {
  label: string;
  formula: string;
  exampleTitle: string;
  exampleSteps: string[];
  note: string;
}

export interface CreativeBreakdownBlock {
  format: string;
  industry: string;
  objective: string;
  targetAudience: string;
  hook: string;
  problem: string;
  offer: string;
  visualHierarchy: string;
  copywriting: string;
  cta: string;
  testingOpportunities: string[];
  disclaimer: string;
}

export interface InsightChecklistBlock {
  title: string;
  intro: string;
  items: {
    number: string;
    question: string;
    whyItMatters: string;
  }[];
  closingNote: string;
}

export interface InsightArticle {
  slug: string;
  category: InsightCategorySlug;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  readTimeMinutes: number;
  featured?: boolean;
  publishedDate: string;
  updatedDate: string;
  author: 'Supreme Metrix';
  primaryServicePath: string;
  primaryServiceLabel: string;
  keyTakeaways: string[];
  highlightBanner?: {
    eyebrow: string;
    quote: string;
  };
  formulaCard?: FormulaCard;
  creativeBreakdown?: CreativeBreakdownBlock;
  checklist?: InsightChecklistBlock;
  sections: InsightSection[];
  relatedSlugs: string[];
  disclaimer?: string;
}
