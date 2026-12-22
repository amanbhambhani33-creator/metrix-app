import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import GrowthExperiencesNav from '../components/insights/GrowthExperiencesNav';
import {
  PERSPECTIVE_ESSAYS,
  PERSPECTIVE_RECURRING_LINE,
} from '../data/insights/experiences/perspective';
import { SITE_URL } from '../data/siteData';

export default function PerspectiveHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'The Supreme Metrix Perspective',
        url: `${SITE_URL}/insights/supreme-metrix-perspective`,
        description:
          'Direct, founder-led perspectives challenging conventional digital marketing myths around lead volume, agency fees, sales accountability, and customer understanding.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Supreme Metrix Perspective',
            item: `${SITE_URL}/insights/supreme-metrix-perspective`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="The Supreme Metrix Perspective | Editorial Series"
        description="Read 10 direct founder-led viewpoints challenging common marketing myths about lead counts, agency fees, bigger budgets, and sales alignment."
        path="/insights/supreme-metrix-perspective"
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
            <span className="font-bold text-[#1838E8]">Supreme Metrix Perspective</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
              <span>Founder-Led Editorial Voice</span>
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              The Supreme Metrix{' '}
              <span className="highlight-lime inline-block text-[#101D35]">Perspective.</span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              Straightforward, practical viewpoints on marketing realities—written plainly without
              generic motivation, exaggerated promises, or invented case studies.
            </p>
          </div>

          <div className="mt-8">
            <GrowthExperiencesNav activeSlug="supreme-metrix-perspective" />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-2xl bg-[#101D35] p-7 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
              Our Point of View
            </p>
            <p className="mt-3 max-w-4xl font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">
              &ldquo;{PERSPECTIVE_RECURRING_LINE}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PERSPECTIVE_ESSAYS.map((essay) => (
              <Link
                key={essay.slug}
                to={`/insights/supreme-metrix-perspective/${essay.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#596579]">
                    <span className="text-[#1838E8]">Perspective {essay.number}</span>
                    <span>{essay.readTimeMinutes} min read</span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                    {essay.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#596579]">{essay.excerpt}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAF2] pt-4 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  <span>Read Perspective</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#E5EAF2] bg-white p-8 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="font-heading text-xl font-extrabold text-[#101D35]">
                {PERSPECTIVE_RECURRING_LINE}
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#1838E8] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-white hover:bg-[#101D35] sm:mt-0 whitespace-nowrap"
            >
              <span>Let&apos;s Understand Your Business Before We Scale Your Marketing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
