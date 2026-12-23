import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Plus, RefreshCw, Trash2 } from 'lucide-react';

interface AdminUpdateItem {
  id: string;
  slug: string;
  headline: string;
  category: string;
  status: string;
  adoptionType: string;
  workflowState: string;
  sourceName: string;
  officialUrl: string;
  jurisdiction: string;
  effectiveDate: string;
  publishedAt: string;
  discoveredAt: string;
  verifiedAt: string | null;
  aiDrafted: boolean;
  whatChanged: string;
  meaningForAdvertisers: string;
  indiaContext: string;
}

interface AdminUpdatesPayload {
  ok: boolean;
  metrics: {
    totalItems: number;
    publishedArticles: number;
    awaitingVerification: number;
    failedSourceChecks: number;
    duplicatesDetected: number;
    monitoredSources: number;
    lastSuccessfulCheckAt: string | null;
    checkIntervalHours: number;
    geminiConfigured: boolean;
  };
  items: AdminUpdateItem[];
  sourceCheckLogs: Array<{
    id: string;
    sourceName: string;
    checkedAt: string;
    trigger: string;
    ok: boolean;
    itemsFetched: number;
    newDrafts: number;
    duplicates: number;
    error: string | null;
  }>;
  alerts: Array<{
    id: string;
    type: string;
    message: string;
    createdAt: string;
  }>;
}

export default function MetaUpdatesAdminPanel({ sessionToken }: { sessionToken: string }) {
  const [payload, setPayload] = useState<AdminUpdatesPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [headline, setHeadline] = useState('');
  const [officialUrl, setOfficialUrl] = useState('');
  const [sourceName, setSourceName] = useState('Meta Business Help Center');
  const [category, setCategory] = useState('Meta Ads Manager');
  const [status, setStatus] = useState('Under Verification');
  const [whatChanged, setWhatChanged] = useState('');
  const [indiaContext, setIndiaContext] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/seo-admin/meta-updates', {
        headers: { Authorization: `Bearer ${sessionToken}` },
        cache: 'no-store',
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setPayload(json);
      } else {
        setMessage(json.error || 'Could not load updates monitor.');
      }
    } catch {
      setMessage('Network error loading updates monitor.');
    } finally {
      setLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleCheckNow() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch('/api/seo-admin/meta-updates/check', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      const json = await res.json();
      setMessage(
        json.ok
          ? `Checked ${json.succeededSources} source(s): ${json.newDrafts} new draft(s), ${json.duplicates} duplicate(s), ${json.failedSources} failed.`
          : json.message || json.error || 'Check failed.'
      );
      await loadData();
    } catch {
      setMessage('Could not trigger feed check.');
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdateState(id: string, workflowState: string) {
    setBusy(true);
    try {
      const res = await fetch(`/api/seo-admin/meta-updates/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${sessionToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ workflowState }),
      });
      if (res.ok) {
        setMessage(`Item moved to ${workflowState}.`);
        await loadData();
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    setBusy(true);
    try {
      const res = await fetch(`/api/seo-admin/meta-updates/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      if (res.ok) {
        setMessage('Draft removed.');
        await loadData();
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleManualCreate(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch('/api/seo-admin/meta-updates', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${sessionToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          headline,
          officialUrl,
          sourceName,
          category,
          status,
          whatChanged,
          indiaContext,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setHeadline('');
        setOfficialUrl('');
        setWhatChanged('');
        setIndiaContext('');
        setShowAdd(false);
        setMessage('Draft added to review queue (not auto-published).');
        await loadData();
      } else {
        setMessage(json.error || 'Could not create draft.');
      }
    } finally {
      setBusy(false);
    }
  }

  if (loading && !payload) {
    return <p className="py-10 text-sm text-[#596579]">Loading Meta Updates Monitor...</p>;
  }

  const m = payload?.metrics;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
            Meta Ads Updates &amp; Policy Monitor
          </h2>
          <p className="text-xs text-[#596579]">
            Server-side RSS/Atom checks every {m?.checkIntervalHours || 6}h · Gemini AI drafting:{' '}
            <strong>{m?.geminiConfigured ? 'Configured' : 'Not configured (manual/RSS drafts only)'}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#202431] bg-white px-4 text-xs font-bold text-[#202431] hover:bg-[#F5F8FC] disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Manual Draft</span>
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleCheckNow}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#1838E8] px-4 text-xs font-bold text-white hover:bg-[#101D35] disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Check Official Feeds</span>
          </button>
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-[#C7D6FF] bg-[#F4F7FF] px-4 py-3 text-xs font-semibold text-[#1838E8]">
          {message}
        </div>
      )}

      {/* Metrics */}
      {m && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {[
            ['Published', m.publishedArticles],
            ['Awaiting Review', m.awaitingVerification],
            ['Sources Active', m.monitoredSources],
            ['Duplicates Caught', m.duplicatesDetected],
            ['Failed Checks', m.failedSourceChecks],
            [
              'Last OK Check',
              m.lastSuccessfulCheckAt
                ? new Date(m.lastSuccessfulCheckAt).toLocaleDateString('en-IN')
                : 'Not yet',
            ],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-xl border border-[#E5EAF2] bg-white p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#596579]">{label}</p>
              <p className="mt-1 font-heading text-xl font-extrabold text-[#101D35]">{value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Manual Draft Form */}
      {showAdd && (
        <form
          onSubmit={handleManualCreate}
          className="space-y-3 rounded-2xl border border-[#E5EAF2] bg-[#F8FAFD] p-5"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#1838E8]">
            Manual Intake (HTML-only Meta Help / Govt. Notifications)
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              required
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Headline"
              className="rounded-lg border border-[#E5EAF2] bg-white px-3 py-2 text-sm"
            />
            <input
              required
              type="url"
              value={officialUrl}
              onChange={(e) => setOfficialUrl(e.target.value)}
              placeholder="https://official-source-url"
              className="rounded-lg border border-[#E5EAF2] bg-white px-3 py-2 text-sm"
            />
            <input
              value={sourceName}
              onChange={(e) => setSourceName(e.target.value)}
              placeholder="Source name"
              className="rounded-lg border border-[#E5EAF2] bg-white px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border border-[#E5EAF2] bg-white px-2 py-2 text-xs"
              >
                <option>Meta Ads Manager</option>
                <option>Business Suite</option>
                <option>Policies &amp; Laws</option>
                <option>AI &amp; Advantage+</option>
                <option>Lead Generation</option>
                <option>WhatsApp Ads</option>
                <option>Measurement &amp; CAPI</option>
              </select>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border border-[#E5EAF2] bg-white px-2 py-2 text-xs"
              >
                <option>Under Verification</option>
                <option>Officially Confirmed</option>
                <option>Officially Announced — Rolling Out</option>
                <option>Regulatory Update</option>
              </select>
            </div>
          </div>
          <textarea
            value={whatChanged}
            onChange={(e) => setWhatChanged(e.target.value)}
            rows={2}
            placeholder="What changed?"
            className="w-full rounded-lg border border-[#E5EAF2] bg-white px-3 py-2 text-sm"
          />
          <textarea
            value={indiaContext}
            onChange={(e) => setIndiaContext(e.target.value)}
            rows={2}
            placeholder="Practical impact for Indian advertisers"
            className="w-full rounded-lg border border-[#E5EAF2] bg-white px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-[#101D35] px-5 py-2 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1838E8] disabled:opacity-50"
          >
            Save to Review Queue
          </button>
        </form>
      )}

      {/* Items Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E5EAF2] bg-white">
        <table className="w-full min-w-[700px] text-left text-xs">
          <thead className="border-b border-[#E5EAF2] bg-[#F8FAFD] text-[#596579]">
            <tr>
              <th className="px-4 py-3 font-bold">Headline</th>
              <th className="px-4 py-3 font-bold">Category</th>
              <th className="px-4 py-3 font-bold">Dates</th>
              <th className="px-4 py-3 font-bold">Workflow</th>
              <th className="px-4 py-3 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF2]">
            {(payload?.items || []).map((item) => (
              <tr key={item.id}>
                <td className="max-w-[300px] px-4 py-3">
                  <p className="font-bold text-[#101D35]">{item.headline}</p>
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#1838E8] hover:underline"
                  >
                    <span>{item.sourceName}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </td>
                <td className="px-4 py-3 text-[#596579]">
                  <div>{item.category}</div>
                  <div className="text-[11px]">{item.status}</div>
                </td>
                <td className="px-4 py-3 text-[#596579]">
                  <div>Pub: {item.publishedAt}</div>
                  <div>Disc: {item.discoveredAt}</div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-bold ${
                      item.workflowState === 'published'
                        ? 'bg-[#E8F8DC] text-[#2F6A0D]'
                        : item.workflowState === 'pending_review'
                          ? 'bg-[#FFF4E5] text-[#B45309]'
                          : 'bg-[#F1F5F9] text-[#475569]'
                    }`}
                  >
                    {item.workflowState}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.workflowState !== 'published' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleUpdateState(item.id, 'published')}
                        className="inline-flex items-center gap-1 rounded bg-[#1838E8] px-2.5 py-1 font-bold text-white hover:bg-[#101D35]"
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        <span>Publish</span>
                      </button>
                    )}
                    {item.workflowState === 'published' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleUpdateState(item.id, 'archived')}
                        className="rounded border border-[#E5EAF2] px-2.5 py-1 font-bold text-[#596579] hover:text-[#101D35]"
                      >
                        Archive
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete update"
                      className="rounded border border-[#FFD3CA] p-1 text-[#C93B20] hover:bg-[#FFF5F2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Source Check Logs */}
      {(payload?.sourceCheckLogs || []).length > 0 && (
        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-5">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#101D35]">
            Recent Source Check Logs
          </h3>
          <div className="mt-3 space-y-2 text-xs text-[#596579]">
            {payload?.sourceCheckLogs.slice(0, 8).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-2 last:border-0"
              >
                <span className="font-semibold text-[#101D35]">{log.sourceName}</span>
                <span>{new Date(log.checkedAt).toLocaleString('en-IN')}</span>
                <span className={log.ok ? 'font-bold text-[#2F6A0D]' : 'font-bold text-[#C93B20]'}>
                  {log.ok
                    ? `OK · ${log.itemsFetched} read, ${log.newDrafts} new, ${log.duplicates} dup`
                    : `Failed: ${log.error}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
