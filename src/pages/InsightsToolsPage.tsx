import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import BusinessGrowthTools from '../components/insights/BusinessGrowthTools';
import GrowthIntelligenceStrip from '../components/insights/GrowthIntelligenceStrip';
import { SITE_URL } from '../data/siteData';

export default function InsightsToolsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Business Growth Tools & Meta Ads Calculators — Supreme Metrix',
        url: `${SITE_URL}/insights/tools`,
        description:
          'Interactive Meta Ads performance, agency fee value, lead budget planning, and customer economics (LTV/CAC) calculators for Indian businesses.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          { '@type': 'ListItem', position: 3, name: 'Tools', item: `${SITE_URL}/insights/tools` },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Meta Ads & Growth Calculators India | Supreme Metrix"
        description="Free interactive calculators for CPL, CPQL, CAC, Meta Ads budget planning, agency fee value breakdowns, and customer LTV economics in INR."
        path="/insights/tools"
        schema={schema}
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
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
            <span className="font-bold text-[#1838E8]">Business Growth Tools</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Business Growth Tools</span>
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              Interactive Marketing &amp;{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                Economics Calculators.
              </span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              Model CPL, CPQL, CAC, agency fee ratios, lead budgets, and customer lifetime
              economics using your own business assumptions. All outputs are estimates for planning
              only—never guarantees.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <BusinessGrowthTools />

          <div className="mt-10 rounded-2xl border border-[#E5EAF2] bg-white p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="font-heading text-lg font-bold text-[#202431]">
                Want a strategist to review these numbers with you?
              </p>
              <p className="mt-1 text-sm text-[#596579]">
                Share your product price, city, and current conversion rate for an honest discussion.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-4 inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#1838E8] px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35] sm:mt-0 whitespace-nowrap"
            >
              <span>Talk to Supreme Metrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <GrowthIntelligenceStrip
        eyebrow="Understand the Math"
        heading="Guides behind these calculators."
        description="Read the full practical breakdowns explaining why each metric matters and where headline numbers can mislead."
        articleSlugs={[
          'cpl-vs-cpql-vs-cac',
          'why-agencies-charge-5000-vs-25000',
          '3x-roas-not-profitable',
          'customer-lifetime-value-vs-one-time-revenue',
        ]}
        surface="white"
      />
    </>
  );
}
