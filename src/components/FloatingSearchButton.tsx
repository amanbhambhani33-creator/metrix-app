import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';

interface SearchEntry {
  path: string;
  title: string;
  description: string;
  group: string;
}

function classifyRoute(path: string): string {
  if (path === '/') return 'Home';
  if (path === '/questions' || path === '/faqs') return 'Questions & FAQ';
  if (path === '/meta-ads-updates' || path.startsWith('/meta-ads-updates/')) return 'Meta Updates';
  if (path === '/services' || path.startsWith('/services/')) return 'Services';
  if (path.startsWith('/insights')) return 'Growth Intelligence';
  if (path.startsWith('/digital-marketing-agency-')) return 'City Hubs';
  if (path.endsWith('-real-estate-leads')) return 'Real Estate Cities';
  if (['/privacy-policy', '/terms-and-conditions', '/cookie-policy'].includes(path)) return 'Legal';
  return 'Pages & Verticals';
}

const QUICK_LINKS: SearchEntry[] = [
  { path: '/services/meta-ads', title: 'Meta Ads Management', description: 'Facebook & Instagram campaign strategy, creative testing & tracking', group: 'Services' },
  { path: '/questions', title: 'Marketing Questions Answered', description: '10-category hub for budgets, GST, CPL, lead quality & CRM', group: 'Questions & FAQ' },
  { path: '/meta-ads-pricing', title: 'Meta Ads Pricing & Budget India', description: 'Transparent ad spend vs management fee structure', group: 'Pages & Verticals' },
  { path: '/meta-ads-updates', title: 'Meta Ads Updates & Intelligence', description: 'Verified Meta platform & ASCI regulatory updates', group: 'Meta Updates' },
  { path: '/wedding-singer-sufi-band-leads', title: 'Wedding Singer & Sufi Band Leads', description: 'Direct bookings for live singers, Sufi bands & sangeet acts', group: 'Pages & Verticals' },
  { path: '/birthday-party-event-marketing', title: 'Birthday Party Event Marketing', description: 'Kids play zones, private theatres & celebration venues', group: 'Pages & Verticals' },
  { path: '/multi-business-growth-marketing-agency', title: 'Multi-Business Owner Marketing', description: 'Dedicated accounts & CRM for multi-venture founders', group: 'Pages & Verticals' },
  { path: '/contact', title: 'Contact Supreme Metrix', description: 'WhatsApp +91 9667173693 or request a discovery call', group: 'Pages & Verticals' },
];

export default function FloatingSearchButton() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<SearchEntry[]>(QUICK_LINKS);
  const [loadedAll, setLoadedAll] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lazy-load full site index from /route-meta.json the first time search opens
  useEffect(() => {
    if (!open || loadedAll) return;
    let active = true;
    fetch('/route-meta.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record<string, { title?: string; description?: string }> | null) => {
        if (!active || !data) return;
        const parsed: SearchEntry[] = Object.entries(data)
          .filter(([p]) => p !== '/seo-dashboard')
          .map(([p, meta]) => ({
            path: p,
            title: (meta?.title || p).replace(/\s*\|\s*Supreme Metrix\s*$/i, '').trim(),
            description: meta?.description || '',
            group: classifyRoute(p),
          }));
        if (parsed.length > 0) {
          setEntries(parsed);
          setLoadedAll(true);
        }
      })
      .catch(() => {
        // Keep QUICK_LINKS fallback if offline
      });
    return () => {
      active = false;
    };
  }, [open, loadedAll]);

  // Focus search input and support Escape + Ctrl/Cmd+K shortcut
  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_LINKS;
    const tokens = q.split(/\s+/).filter(Boolean);
    return entries
      .map((entry) => {
        const titleL = entry.title.toLowerCase();
        const pathL = entry.path.toLowerCase();
        const descL = entry.description.toLowerCase();
        const groupL = entry.group.toLowerCase();
        let score = 0;
        for (const t of tokens) {
          if (titleL.includes(t)) score += 5;
          else if (pathL.includes(t)) score += 4;
          else if (groupL.includes(t)) score += 2;
          else if (descL.includes(t)) score += 1;
          else return null;
        }
        if (titleL.startsWith(q)) score += 6;
        return { entry, score };
      })
      .filter((x): x is { entry: SearchEntry; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((x) => x.entry);
  }, [query, entries]);

  // Hide on private SEO dashboard so admin controls stay uncluttered
  if (pathname === '/seo-dashboard') return null;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Search Supreme Metrix"
          className="pointer-events-auto flex w-[min(360px,calc(100vw-2rem))] max-h-[min(520px,calc(100vh-5rem))] flex-col overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-2xl shadow-[#101D35]/20"
        >
          <div className="flex items-center gap-2.5 border-b border-[#E5EAF2] bg-[#F8FAFD] px-3.5 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, cities, guides..."
              aria-label="Search Supreme Metrix pages"
              className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#596579] hover:bg-[#E5EAF2] hover:text-[#101D35]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5EAF2] bg-white text-[#596579] hover:border-[#1838E8] hover:text-[#1838E8]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E5EAF2]/80 p-1.5">
            <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#596579]">
              {query.trim()
                ? `${results.length} result${results.length === 1 ? '' : 's'}`
                : 'Quick Jump'}
            </p>
            {results.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm font-semibold text-[#101D35]">No pages matched.</p>
                <p className="mt-1 text-xs text-[#596579]">
                  Try &ldquo;meta ads&rdquo;, &ldquo;wedding&rdquo;, &ldquo;birthday&rdquo;, &ldquo;real estate&rdquo;, or &ldquo;budget&rdquo;.
                </p>
              </div>
            ) : (
              results.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="group flex items-start justify-between gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-[#F5F8FC]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate font-heading text-sm font-bold text-[#101D35] group-hover:text-[#1838E8]">
                        {item.title}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1838E8]/80">
                      {item.group}
                    </p>
                    {item.description && (
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#596579]">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <ArrowRight
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[#596579] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1838E8]"
                    aria-hidden="true"
                  />
                </Link>
              ))
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#E5EAF2] bg-[#F8FAFD] px-3.5 py-2 text-[11px] text-[#596579]">
            <span>{loadedAll ? `${entries.length} pages indexed` : 'Instant site search'}</span>
            <Link
              to="/questions"
              onClick={() => setOpen(false)}
              className="font-bold text-[#1838E8] hover:underline"
            >
              Ask in Questions &rarr;
            </Link>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Search site"
          title="Search Supreme Metrix (Ctrl+K)"
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EAF2] bg-white text-[#101D35] shadow-lg shadow-[#101D35]/15 transition-all hover:scale-105 hover:border-[#1838E8] hover:bg-[#1838E8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1838E8]"
        >
          <Search className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
