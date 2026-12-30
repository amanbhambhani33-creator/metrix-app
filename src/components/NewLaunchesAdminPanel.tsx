import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, Plus, RefreshCw, Trash2 } from 'lucide-react';

interface LaunchStatusResponse {
  ok: boolean;
  lastSyncedAt: string | null;
  lastSyncStatus: string;
  refreshIntervalHours: number;
  totalAutomated: number;
  totalManual: number;
  totalDismissed: number;
  cities: Array<{ id: string; label: string; count: number }>;
  manualItems: Array<{
    id: string;
    cityId: string;
    cityLabel: string;
    headline: string;
    sourceName: string;
    sourceUrl: string;
    publishedDate: string;
    category: string;
  }>;
}

interface NewLaunchesAdminPanelProps {
  sessionToken: string;
}

export default function NewLaunchesAdminPanel({ sessionToken }: NewLaunchesAdminPanelProps) {
  const [status, setStatus] = useState<LaunchStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [cityId, setCityId] = useState('dubai');
  const [headline, setHeadline] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [category, setCategory] = useState('Off-Plan Launch');
  const [saving, setSaving] = useState(false);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/seo-admin/new-launches/status', {
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || 'Could not load feed status.');
      setStatus(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load feed status.');
    } finally {
      setLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const handleRefresh = async () => {
    setRefreshing(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch('/api/seo-admin/new-launches/refresh', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || 'Refresh failed.');
      setMessage(`Synced ${data.totalItems} launch headlines across all cities and Dubai.`);
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Refresh failed.');
    } finally {
      setRefreshing(false);
    }
  };

  const handleAddManual = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch('/api/seo-admin/new-launches/manual', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({ cityId, headline, sourceName, sourceUrl, category }),
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || 'Could not add entry.');
      setHeadline('');
      setSourceName('');
      setSourceUrl('');
      setMessage('Added verified launch entry. It now appears live on the matching city page.');
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setMessage(null);
    setError(null);
    try {
      const res = await fetch(`/api/seo-admin/new-launches/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || 'Delete failed.');
      setMessage('Entry removed.');
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-[#101D35]">
            Automated Multi-City &amp; Dubai New Launches Feed
          </h2>
          <p className="mt-1 text-xs text-[#596579]">
            Auto-syncs every {status?.refreshIntervalHours ?? 6} hours from public real estate press
            feeds (zero 99acres scraping). Last status:{' '}
            <strong className="text-[#101D35]">{status?.lastSyncStatus || 'loading'}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#1838E8] px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Syncing All Cities...' : 'Refresh All Feeds Now'}</span>
        </button>
      </div>

      {message && (
        <div className="rounded-xl border border-[#A5E65A] bg-[#F5FBEC] px-4 py-3 text-xs font-semibold text-[#101D35]">
          {message}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-[#FF6548]/40 bg-[#FFF5F2] px-4 py-3 text-xs font-semibold text-[#B42318]">
          {error}
        </div>
      )}

      {!loading && status && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {status.cities.map((c) => (
            <div key={c.id} className="rounded-xl border border-[#E5EAF2] bg-white p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#596579]">
                {c.label}
              </p>
              <p className="mt-1 font-heading text-xl font-extrabold text-[#101D35]">{c.count}</p>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={handleAddManual}
        className="space-y-4 rounded-2xl border border-[#E5EAF2] bg-white p-6"
      >
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
          <h3 className="font-heading text-base font-extrabold text-[#101D35]">
            Add Verified Launch Entry Manually
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <select
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
            className="min-h-[42px] rounded-lg border border-[#E5EAF2] px-3 text-xs font-semibold text-[#101D35]"
          >
            {(status?.cities || []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[42px] rounded-lg border border-[#E5EAF2] px-3 text-xs font-semibold text-[#101D35]"
          >
            <option>Off-Plan Launch</option>
            <option>Luxury Residential</option>
            <option>Premium Residential</option>
            <option>Commercial</option>
            <option>Plotted / Villa</option>
            <option>Mixed Use</option>
          </select>
          <input
            type="text"
            value={sourceName}
            onChange={(e) => setSourceName(e.target.value)}
            placeholder="Publisher / Official Developer"
            className="min-h-[42px] rounded-lg border border-[#E5EAF2] px-3 text-xs text-[#101D35]"
          />
        </div>
        <input
          type="text"
          required
          minLength={6}
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Project launch headline (e.g., Emaar unveils new waterfront phase at Dubai Creek Harbour)"
          className="min-h-[42px] w-full rounded-lg border border-[#E5EAF2] px-3 text-xs text-[#101D35]"
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="url"
            required
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://official-developer-or-news-url"
            className="min-h-[42px] flex-1 rounded-lg border border-[#E5EAF2] px-3 text-xs text-[#101D35]"
          />
          <button
            type="submit"
            disabled={saving}
            className="min-h-[42px] rounded-lg bg-[#101D35] px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1838E8] disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Publish Entry'}
          </button>
        </div>
      </form>

      {status && status.manualItems.length > 0 && (
        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#101D35]">
            Manually Added Entries ({status.manualItems.length})
          </h3>
          <div className="mt-4 divide-y divide-[#E5EAF2]">
            {status.manualItems.map((it) => (
              <div key={it.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                <div>
                  <p className="font-bold text-[#101D35]">{it.headline}</p>
                  <p className="text-[#596579]">
                    {it.cityLabel} · {it.category} · {it.sourceName} · {it.publishedDate}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={it.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#1838E8] hover:underline"
                  >
                    <span>Source</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(it.id)}
                    className="inline-flex items-center gap-1 font-bold text-[#B42318] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
