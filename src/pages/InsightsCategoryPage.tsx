import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import RevealSection from '../components/RevealSection';
import {
  INSIGHT_CATEGORIES,
  getArticlePath,
  getArticlesByCategory,
  getCategoryBySlug,
} from '../data/insights';
import { SITE_URL } from '../data/siteData';

export default function InsightsCategoryPage() {
  const { category: categorySlug } = useParams<{ category: string }>();
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return <Navigate to="/insights" replace />;
  }

  const articles = getArticlesByCategory(category.slug);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${category.name} — Growth Intelligence`,
        url: `${SITE_URL}${category.path}`,
        description: category.seoDescription,
        publisher: {
          '@type': 'Organization',
          name: 'Supreme Metrix',
          url: SITE_URL,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          { '@type': 'ListItem', position: 3, name: category.name, item: `${SITE_URL}${category.path}` },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={category.seoTitle}
        description={category.seoDescription}
        path={category.path}
        schema={schema}
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights" className="hover:text-[#1838E8]">
              Growth Intelligence
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold" style={{ color: category.accent }}>
              {category.name}
            </span>
          </nav>

          <div className="max-w-3xl">
            <p
              className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
              style={{ color: category.accent }}
            >
              {category.eyebrow}
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">{category.name}</h1>
            <p className="type-body mt-4 text-[#596579]">{category.description}</p>
          </div>

          {/* Category Quick Navigation */}
          <div className="mt-8 flex flex-wrap gap-2">
            <Link
              to="/insights"
              className="inline-flex min-h-[40px] items-center rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-4 py-1.5 text-xs font-semibold text-[#202431] hover:border-[#202431]"
            >
              All Topics
            </Link>
            {INSIGHT_CATEGORIES.map((cat) => {
              const active = cat.slug === category.slug;
              return (
                <Link
                  key={cat.slug}
                  to={cat.path}
                  className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#101D35] bg-[#101D35] text-white'
                      : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                  }`}
                >
                  {cat.shortName}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <RevealSection className="bg-[#F5F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          {category.bannerQuote && (
            <div
              data-reveal
              className="mb-10 rounded-2xl bg-[#101D35] p-7 text-white sm:p-10"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                {category.slug === 'founder-insights'
                  ? 'Core Agency Transparency Perspective'
                  : 'Editorial Series Note'}
              </p>
              <p className="mt-3 max-w-4xl font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">
                &ldquo;{category.bannerQuote}&rdquo;
              </p>
              {category.bannerSubtext && (
                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-white/75">
                  {category.bannerSubtext}
                </p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, idx) => (
              <Link
                key={article.slug}
                to={getArticlePath(article)}
                data-reveal
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: category.accent }}
                />
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#596579]">
                    <span className="font-heading font-extrabold tabular-nums" style={{ color: category.accent }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{article.readTimeMinutes} min read</span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAF2] pt-4 text-sm font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          {/* Contextual Service & Tools Footer */}
          <div
            data-reveal
            className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1838E8]">
                Related Capability
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-[#202431]">
                Apply these principles with Supreme Metrix.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                See how our team structures campaigns, creatives, tracking, and CRM follow-ups
                around real buyer economics.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={category.relatedServicePath}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1838E8] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
                >
                  <span>{category.relatedServiceLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#202431] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#202431] hover:bg-[#F5F8FC]"
                >
                  <span>Discuss Your Business</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Tools</span>
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-[#202431]">
                Run your own campaign math.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                Calculate CPL, CPQL, CAC, agency fee-to-spend breakdown, lead budget estimates, and
                customer LTV economics using our free INR tools.
              </p>
              <Link
                to="/insights/tools"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#202431] bg-[#F5F8FC] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#101D35] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Open Business Growth Tools</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
