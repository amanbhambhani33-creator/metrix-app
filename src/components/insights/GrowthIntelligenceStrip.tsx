import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  getArticleByOnlySlug,
  getArticlePath,
  INSIGHT_CATEGORY_MAP,
  type InsightArticle,
} from '../../data/insights';

interface GrowthIntelligenceStripProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  articleSlugs: string[];
  ctaLabel?: string;
  ctaPath?: string;
  secondaryLink?: { label: string; path: string };
  surface?: 'white' | 'tint';
  extraHighlights?: { label: string; detail: string }[];
}

export default function GrowthIntelligenceStrip({
  eyebrow = 'Growth Intelligence',
  heading = 'Practical thinking beyond ads and clicks.',
  description = 'Honest breakdowns of advertising economics, lead quality, agency pricing, and real business growth decisions for Indian founders.',
  articleSlugs,
  ctaLabel = 'Explore Growth Intelligence',
  ctaPath = '/insights',
  secondaryLink,
  surface = 'tint',
  extraHighlights,
}: GrowthIntelligenceStripProps) {
  const articles: InsightArticle[] = articleSlugs
    .map((slug) => getArticleByOnlySlug(slug))
    .filter((item): item is InsightArticle => Boolean(item));

  if (articles.length === 0) return null;

  return (
    <section
      className={`border-t border-[#E5EAF2] py-14 sm:py-20 ${
        surface === 'tint' ? 'bg-[#F5F8FC]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="type-h2 mt-2.5 text-[#202431]">{heading}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#596579] sm:text-base">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={ctaPath}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-[#202431] transition-colors hover:border-[#1838E8] hover:bg-[#1838E8] hover:text-white whitespace-nowrap"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondaryLink && (
              <Link
                to={secondaryLink.path}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold text-[#1838E8] hover:underline whitespace-nowrap"
              >
                <span>{secondaryLink.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {extraHighlights && extraHighlights.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {extraHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#E5EAF2] bg-white px-4 py-4"
              >
                <p className="font-heading text-sm font-bold text-[#101D35]">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#596579]">{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        <div
          className={`mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 ${
            articles.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          }`}
        >
          {articles.map((article) => {
            const category = INSIGHT_CATEGORY_MAP[article.category];
            return (
              <Link
                key={article.slug}
                to={getArticlePath(article)}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div>
                  <p
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: category?.accent || '#1838E8' }}
                  >
                    {category?.shortName}
                  </p>
                  <h3 className="mt-2.5 font-heading text-lg font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5EAF2] pt-3.5 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  <span>{article.readTimeMinutes} min read</span>
                  <span className="inline-flex items-center gap-1">
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
