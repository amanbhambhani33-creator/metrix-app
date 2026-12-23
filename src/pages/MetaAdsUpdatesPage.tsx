import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Newspaper,
  Search,
  ShieldAlert,
} from 'lucide-react';
import PageSEO from '../components/PageSEO';
import { SITE_URL } from '../data/siteData';

export interface PublicMetaUpdate {
  id: string;
  slug: string;
  headline: string;
  category: string;
  status: string;
  adoptionType: string;
  sourceName: string;
  officialUrl: string;
  jurisdiction: string;
  effectiveDate: string;
  legalStage: string;
  publishedAt: string;
  discoveredAt: string;
  verifiedAt: string | null;
  updatedAt: string;
  aiDrafted: boolean;
  whatChanged: string;
  meaningForAdvertisers: string;
  indiaContext: string;
  whoShouldCare: string;
  recommendedActions: string[];
  editorialDisclaimer: string;
}

interface UpdatesApiResponse {
  ok: boolean;
  lastSuccessfulCheckAt: string | null;
  checkIntervalHours: number;
  categories: string[];
  statuses: string[];
  monitoredSources: Array<{
    name: string;
    siteUrl: string;
    type: string;
    enabled: boolean;
  }>;
  items: PublicMetaUpdate[];
}

function statusBadgeStyle(status: string): string {
  switch (status) {
    case 'Officially Confirmed':
      return 'bg-[#E8EEFF] text-[#1838E8] border-[#C7D6FF]';
    case 'Officially Announced — Rolling Out':
      return 'bg-[#F3EEFF] text-[#6D3DD6] border-[#DDD0FF]';
    case 'Regulatory Update':
      return 'bg-[#FFF1EE] text-[#C93B20] border-[#FFD3CA]';
    default:
      return 'bg-[#F5F8FC] text-[#596579] border-[#E5EAF2]';
  }
}

export default function MetaAdsUpdatesPage() {
  const [data, setData] = useState<UpdatesApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStatus, setActiveStatus] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/meta-updates')
      .then((res) => res.json())
      .then((json: UpdatesApiResponse) => {
        if (!active) return;
        if (json.ok) {
          setData(json);
          setError(null);
        } else {
          setError('Could not load updates right now.');
        }
      })
      .catch(() => {
        if (active) setError('Could not connect to the updates feed.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ['All', ...(data?.categories || [])],
    [data?.categories]
  );
  const statuses = useMemo(
    () => ['All', ...(data?.statuses || [])],
    [data?.statuses]
  );

  const filteredItems = useMemo(() => {
    const items = data?.items || [];
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (activeStatus !== 'All' && item.status !== activeStatus) return false;
      if (q) {
        const hay = `${item.headline} ${item.whatChanged} ${item.indiaContext} ${item.category} ${item.sourceName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data?.items, activeCategory, activeStatus, query]);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Meta Ads Updates & Intelligence | Supreme Metrix',
        url: `${SITE_URL}/meta-ads-updates`,
        inLanguage: 'en-IN',
        description:
          'Verified Meta Ads Manager, Business Suite, Advantage+, Lead Ads, WhatsApp, CAPI, and Indian ASCI advertising policy updates explained for Indian businesses.',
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
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Meta Ads Updates & Intelligence',
            item: `${SITE_URL}/meta-ads-updates`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Meta Ads Updates & Intelligence | Supreme Metrix"
        description="Verified Meta Ads Manager, Business Suite, Advantage+, Lead Ads, WhatsApp, CAPI, and Indian ASCI advertising policy updates explained for Indian businesses."
        path="/meta-ads-updates"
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
            <span className="font-bold text-[#1838E8]">Meta Ads Updates</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
                <Newspaper className="h-4 w-4" aria-hidden="true" />
                <span>Meta Ads News, Policy &amp; Intelligence</span>
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">
                Meta Ads Updates &amp;{' '}
                <span className="highlight-lime inline-block text-[#101D35]">Intelligence.</span>
              </h1>
              <p className="type-body mt-4 max-w-2xl text-[#596579]">
                Verified platform changes across Meta Ads Manager, Business Suite, Advantage+,
                Lead Ads, WhatsApp, Conversions API, and Indian advertising regulations (including
                ASCI)—reviewed by humans before publishing.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <div className="inline-block rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-4 text-left">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101D35]">
                  <Clock className="h-3.5 w-3.5 text-[#1838E8]" aria-hidden="true" />
                  <span>Editorial Monitoring</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#596579]">
                  Last automated source check:{' '}
                  <strong className="text-[#101D35]">
                    {data?.lastSuccessfulCheckAt
                      ? new Date(data.lastSuccessfulCheckAt).toLocaleString('en-IN')
                      : 'Awaiting first scheduled run (curated baseline live)'}
                  </strong>
                </p>
                <p className="mt-1 text-[11px] text-[#596579]">
                  Note: We monitor official public RSS/Atom feeds—not private Ads Manager accounts.
                </p>
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-10 space-y-4 border-t border-[#E5EAF2] pt-6">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <label className="relative md:col-span-7">
                <span className="sr-only">Search Meta Ads updates</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#596579]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search updates (e.g., Advantage+, WhatsApp, ASCI, attribution, CAPI)..."
                  className="min-h-[46px] w-full rounded-xl border border-[#E5EAF2] bg-white py-2.5 pr-4 pl-11 text-sm text-[#101D35] placeholder:text-[#8A94A6] focus:border-[#1838E8] focus:outline-none"
                />
              </label>

              <label className="md:col-span-5">
                <span className="sr-only">Filter by verification status</span>
                <select
                  value={activeStatus}
                  onChange={(e) => setActiveStatus(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm font-medium text-[#101D35] focus:border-[#1838E8] focus:outline-none"
                >
                  {statuses.map((st) => (
                    <option key={st} value={st}>
                      {st === 'All' ? 'All Verification Statuses' : st}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                    activeCategory === cat
                      ? 'border-[#101D35] bg-[#101D35] text-white'
                      : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#101D35] hover:text-[#101D35]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Updates Feed */}
      <section className="bg-[#F8FAFD] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          {loading && (
            <div className="py-16 text-center text-sm font-medium text-[#596579]">
              Loading verified updates...
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-[#FFD3CA] bg-[#FFF5F2] p-6 text-sm text-[#C93B20]">
              {error}
            </div>
          )}

          {!loading && !error && filteredItems.length === 0 && (
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#101D35]">
                No updates match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setActiveStatus('All');
                  setQuery('');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-[#1838E8] px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
              >
                Reset Filters
              </button>
            </div>
          )}

          {!loading && !error && filteredItems.length > 0 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 transition-colors hover:border-[#1838E8] sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span
                        className={`rounded-full border px-2.5 py-1 ${statusBadgeStyle(item.status)}`}
                      >
                        {item.status}
                      </span>
                      <span className="rounded-full bg-[#F5F8FC] px-2.5 py-1 text-[#101D35]">
                        {item.category}
                      </span>
                      <span className="text-[#596579]">{item.adoptionType}</span>
                    </div>

                    <h2 className="mt-4 font-heading text-xl font-extrabold leading-snug text-[#202431] sm:text-2xl">
                      <Link to={`/meta-ads-updates/${item.slug}`} className="hover:text-[#1838E8]">
                        {item.headline}
                      </Link>
                    </h2>

                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#596579]">
                      <span>Published: {item.publishedAt}</span>
                      {item.verifiedAt && <span>Verified: {item.verifiedAt}</span>}
                      <span>Jurisdiction: {item.jurisdiction}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#596579]">
                      {item.whatChanged}
                    </p>

                    <div className="mt-4 rounded-xl border border-[#E5EAF2] bg-[#F8FAFD] p-3.5 text-xs leading-relaxed text-[#101D35]">
                      <strong className="text-[#1838E8]">India Impact: </strong>
                      {item.indiaContext}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF2] pt-4">
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#596579] hover:text-[#1838E8]"
                    >
                      <span>{item.sourceName}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <Link
                      to={`/meta-ads-updates/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
                    >
                      <span>Read Full Brief</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Official Sources Monitored & Editorial Disclaimer */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 lg:col-span-7">
              <h3 className="font-heading text-lg font-extrabold text-[#101D35]">
                Official Sources Monitored
              </h3>
              <ul className="mt-4 divide-y divide-[#E5EAF2] text-sm">
                {(data?.monitoredSources || []).map((src) => (
                  <li key={src.name} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <a
                      href={src.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1838E8] hover:underline"
                    >
                      <span>{src.name}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="text-xs font-medium text-[#596579]">
                      {src.enabled ? `Automated (${src.type.toUpperCase()})` : 'Manual Editorial Review'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 lg:col-span-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Editorial &amp; Legal Policy</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                Every entry published here undergoes manual verification against official Meta,
                Meta Developer, or ASCI documentation. Automated drafts never publish without human
                approval. Summaries are educational only and do not constitute legal advice—consult
                qualified counsel for business-specific compliance.
              </p>
              <Link
                to="/insights/meta-ads/meta-ads-rules-and-platform-changes-2026"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
              >
                <span>Read Full Meta Rules vs Opinions Guide</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
