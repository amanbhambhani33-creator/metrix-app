import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import GrowthExperiencesNav from '../components/insights/GrowthExperiencesNav';
import { INDUSTRY_PLAYBOOKS } from '../data/insights/experiences/industryPlaybooks';
import { SITE_URL } from '../data/siteData';

export default function IndustryPlaybooksPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Growth Playbooks for Different Industries — Supreme Metrix',
        url: `${SITE_URL}/insights/industry-growth-playbooks`,
        description:
          'Industry-specific marketing and Meta Ads playbooks for Real Estate, Ecommerce & D2C, Retail & Showrooms, and Events & Hospitality in India.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Industry Growth Playbooks',
            item: `${SITE_URL}/insights/industry-growth-playbooks`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Industry Growth Playbooks India | Supreme Metrix"
        description="Explore genuinely industry-specific Meta Ads and lead generation playbooks for Real Estate, Ecommerce & D2C, Retail & Showrooms, and Events."
        path="/insights/industry-growth-playbooks"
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
            <span className="font-bold text-[#101D35]">Industry Growth Playbooks</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Industry-Specific Growth Playbooks</span>
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              Growth Playbooks for{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                Different Industries.
              </span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              A real estate family evaluating a 3 BHK does not think like a D2C skincare shopper or
              a couple comparing wedding venues. Explore dedicated playbooks tailored to each
              buying journey.
            </p>
          </div>

          <div className="mt-8">
            <GrowthExperiencesNav activeSlug="industry-growth-playbooks" />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INDUSTRY_PLAYBOOKS.map((playbook) => (
              <Link
                key={playbook.slug}
                to={`/insights/industry-growth-playbooks/${playbook.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div
                  className="absolute inset-x-0 top-0 h-2"
                  style={{ backgroundColor: playbook.accent }}
                />
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: playbook.accent }}
                  >
                    {playbook.topics.length} Deep Topics · Full Journey Map
                  </p>
                  <h2 className="type-h2 mt-2.5 text-[#202431] group-hover:text-[#1838E8]">
                    {playbook.name}
                  </h2>
                  <p className="mt-2 font-heading text-base font-bold text-[#101D35]">
                    {playbook.headline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#596579]">{playbook.summary}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-[#E5EAF2] pt-4 text-xs font-medium text-[#202431]">
                    {playbook.topics.slice(0, 3).map((t) => (
                      <li key={t.title}>— {t.title}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E5EAF2] pt-4 text-sm font-bold text-[#101D35] group-hover:text-[#1838E8]">
                  <span>Open {playbook.shortName} Playbook</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#101D35] p-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-10">
            <div>
              <p className="font-heading text-xl font-extrabold text-white sm:text-2xl">
                Build an Industry-Specific Growth Strategy With Supreme Metrix.
              </p>
              <p className="mt-1.5 text-sm text-white/75">
                Talk directly with our team about your market, buyer profile, and sales journey.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a] sm:mt-0 whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
