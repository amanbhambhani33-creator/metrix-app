import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import { MARKETING_MISTAKES_ARTICLES } from '../data/insights/experiences/marketingMistakes';
import { SITE_URL } from '../data/siteData';

export default function MarketingMistakeArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = MARKETING_MISTAKES_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/insights/cost-of-marketing-mistakes" replace />;
  }

  const canonicalPath = `/insights/cost-of-marketing-mistakes/${article.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const others = MARKETING_MISTAKES_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: 'en-IN',
        image: `${SITE_URL}/assets/aistudio/Supreme_Metrix_Neon_Brand_Identity_734e8ff7.png`,
        datePublished: '2026-12-22',
        dateModified: '2026-12-22',
        author: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        articleSection: 'The Cost of Marketing Mistakes',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Cost of Marketing Mistakes',
            item: `${SITE_URL}/insights/cost-of-marketing-mistakes`,
          },
          { '@type': 'ListItem', position: 4, name: article.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={article.seoTitle}
        description={article.seoDescription}
        path={canonicalPath}
        schema={schema}
      />

      <article className="bg-white">
        <header className="border-b border-[#E5EAF2] pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="mx-auto max-w-[920px] px-5 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
            >
              <Link to="/" className="hover:text-[#1838E8]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/insights" className="hover:text-[#1838E8]">
                Growth Intelligence
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to="/insights/cost-of-marketing-mistakes"
                className="font-semibold text-[#FF6548] hover:underline"
              >
                Marketing Mistakes
              </Link>
            </nav>

            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
              The Cost of Marketing Mistakes · #{article.number}
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">{article.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-[#596579] sm:text-lg">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[920px] space-y-10 px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* 1. The Business Mistake */}
          <section className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
              The Business Mistake
            </p>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-[#101D35]">
              {article.mistakeSummary}
            </p>
          </section>

          {/* 2. Why Businesses Make It */}
          <section>
            <h2 className="type-h2 text-[#202431]">Why businesses make this mistake</h2>
            <ul className="mt-4 space-y-2.5">
              {article.whyItHappens.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#202431]/90">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6548]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Illustrative Financial Example */}
          <section className="overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white">
            <div className="bg-[#101D35] px-6 py-4 text-white sm:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                {article.illustrativeExample.heading}
              </p>
              <p className="mt-1 text-xs text-white/70">
                Hypothetical calculation for educational understanding — not a verified client loss.
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <ul className="space-y-2.5">
                {article.illustrativeExample.lines.map((line) => (
                  <li key={line} className="rounded-lg bg-[#F5F8FC] px-4 py-3 text-sm font-medium text-[#202431]">
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-[#101D35]">
                {article.illustrativeExample.bottomLine}
              </p>
            </div>
          </section>

          {/* 4. Actual Business Risk */}
          <section className="rounded-xl border-l-4 border-[#FF6548] bg-[#F5F8FC] p-6">
            <h2 className="font-heading text-lg font-bold text-[#202431]">
              The actual business risk
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#202431]/90">
              {article.actualBusinessRisk}
            </p>
          </section>

          {/* 5. How to Identify It */}
          <section>
            <h2 className="type-h2 text-[#202431]">How to identify the problem early</h2>
            <ul className="mt-4 space-y-2.5">
              {article.howToIdentify.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#202431]/90">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1838E8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. How to Prevent or Improve It */}
          <section className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8">
            <h2 className="type-h2 text-[#202431]">How to prevent or fix it</h2>
            <ul className="mt-4 space-y-3">
              {article.howToPrevent.map((step) => (
                <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#202431]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Message & CTA */}
          <div className="rounded-2xl bg-[#101D35] p-7 text-white sm:p-9">
            <p className="font-heading text-lg font-extrabold leading-snug text-white sm:text-xl">
              &ldquo;Sometimes the biggest marketing expense is not your advertising budget. It is
              the cost of making the wrong decisions.&rdquo;
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Review Your Marketing Strategy</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={article.relatedServicePath}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>{article.relatedServiceLabel}</span>
              </Link>
            </div>
          </div>

          <Link
            to="/insights/cost-of-marketing-mistakes"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All 10 Marketing Mistakes</span>
          </Link>
        </div>
      </article>

      <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <h2 className="type-h2 text-[#202431]">More costly mistakes to avoid</h2>
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {others.map((rel) => (
              <Link
                key={rel.slug}
                to={`/insights/cost-of-marketing-mistakes/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 hover:border-[#202431]"
              >
                <div>
                  <span className="text-xs font-bold text-[#FF6548]">Mistake {rel.number}</span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#202431] group-hover:text-[#1838E8]">
                    {rel.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  Read Breakdown <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
