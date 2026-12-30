import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MessageCircle, Search, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import {
  SOLUTIONS_DIRECTORY,
  TOTAL_DIRECTORY_PHRASES,
} from '../data/solutionsDirectoryData';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

export default function SolutionsDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState<string>(initialQuery);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOLUTIONS_DIRECTORY.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => ({
        ...cat,
        items: q
          ? cat.items.filter(
              (it) =>
                it.phrase.toLowerCase().includes(q) ||
                it.path.toLowerCase().includes(q) ||
                cat.label.toLowerCase().includes(q)
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, query]);

  const matchCount = filteredCategories.reduce((sum, c) => sum + c.items.length, 0);
  const canonicalUrl = `${SITE_URL}/solutions-directory`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        name: 'Supreme Metrix Solutions & Topics Directory (500+ Search Topics)',
        description:
          'Complete searchable index of Supreme Metrix Meta Ads, Facebook & Instagram Ads, lead generation, real estate, wedding, event, D2C, B2B, CRM, and Indian city solutions.',
        url: canonicalUrl,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Solutions Directory',
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Supreme Metrix Service & Knowledge Categories',
        numberOfItems: SOLUTIONS_DIRECTORY.length,
        itemListElement: SOLUTIONS_DIRECTORY.map((cat, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: cat.label,
          url: `${canonicalUrl}#${cat.id}`,
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Solutions & Search Topics Directory | Supreme Metrix India"
        description="Search 500+ Supreme Metrix solutions, Meta Ads topics, lead generation services, Indian cities, industry verticals, tracking guides, and pricing resources in one clean index."
        path="/solutions-directory"
        schema={schema}
        publishedTime="2026-12-30"
        modifiedTime="2026-12-30"
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">Solutions Directory</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#FF6548] sm:text-sm">
              Supreme Metrix Complete Index · {TOTAL_DIRECTORY_PHRASES} Mapped Topics
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="SOLUTIONS &amp; TOPICS"
                speedMs={20}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">DIRECTORY.</span>
            </h1>
            <p className="type-body mt-4 max-w-3xl text-[#596579]">
              Browse every service, industry vertical, Indian city market, tracking setup, pricing
              comparison, and practical guide published by{' '}
              <strong className="font-semibold text-[#101D35]">Supreme Metrix</strong> (spelled
              M-E-T-R-I-X, suprememetrix.com). Search any topic below to jump straight to the exact
              resource you need.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-lg">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#596579]"
                aria-hidden="true"
              />
              <input
                id="solutions-directory-search"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search e.g. Gurugram real estate, Sufi band, gym ads, CAPI, pricing..."
                aria-label="Search Supreme Metrix solutions and topics"
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-[#F5F8FC] pl-11 pr-10 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:border-[#1838E8] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#596579] hover:text-[#101D35]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <Link
                to="/meta-ads-glossary-india"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Meta Ads Glossary</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>All Services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter solutions by category"
            className="mt-6 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'border-[#1838E8] bg-[#1838E8] text-white'
                  : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
              }`}
            >
              All Topics ({TOTAL_DIRECTORY_PHRASES})
            </button>
            {SOLUTIONS_DIRECTORY.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'border-[#1838E8] bg-[#1838E8] text-white'
                    : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                }`}
              >
                {cat.label} ({cat.items.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-xs font-semibold uppercase tracking-wider text-[#596579]">
            Showing {matchCount} topic{matchCount === 1 ? '' : 's'} across{' '}
            {filteredCategories.length} categor{filteredCategories.length === 1 ? 'y' : 'ies'} ·
            Updated <time dateTime="2026-12-30">2026-12-30</time>
          </p>

          <div className="space-y-8">
            {filteredCategories.map((cat) => (
              <section
                key={cat.id}
                id={cat.id}
                className="scroll-mt-24 rounded-3xl border border-[#E5EAF2] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5EAF2] pb-4">
                  <div>
                    <h2 className="font-heading text-xl font-extrabold text-[#101D35] sm:text-2xl">
                      {cat.label}
                    </h2>
                    <p className="mt-1 text-sm text-[#596579]">{cat.summary}</p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1838E8]">
                    {cat.items.length} topics
                  </span>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.items.map((item) => (
                    <li key={`${cat.id}-${item.phrase}`}>
                      <Link
                        to={item.path}
                        className="group flex items-center justify-between gap-2 rounded-xl border border-transparent px-3 py-2 text-sm font-medium text-[#202431] transition-colors hover:border-[#1838E8]/25 hover:bg-[#F5F8FC] hover:text-[#1838E8]"
                      >
                        <span className="truncate">{item.phrase}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#596579]/50 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1838E8]"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {matchCount === 0 && (
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="text-base font-bold text-[#101D35]">
                No topics matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleQueryChange('');
                  setSelectedCategory('all');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-[#1838E8] px-5 text-xs font-bold text-white"
              >
                Show all {TOTAL_DIRECTORY_PHRASES} topics
              </button>
            </div>
          )}

          <div className="mt-14 rounded-3xl bg-[#101D35] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  Supreme Metrix · Turn Clicks Into Customers
                </p>
                <h2 className="type-h3 mt-2 text-white">
                  Did not see your exact industry or city campaign?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                  Share your business category, target city, and goal with Supreme Metrix directly
                  on WhatsApp or our enquiry form—we will map the right Meta Ads, landing page, and
                  CRM workflow honestly.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-6 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
                >
                  <span>Discuss Your Business</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Supreme Metrix, I browsed your Solutions Directory and want to discuss a Meta Ads campaign.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
