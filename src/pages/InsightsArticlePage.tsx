import { lazy, Suspense } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calculator, Check, MessageCircle } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import {
  getArticleBySlug,
  getArticlePath,
  getCategoryBySlug,
  getRelatedArticles,
  INSIGHT_CATEGORY_MAP,
} from '../data/insights';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

const YouTubeVideosSection = lazy(() => import('../components/YouTubeVideosSection'));

export default function InsightsArticlePage() {
  const { category: categorySlug, slug } = useParams<{ category: string; slug: string }>();
  const category = getCategoryBySlug(categorySlug);
  const article = getArticleBySlug(categorySlug, slug);

  if (!category || !article) {
    if (category) {
      return <Navigate to={category.path} replace />;
    }
    return <Navigate to="/insights" replace />;
  }

  const canonicalPath = getArticlePath(article);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const relatedArticles = getRelatedArticles(article, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        mainEntityOfPage: canonicalUrl,
        url: canonicalUrl,
        inLanguage: 'en-IN',
        image: `${SITE_URL}/assets/og-supreme-metrix.jpg`,
        datePublished: article.publishedDate,
        dateModified: article.updatedDate,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        articleSection: category.name,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          { '@type': 'ListItem', position: 3, name: category.name, item: `${SITE_URL}${category.path}` },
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
        publishedTime={article.publishedDate}
        modifiedTime={article.updatedDate}
      />

      {/* Article Header */}
      <article className="bg-white">
        <header className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="mx-auto max-w-[920px] px-5 sm:px-6 lg:px-8">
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
              <Link
                to={category.path}
                className="font-semibold hover:underline"
                style={{ color: category.accent }}
              >
                {category.shortName}
              </Link>
            </nav>

            <p
              className="text-xs font-bold uppercase tracking-[0.14em]"
              style={{ color: category.accent }}
            >
              {category.name}
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">{article.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-[#596579] sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5EAF2] pt-4 text-xs font-medium text-[#596579]">
              <span>
                By <strong className="text-[#101D35]">{article.author}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.readTimeMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>
                Updated <time dateTime={article.updatedDate}>{article.updatedDate}</time>
              </span>
            </div>
          </div>
        </header>

        {/* Main Editorial Body */}
        <div className="mx-auto max-w-[920px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Key Takeaways */}
          <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
              Key Takeaways
            </p>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#202431]">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0"
                    style={{ color: category.accent }}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Highlight Quote Banner (Flagships) */}
          {article.highlightBanner && (
            <div className="mt-10 rounded-2xl bg-[#101D35] p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                {article.highlightBanner.eyebrow}
              </p>
              <p className="mt-3 font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">
                &ldquo;{article.highlightBanner.quote}&rdquo;
              </p>
            </div>
          )}

          {/* Formula Card (CPL/CPQL/CAC, 3x ROAS, LTV) */}
          {article.formulaCard && (
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white">
              <div className="bg-[#101D35] px-6 py-5 text-white sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  {article.formulaCard.label}
                </p>
                <p className="mt-2 font-heading text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  {article.formulaCard.formula}
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm font-bold text-[#202431]">
                  {article.formulaCard.exampleTitle}
                </p>
                <ul className="mt-3 space-y-2">
                  {article.formulaCard.exampleSteps.map((step) => (
                    <li
                      key={step}
                      className="rounded-lg bg-[#F5F8FC] px-4 py-2.5 text-sm font-medium text-[#202431]"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-[#596579]">
                  {article.formulaCard.note}
                </p>
              </div>
            </div>
          )}

          {/* Creative Breakdown Framework Card */}
          {article.creativeBreakdown && (
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white">
              <div className="border-b border-[#E5EAF2] bg-[#F5F8FC] px-6 py-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8]">
                  Original Creative Breakdown Analysis
                </p>
                <div className="mt-2 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block font-bold uppercase text-[#596579]">Format</span>
                    <span className="mt-0.5 block font-semibold text-[#101D35]">
                      {article.creativeBreakdown.format}
                    </span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase text-[#596579]">Industry Context</span>
                    <span className="mt-0.5 block font-semibold text-[#101D35]">
                      {article.creativeBreakdown.industry}
                    </span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase text-[#596579]">Objective</span>
                    <span className="mt-0.5 block font-semibold text-[#101D35]">
                      {article.creativeBreakdown.objective}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 sm:p-8">
                <BreakdownItem label="Target Audience" text={article.creativeBreakdown.targetAudience} />
                <BreakdownItem label="Opening Hook" text={article.creativeBreakdown.hook} />
                <BreakdownItem label="Core Problem" text={article.creativeBreakdown.problem} />
                <BreakdownItem label="Offer Framing" text={article.creativeBreakdown.offer} />
                <BreakdownItem label="Visual Hierarchy" text={article.creativeBreakdown.visualHierarchy} />
                <BreakdownItem label="Copywriting Structure" text={article.creativeBreakdown.copywriting} />
              </div>

              <div className="border-t border-[#E5EAF2] bg-[#F5F8FC]/60 px-6 py-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#202431]">
                  Call to Action (CTA)
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#101D35]">
                  {article.creativeBreakdown.cta}
                </p>

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#8657E8]">
                  Testing Opportunities
                </p>
                <ul className="mt-2 space-y-2">
                  {article.creativeBreakdown.testingOpportunities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#202431]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8657E8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-[#E5EAF2] pt-3 text-[11px] leading-relaxed text-[#596579]">
                  {article.creativeBreakdown.disclaimer}
                </p>
              </div>
            </div>
          )}

          {/* Prose Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="type-h2 text-[#202431]">{section.heading}</h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-[15px] leading-relaxed text-[#202431]/90 sm:text-base">
                      {p}
                    </p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 pl-1">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-[#202431]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: category.accent }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E5EAF2]">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                      {section.table.caption && (
                        <caption className="border-b border-[#E5EAF2] bg-[#F5F8FC] px-4 py-3 text-left text-xs font-semibold text-[#596579]">
                          {section.table.caption}
                        </caption>
                      )}
                      <thead className="bg-[#101D35] text-white">
                        <tr>
                          {section.table.headers.map((head) => (
                            <th key={head} className="px-4 py-3 font-heading text-xs font-bold uppercase tracking-wider">
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5EAF2] bg-white">
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, idx) => (
                              <td
                                key={`${row[0]}-${idx}`}
                                className={`px-4 py-3.5 align-top leading-relaxed ${
                                  idx === 0 ? 'font-semibold text-[#101D35]' : 'text-[#596579]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <div className="mt-5 rounded-xl border-l-4 border-[#1838E8] bg-[#F5F8FC] p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1838E8]">
                      {section.callout.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#202431]">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* 5-Question Agency Checklist Block (Founder Flagship) */}
          {article.checklist && (
            <section className="mt-12 rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
                Practical Interview Checklist
              </p>
              <h2 className="type-h3 mt-2 text-[#202431]">{article.checklist.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#596579]">
                {article.checklist.intro}
              </p>
              <div className="mt-6 space-y-4">
                {article.checklist.items.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-xl border border-[#E5EAF2] bg-white p-5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-heading text-base font-extrabold tabular-nums text-[#FF6548]">
                        {item.number}.
                      </span>
                      <div>
                        <p className="font-heading text-base font-bold text-[#101D35]">
                          {item.question}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                          {item.whyItMatters}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[#596579]">
                {article.checklist.closingNote}
              </p>
            </section>
          )}

          {/* Recurring Reminder for Founder Insights */}
          {article.category === 'founder-insights' && !article.highlightBanner && (
            <div className="mt-10 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-5">
              <p className="font-heading text-sm font-bold text-[#101D35]">
                &ldquo;Before you hire an agency, don&apos;t just meet the person who wants your
                business. Meet the person who will be responsible for growing it.&rdquo;
              </p>
            </div>
          )}

          {/* Article Disclaimer */}
          {article.disclaimer && (
            <p className="mt-8 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 px-5 py-3.5 text-xs leading-relaxed text-[#596579]">
              <strong className="text-[#202431]">Note: </strong>
              {article.disclaimer}
            </p>
          )}

          {/* Subtle Contextual Action Strip */}
          <div className="mt-12 rounded-2xl bg-[#101D35] p-7 text-white sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
              Next Practical Step
            </p>
            <h2 className="mt-2 font-heading text-xl font-extrabold text-white sm:text-2xl">
              Explore the service or run your numbers directly.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
              No sales pressure—speak straight with our team about your market, budget, and
              realistic expectations, or model scenarios using our calculators.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={article.primaryServicePath}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>{article.primaryServiceLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/insights/tools"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
              >
                <Calculator className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>Growth Tools</span>
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hello Supreme Metrix, I read "${article.title}" and would like to discuss my campaigns.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to={category.path}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {category.name}</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Reading */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-14 sm:py-16">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
              Continue Reading
            </p>
            <h2 className="type-h2 mt-2 text-[#202431]">Related Growth Intelligence articles.</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((rel) => {
                const relCat = INSIGHT_CATEGORY_MAP[rel.category];
                return (
                  <Link
                    key={rel.slug}
                    to={getArticlePath(rel)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
                  >
                    <div>
                      <p
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: relCat?.accent || '#1838E8' }}
                      >
                        {relCat?.shortName}
                      </p>
                      <h3 className="mt-2.5 font-heading text-lg font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                        {rel.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#596579]">{rel.excerpt}</p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1 border-t border-[#E5EAF2] pt-3.5 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Suspense fallback={null}>
        <YouTubeVideosSection
          topic={article.title}
          keywords={[category.name, article.slug.replace(/-/g, ' '), article.excerpt]}
          limit={3}
          compact
          surface={relatedArticles.length > 0 ? 'white' : 'tint'}
        />
      </Suspense>
    </>
  );
}

function BreakdownItem({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#8657E8]">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#202431]">{text}</p>
    </div>
  );
}
