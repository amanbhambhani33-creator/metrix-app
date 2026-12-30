import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  RefreshCw,
  Search,
} from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import type { LiveLaunchItem } from '../components/CityNewLaunchesSection';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

interface CitySummary {
  id: string;
  label: string;
  region: string;
  pagePath: string;
  count: number;
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function NewLaunchProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = (searchParams.get('city') || 'all').toLowerCase();
  const [activeCity, setActiveCity] = useState<string>(initialCity);
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<CitySummary[]>([]);
  const [items, setItems] = useState<LiveLaunchItem[]>([]);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const paramCity = (searchParams.get('city') || 'all').toLowerCase();
    setActiveCity(paramCity);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([
      fetch('/api/new-launches/cities').then((r) => r.json()),
      fetch('/api/new-launches?city=all&limit=120').then((r) => r.json()),
    ])
      .then(([citiesData, launchesData]) => {
        if (!active) return;
        if (citiesData?.ok && Array.isArray(citiesData.cities)) {
          setCities(citiesData.cities);
        }
        if (launchesData?.ok && Array.isArray(launchesData.items)) {
          setItems(launchesData.items);
          setLastSyncedAt(typeof launchesData.lastSyncedAt === 'string' ? launchesData.lastSyncedAt : null);
        } else {
          setError('Live launch feed is temporarily refreshing. Please try again shortly.');
        }
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to load the live launch feed right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const cityMatch = activeCity === 'all' || it.cityId === activeCity;
      if (!cityMatch) return false;
      if (!q) return true;
      return (
        it.headline.toLowerCase().includes(q) ||
        it.cityLabel.toLowerCase().includes(q) ||
        it.sourceName.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q)
      );
    });
  }, [items, activeCity, query]);

  const handleSelectCity = (id: string) => {
    setActiveCity(id);
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ city: id });
    }
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/new-launch-projects#collection`,
        name: 'New Launch Real Estate Projects — India Cities & Dubai',
        description:
          'Auto-updating real estate new-launch tracker covering Delhi, Gurugram, Noida, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad, and Dubai.',
        url: `${SITE_URL}/new-launch-projects`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Real Estate Leads', item: `${SITE_URL}/real-estate-leads` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'New Launch Projects',
            item: `${SITE_URL}/new-launch-projects`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="New Launch Projects Tracker — India & Dubai | Supreme Metrix"
        description="Live auto-updated real estate new launch headlines across Delhi, Gurugram, Noida, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad & Dubai."
        path="/new-launch-projects"
        publishedTime="2026-12-30"
        modifiedTime="2026-12-30"
        schema={schema}
      />

      <section className="bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/real-estate-leads" className="hover:text-[#1838E8]">
              Real Estate Leads
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">New Launch Projects</span>
          </nav>

          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#1838E8] sm:text-sm">
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Auto-Updated Every 6 Hours · India &amp; Dubai</span>
          </p>
          <h1 className="type-h1-page mt-3 max-w-4xl text-[#202431]">
            <TypewriterText
              text="NEW LAUNCH PROJECTS ACROSS"
              speedMs={22}
              cursorColorClass="bg-[#1838E8]"
            />{' '}
            <span className="highlight-lime inline-block text-[#101D35]">
              INDIA &amp; DUBAI.
            </span>
          </h1>
          <p className="type-body mt-5 max-w-3xl text-[#596579]">
            Live market intelligence tracking residential, commercial, plotted, and off-plan launch
            announcements across Delhi, Gurugram, Noida &amp; Greater Noida, Mumbai, Bengaluru,
            Hyderabad, Pune, Chennai, Kolkata, Ahmedabad, and Dubai—built to help developers and
            channel partners plan timely Meta Ads launch campaigns.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#596579]">
            <span>{items.length} tracked headlines</span>
            {lastSyncedAt && (
              <span>
                Last synced{' '}
                <time dateTime={lastSyncedAt}>
                  {new Date(lastSyncedAt).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </time>
              </span>
            )}
            <Link to="/dubai-real-estate-leads" className="text-[#1838E8] hover:underline">
              Explore Dubai Real Estate Marketing →
            </Link>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-4 text-xs leading-relaxed text-[#596579]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
            <p>
              <strong className="text-[#202431]">Independence Notice:</strong> Announcements below
              are pulled automatically every 6 hours from public real estate press feeds with direct
              links to each original publisher. Supreme Metrix is not affiliated with 99acres or the
              developers mentioned; projects shown are public market benchmarks only and are never
              claimed as Supreme Metrix clients unless explicitly listed on{' '}
              <Link to="/clients" className="font-bold text-[#1838E8] hover:underline">
                /clients
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#596579]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search developer, locality, Dubai, luxury..."
                aria-label="Search new launch announcements"
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-white pr-4 pl-11 text-sm text-[#101D35] outline-none focus:border-[#1838E8]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleSelectCity('all')}
                className={`min-h-[38px] rounded-full border px-4 text-xs font-bold transition-colors ${
                  activeCity === 'all'
                    ? 'border-[#101D35] bg-[#101D35] text-white'
                    : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#101D35] hover:text-[#101D35]'
                }`}
              >
                All Cities ({items.length})
              </button>
              {cities.map((c) => {
                const isActive = activeCity === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCity(c.id)}
                    className={`min-h-[38px] rounded-full border px-3.5 text-xs font-bold transition-colors ${
                      isActive
                        ? 'border-[#1838E8] bg-[#1838E8] text-white'
                        : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#1838E8] hover:text-[#1838E8]'
                    }`}
                  >
                    {c.label} ({c.count})
                  </button>
                );
              })}
            </div>
          </div>

          {loading && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-44 animate-pulse rounded-2xl border border-[#E5EAF2] bg-white p-6"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-white p-8 text-center text-sm text-[#596579]">
              {error}
            </div>
          )}

          {!loading && !error && filteredItems.length === 0 && (
            <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-white p-8 text-center text-sm text-[#596579]">
              No matching announcements found for that filter.{' '}
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleSelectCity('all');
                }}
                className="font-bold text-[#1838E8] hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}

          {!loading && !error && filteredItems.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const validLink = isSafeHttpUrl(item.sourceUrl);
                const cityMeta = cities.find((c) => c.id === item.cityId);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 transition-colors hover:border-[#1838E8]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                        <span className="inline-flex items-center gap-1 text-[#1838E8]">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {item.cityLabel}
                        </span>
                        <span className="text-[#FF6548]">{item.category}</span>
                      </div>
                      <h2 className="mt-3 font-heading text-base font-extrabold leading-snug text-[#202431]">
                        {item.headline}
                      </h2>
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#596579]">
                        <span className="font-semibold">{item.sourceName}</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <time dateTime={item.publishedDate}>{item.publishedDate}</time>
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E5EAF2] pt-3.5 text-xs font-bold">
                      {validLink ? (
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#1838E8] hover:underline"
                        >
                          <span>Original Article</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[#596579]">Press Feed</span>
                      )}
                      <Link
                        to={cityMeta?.pagePath || '/real-estate-leads'}
                        className="inline-flex items-center gap-1 text-[#202431] hover:text-[#FF6548]"
                      >
                        <span>{item.cityId === 'dubai' ? 'Dubai Ads' : 'City Strategy'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-[#E5EAF2] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#FF6548]">
            City Real Estate Marketing Pages
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#202431] sm:text-3xl">
            Exclusive Lead Generation Playbooks by Market
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Delhi NCR', path: '/delhi-ncr-real-estate-leads' },
              { label: 'Mumbai & MMR', path: '/mumbai-real-estate-leads' },
              { label: 'Bengaluru', path: '/bangalore-real-estate-leads' },
              { label: 'Hyderabad', path: '/hyderabad-real-estate-leads' },
              { label: 'Pune', path: '/pune-real-estate-leads' },
              { label: 'Chennai', path: '/chennai-real-estate-leads' },
              { label: 'Kolkata', path: '/kolkata-real-estate-leads' },
              { label: 'Ahmedabad', path: '/ahmedabad-real-estate-leads' },
              { label: 'Dubai & UAE', path: '/dubai-real-estate-leads' },
              { label: 'Pan-India Hub', path: '/real-estate-leads' },
            ].map((hub) => (
              <Link
                key={hub.path}
                to={hub.path}
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] px-4 py-3 text-xs font-bold text-[#202431] transition-colors hover:border-[#1838E8] hover:text-[#1838E8] sm:text-sm"
              >
                <span>{hub.label}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#202431] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A5E65A]">
              Launching a Project in India or Dubai?
            </p>
            <h2 className="type-h2 mt-2 text-white">
              Capture exclusive buyer &amp; EOI enquiries outside shared portals.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
            >
              <span>Book Launch Strategy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl('Hello Supreme Metrix, I want to generate exclusive Meta Ads leads for a new real estate launch.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
