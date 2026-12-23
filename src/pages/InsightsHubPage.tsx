import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Compass } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import RevealSection from '../components/RevealSection';
import BusinessGrowthTools from '../components/insights/BusinessGrowthTools';
import GrowthExperiencesNav from '../components/insights/GrowthExperiencesNav';
import { GROWTH_EXPERIENCES_NAV } from '../data/insights/experiences/testAndTimeline';
import {
  EXISTING_COMPARISON_GUIDE,
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  INSIGHT_CATEGORY_MAP,
  getArticlePath,
  getArticlesByCategory,
  getFeaturedInsights,
} from '../data/insights';
import { SITE_URL } from '../data/siteData';

export default function InsightsHubPage() {
  const featuredArticles = getFeaturedInsights(6);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Growth Intelligence — Supreme Metrix',
        url: `${SITE_URL}/insights`,
        description:
          'Beyond Ads. Beyond Clicks. Beyond Marketing Myths. Practical marketing knowledge, advertising insights, and business growth perspectives.',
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
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Growth Intelligence — Meta Ads & Economics | Supreme Metrix"
        description="Beyond Ads. Beyond Clicks. Beyond Marketing Myths. Explore practical Meta Ads guides, agency pricing economics, creative breakdowns, and growth calculators."
        path="/insights"
        schema={schema}
      />

      {/* Editorial Hero */}
      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">Growth Intelligence</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Growth Intelligence</span>
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">
                Beyond Ads. Beyond Clicks.{' '}
                <span className="highlight-lime inline-block text-[#101D35]">
                  Beyond Marketing Myths.
                </span>
              </h1>
              <p className="type-body mt-5 max-w-2xl text-[#596579]">
                Practical marketing knowledge, advertising insights and business growth perspectives
                to help you understand what actually drives customers and revenue.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href="#growth-tools"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#101D35] px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#1838E8] whitespace-nowrap"
              >
                <Calculator className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>Open Calculators</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#202431] transition-colors hover:bg-[#F5F8FC] whitespace-nowrap"
              >
                <span>Talk to Strategist</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E5EAF2] pt-6 sm:grid-cols-4">
            <div>
              <p className="font-heading text-2xl font-extrabold text-[#101D35]">6</p>
              <p className="text-xs font-medium text-[#596579]">Knowledge Categories</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-extrabold text-[#101D35]">
                {INSIGHT_ARTICLES.length + 1}
              </p>
              <p className="text-xs font-medium text-[#596579]">Practical Guides &amp; Breakdowns</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-extrabold text-[#101D35]">4</p>
              <p className="text-xs font-medium text-[#596579]">Interactive Calculators</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-extrabold text-[#101D35]">India</p>
              <p className="text-xs font-medium text-[#596579]">Real Market &amp; INR Context</p>
            </div>
          </div>

          <div className="mt-8">
            <GrowthExperiencesNav />
          </div>
        </div>
      </section>

      {/* Five New Growth Intelligence Experiences */}
      <RevealSection className="border-b border-[#E5EAF2] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
              Featured Experiences
            </p>
            <h2 className="type-h2 mt-2 text-[#202431]">
              Interactive tools, blueprints &amp; editorial series.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {GROWTH_EXPERIENCES_NAV.map((exp, idx) => (
              <Link
                key={exp.slug}
                to={exp.path}
                data-reveal
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431] hover:bg-white"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: exp.accent }}
                />
                <div>
                  <span
                    className="font-heading text-xs font-extrabold tabular-nums"
                    style={{ color: exp.accent }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                    {exp.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#596579]">{exp.shortDesc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  <span>Open</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {/* Additive Meta Ads Updates & 8 Topic Collections Strip */}
          <div className="mt-10 rounded-2xl border border-[#C7D6FF] bg-[#F4F7FF] p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                  Live Editorial Tracker · 8 Curated Collections
                </p>
                <h3 className="mt-1 font-heading text-xl font-extrabold text-[#202431]">
                  Meta Ads Updates &amp; Policy Intelligence
                </h3>
                <p className="mt-1 text-sm text-[#596579]">
                  Verified Meta Ads Manager, Advantage+, WhatsApp, CAPI, and Indian ASCI updates—reviewed before publishing.
                </p>
              </div>
              <Link
                to="/meta-ads-updates"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#1838E8] px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
              >
                <span>Open Updates Centre</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#D9E4FF] pt-4 text-xs font-bold">
              {[
                ['Meta Ads Intelligence', '/insights/meta-ads'],
                ['Lead Gen Economics', '/insights/lead-generation'],
                ['TOFU, MOFU & BOFU', '/insights/meta-ads/full-funnel-meta-ads-tofu-mofu-bofu-india'],
                ['Influencer Marketing', '/insights/business-growth/influencer-marketing-guide-india'],
                ['Real Estate Growth', '/insights/industry-growth-playbooks/real-estate'],
                ['Agency–Client Partnership', '/insights/founder-insights/agency-client-responsibility-matrix-and-operating-framework'],
                ['Supreme Metrix Perspective', '/insights/supreme-metrix-perspective'],
                ['Meta Ads Updates', '/meta-ads-updates'],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  to={href}
                  className="rounded-full border border-[#C7D6FF] bg-white px-3.5 py-1.5 text-[#101D35] transition-colors hover:border-[#1838E8] hover:text-[#1838E8]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 6 Categories */}
      <RevealSection className="bg-[#F5F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              Knowledge Architecture
            </p>
            <h2 className="type-h2 mt-2.5 text-[#202431]">Six pillars of practical growth.</h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHT_CATEGORIES.map((category, idx) => {
              const count = getArticlesByCategory(category.slug).length;
              return (
                <Link
                  key={category.slug}
                  to={category.path}
                  data-reveal
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ backgroundColor: category.accent }}
                  />
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-[#596579]">
                      <span style={{ color: category.accent }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{count} Articles</span>
                    </div>
                    <h3 className="type-h3 mt-3 text-[#202431] group-hover:text-[#1838E8]">
                      {category.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAF2] pt-4 text-sm font-bold text-[#101D35] group-hover:text-[#1838E8]">
                    <span>Browse {category.shortName}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Essential Flagship Reads */}
      <RevealSection className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end" data-reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
                Start Here
              </p>
              <h2 className="type-h2 mt-2 text-[#202431]">Flagship reads for business owners.</h2>
            </div>
            <Link
              to="/insights/founder-insights"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
            >
              <span>Read Founder Perspectives</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => {
              const cat = INSIGHT_CATEGORY_MAP[article.category];
              return (
                <Link
                  key={article.slug}
                  to={getArticlePath(article)}
                  data-reveal
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431] hover:bg-white"
                >
                  <div>
                    <p
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: cat?.accent || '#1838E8' }}
                    >
                      {cat?.name}
                    </p>
                    <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF2] pt-4 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                    <span>{article.readTimeMinutes} min read</span>
                    <span className="inline-flex items-center gap-1">
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Preserved Existing Real Estate Comparison Guide Card */}
          <div
            data-reveal
            className="mt-10 rounded-2xl border border-[#E5EAF2] bg-[#101D35] p-7 text-white sm:p-9"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  {EXISTING_COMPARISON_GUIDE.categoryLabel} · {EXISTING_COMPARISON_GUIDE.readTimeLabel}
                </p>
                <h3 className="mt-2 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  {EXISTING_COMPARISON_GUIDE.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {EXISTING_COMPARISON_GUIDE.excerpt}
                </p>
              </div>
              <Link
                to={EXISTING_COMPARISON_GUIDE.path}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a] whitespace-nowrap"
              >
                <span>Read Comparison</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Interactive Business Growth Tools */}
      <section id="growth-tools" className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                Business Growth Tools
              </p>
              <h2 className="type-h2 mt-2 text-[#202431]">
                Run the real numbers before you spend.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#596579] sm:text-base">
                Four interactive planning calculators built around realistic Indian rupee inputs.
              </p>
            </div>
            <Link
              to="/insights/tools"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline whitespace-nowrap"
            >
              <span>Dedicated Tools Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <BusinessGrowthTools compact />
        </div>
      </section>
    </>
  );
}
