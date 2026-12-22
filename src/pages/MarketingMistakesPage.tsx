import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import GrowthExperiencesNav from '../components/insights/GrowthExperiencesNav';
import { MARKETING_MISTAKES_ARTICLES } from '../data/insights/experiences/marketingMistakes';
import { SITE_URL } from '../data/siteData';

export default function MarketingMistakesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'The Cost of Marketing Mistakes — Supreme Metrix',
        url: `${SITE_URL}/insights/cost-of-marketing-mistakes`,
        description:
          'Ten avoidable digital marketing mistakes explained with clearly labelled illustrative Indian rupee calculations, business risks, and practical fixes.',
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
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="The Cost of Marketing Mistakes | Supreme Metrix"
        description="Explore 10 avoidable Meta Ads and lead generation mistakes with illustrative INR math, warning signs, and practical prevention steps."
        path="/insights/cost-of-marketing-mistakes"
        schema={schema}
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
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
            <span className="font-bold text-[#FF6548]">Cost of Marketing Mistakes</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548] sm:text-sm">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Editorial Series</span>
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              The Cost of{' '}
              <span className="highlight-lime inline-block text-[#101D35]">Marketing Mistakes.</span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              Ten common, avoidable decisions that quietly erode ad spend, waste sales capacity, and
              slow business growth—each explained with clearly labelled illustrative rupee math.
            </p>
          </div>

          <div className="mt-8">
            <GrowthExperiencesNav activeSlug="cost-of-marketing-mistakes" />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-2xl bg-[#101D35] p-7 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
              Key Series Perspective
            </p>
            <p className="mt-3 max-w-4xl font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">
              &ldquo;Sometimes the biggest marketing expense is not your advertising budget. It is
              the cost of making the wrong decisions.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MARKETING_MISTAKES_ARTICLES.map((item) => (
              <Link
                key={item.slug}
                to={`/insights/cost-of-marketing-mistakes/${item.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-[#FF6548]" />
                <div>
                  <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#FF6548]">
                    Mistake {item.number}
                  </span>
                  <h2 className="mt-2.5 font-heading text-xl font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">{item.excerpt}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAF2] pt-4 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  <span>See Illustrative Cost &amp; Fix</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#E5EAF2] bg-white p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-heading text-xl font-extrabold text-[#101D35]">
                Want to check if any of these mistakes exist in your campaigns?
              </p>
              <p className="mt-1.5 text-sm text-[#596579]">
                All examples in this series are illustrative educational scenarios, never fabricated
                client results.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#FF6548] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-white hover:bg-[#101D35] whitespace-nowrap"
            >
              <span>Review Your Marketing Strategy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
