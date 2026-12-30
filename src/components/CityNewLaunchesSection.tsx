import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink, Info, MapPin, RefreshCw } from 'lucide-react';

export interface LiveLaunchItem {
  id: string;
  cityId: string;
  cityLabel: string;
  region: string;
  headline: string;
  sourceName: string;
  sourceUrl: string;
  publishedDate: string;
  category: string;
  origin: 'automated_press_feed' | 'verified_manual';
}

interface CityNewLaunchesSectionProps {
  /** Single city id ('delhi' | 'gurugram' | 'noida' | 'mumbai' | 'bengaluru' | 'hyderabad' | 'pune' | 'chennai' | 'kolkata' | 'ahmedabad' | 'dubai') or 'all' */
  cityId?: string;
  /** Multiple city ids to show together (e.g. ['delhi', 'gurugram', 'noida'] for Delhi NCR) */
  cityIds?: string[];
  heading: string;
  eyebrow?: string;
  limit?: number;
  surface?: 'white' | 'tint';
  showHubLink?: boolean;
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function CityNewLaunchesSection({
  cityId = 'all',
  cityIds,
  heading,
  eyebrow = 'Live Auto-Updated Market Feed',
  limit = 6,
  surface = 'tint',
  showHubLink = true,
}: CityNewLaunchesSectionProps) {
  const [items, setItems] = useState<LiveLaunchItem[]>([]);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const fetchUrl =
      cityIds && cityIds.length > 0
        ? '/api/new-launches?city=all&limit=120'
        : `/api/new-launches?city=${encodeURIComponent(cityId)}&limit=${encodeURIComponent(String(limit))}`;

    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (!data?.ok) {
          setError('Live launch headlines are refreshing. Please check back shortly.');
          setItems([]);
          return;
        }
        const rawItems: LiveLaunchItem[] = Array.isArray(data.items) ? data.items : [];
        const filtered =
          cityIds && cityIds.length > 0
            ? rawItems.filter((it) => cityIds.includes(it.cityId)).slice(0, limit)
            : rawItems.slice(0, limit);
        setItems(filtered);
        setLastSyncedAt(typeof data.lastSyncedAt === 'string' ? data.lastSyncedAt : null);
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to reach live launch feed right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [cityId, limit, cityIds?.join(',')]);

  const bgClass = surface === 'white' ? 'bg-white' : 'bg-[#F5F8FC]';

  return (
    <section className={`border-t border-[#E5EAF2] py-14 sm:py-16 ${bgClass}`}>
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#1838E8]">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-[#202431] sm:text-3xl">
              {heading}
            </h2>
            {lastSyncedAt && (
              <p className="mt-1.5 text-xs font-medium text-[#596579]">
                Auto-refreshed every 6 hours · Last updated{' '}
                <time dateTime={lastSyncedAt}>
                  {new Date(lastSyncedAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
              </p>
            )}
          </div>
          {showHubLink && (
            <Link
              to="/new-launch-projects"
              className="inline-flex min-h-[42px] items-center gap-1.5 self-start rounded-full border border-[#202431] bg-white px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#202431] transition-colors hover:bg-[#101D35] hover:text-white sm:self-auto"
            >
              <span>All Cities &amp; Dubai Feed</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E5EAF2] bg-white px-4 py-3 text-xs leading-relaxed text-[#596579]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
          <p>
            Market benchmark tracker sourced automatically from public real estate press feeds.
            Supreme Metrix is independent and <strong className="text-[#202431]">not affiliated with 99acres</strong>{' '}
            or any developer named below—headlines reflect public market launches for marketing
            context, not claimed clients.
          </p>
        </div>

        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: Math.min(limit, 3) }).map((_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-2xl border border-[#E5EAF2] bg-white p-6"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-white p-6 text-sm text-[#596579]">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-white p-6 text-sm text-[#596579]">
            Live press headlines for this market are syncing. Visit the{' '}
            <Link to="/new-launch-projects" className="font-bold text-[#1838E8] hover:underline">
              All-City New Launch Projects Hub
            </Link>{' '}
            to browse other cities.
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const validLink = isSafeHttpUrl(item.sourceUrl);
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
                    <h3 className="mt-3 font-heading text-base font-extrabold leading-snug text-[#202431]">
                      {item.headline}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#596579]">
                      <span className="font-semibold">{item.sourceName}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        <time dateTime={item.publishedDate}>{item.publishedDate}</time>
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E5EAF2] pt-3.5 text-xs font-bold">
                    {validLink ? (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#1838E8] hover:underline"
                      >
                        <span>Read Source</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[#596579]">Verified Listing</span>
                    )}
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-[#202431] hover:text-[#FF6548]"
                    >
                      <span>Run Launch Ads</span>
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
  );
}
