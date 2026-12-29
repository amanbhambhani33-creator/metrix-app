import { INSIGHT_CATEGORIES, INSIGHT_CATEGORY_MAP } from './categories';
import { PRICING_AND_META_ARTICLES } from './articlesPricingAndMeta';
import { LEADS_AND_CREATIVE_ARTICLES } from './articlesLeadsAndCreative';
import { ECONOMICS_AND_FOUNDER_ARTICLES } from './articlesEconomicsAndFounder';
import { KNOWLEDGE_SYSTEM_ARTICLES } from './articlesKnowledgeSystem';
import { COMPLEX_QUERIES_2027_ARTICLES } from './articlesComplexQueries2027';
import type { InsightArticle, InsightCategory, InsightCategorySlug } from './types';

export * from './types';
export { INSIGHT_CATEGORIES, INSIGHT_CATEGORY_MAP };

export const INSIGHT_ARTICLES: InsightArticle[] = [
  ...PRICING_AND_META_ARTICLES,
  ...LEADS_AND_CREATIVE_ARTICLES,
  ...ECONOMICS_AND_FOUNDER_ARTICLES,
  ...KNOWLEDGE_SYSTEM_ARTICLES,
  ...COMPLEX_QUERIES_2027_ARTICLES,
];

export const EXISTING_COMPARISON_GUIDE = {
  title: 'Property Portals vs Facebook & Instagram Ads: Neutral Real Estate Guide',
  excerpt:
    'Our existing comprehensive comparison of shared property portals (99acres, Magicbricks) versus exclusive Meta Ads pipelines for Indian developers and brokers.',
  path: '/insights/property-portals-vs-facebook-instagram-ads',
  categoryLabel: 'Lead Generation & Real Estate',
  readTimeLabel: 'Existing Full Guide',
} as const;

export const GROWTH_TOOLS_META = [
  {
    id: 'meta-performance',
    title: 'Meta Ads Performance Calculator',
    shortDesc: 'Compute CPL, CPQL, CAC, and lead-to-customer conversion rate from your actual spend and sales numbers.',
    accent: '#1838E8',
  },
  {
    id: 'agency-fee-value',
    title: 'Agency Fee Value Calculator',
    shortDesc: 'Break down total monthly investment, fee-to-spend ratio, and included deliverables objectively.',
    accent: '#101D35',
  },
  {
    id: 'lead-budget-planner',
    title: 'Lead Generation Budget Planner',
    shortDesc: 'Estimate monthly ad budget and likely qualified lead volume using your assumed CPL and quality %.',
    accent: '#FF6548',
  },
  {
    id: 'customer-economics',
    title: 'Customer Economics Calculator',
    shortDesc: 'Inspect estimated lifetime revenue, contribution margin, net acquisition economics, and LTV:CAC ratio.',
    accent: '#8657E8',
  },
] as const;

export function getArticlesByCategory(category: InsightCategorySlug): InsightArticle[] {
  return INSIGHT_ARTICLES.filter((article) => article.category === category);
}

export function getCategoryBySlug(slug?: string): InsightCategory | undefined {
  if (!slug) return undefined;
  return INSIGHT_CATEGORY_MAP[slug as InsightCategorySlug];
}

export function getArticleBySlug(category?: string, slug?: string): InsightArticle | undefined {
  if (!category || !slug) return undefined;
  return INSIGHT_ARTICLES.find((a) => a.category === category && a.slug === slug);
}

export function getArticleByOnlySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlePath(article: InsightArticle): string {
  return `/insights/${article.category}/${article.slug}`;
}

export function getFeaturedInsights(limit = 6): InsightArticle[] {
  const orderedFlagships = [
    'why-agencies-charge-5000-vs-25000',
    '3x-roas-not-profitable',
    'before-hiring-marketing-agency-talk-to-strategist',
    'why-cheap-leads-are-expensive',
    'customer-lifetime-value-vs-one-time-revenue',
    'why-legacy-businesses-get-more-customers',
    'how-meta-ads-actually-work-for-businesses',
    'creative-breakdown-real-estate-site-visit-ad',
  ];
  const resolved = orderedFlagships
    .map((slug) => getArticleByOnlySlug(slug))
    .filter((a): a is InsightArticle => Boolean(a));
  return resolved.slice(0, limit);
}

export function getRelatedArticles(article: InsightArticle, limit = 3): InsightArticle[] {
  const explicit = article.relatedSlugs
    .map((slug) => getArticleByOnlySlug(slug))
    .filter((item): item is InsightArticle => Boolean(item && item.slug !== article.slug));
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const sameCat = INSIGHT_ARTICLES.filter(
    (item) =>
      item.category === article.category &&
      item.slug !== article.slug &&
      !explicit.some((e) => e.slug === item.slug)
  );
  return [...explicit, ...sameCat].slice(0, limit);
}
