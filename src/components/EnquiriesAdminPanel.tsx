import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Inbox,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';

type EnquiryStatus = 'new' | 'contacted' | 'qualified' | 'archived';

interface EnquiryRecord {
  id: string;
  receivedAt: string;
  name: string;
  phone: string;
  businessName: string;
  city: string;
  service: string;
  monthlyBudget: string;
  message: string;
  sourcePagePath: string;
  landingPagePath: string;
  utmSource: string;
  status: EnquiryStatus;
  note: string;
  updatedAt: string;
}

interface EnquiriesAdminPanelProps {
  sessionToken: string;
  onCountsChange?: (counts: { all: number; new: number }) => void;
}

const STATUS_STYLE: Record<EnquiryStatus, string> = {
  new: 'bg-[#1838E8]/10 text-[#1838E8] border-[#1838E8]/25',
  contacted: 'bg-amber-50 text-amber-800 border-amber-200',
  qualified: 'bg-[#F5FBEC] text-[#3f6212] border-[#A5E65A]',
  archived: 'bg-slate-100 text-slate-600 border-slate-200',
};

function sanitizeDigits(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function EnquiriesAdminPanel({ sessionToken, onCountsChange }: EnquiriesAdminPanelProps) {
  const [items, setItems] = useState<EnquiryRecord[]>([]);
  const [counts, setCounts] = useState({ all: 0, new: 0, contacted: 0, qualified: 0, archived: 0 });
  const [filterStatus, setFilterStatus] = useState<'all' | EnquiryStatus>('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const onCountsChangeRef = useRef(onCountsChange);
  useEffect(() => {
    onCountsChangeRef.current = onCountsChange;
  }, [onCountsChange]);

  const loadEnquiries = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/seo-admin/enquiries', {
        cache: 'no-store',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      if (res.status === 401) {
        throw new Error('Your admin session expired. Please sign in again to view enquiries.');
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Could not load enquiries.');
      const list: EnquiryRecord[] = Array.isArray(data.items) ? data.items : [];
      setItems(list);
      if (data.counts) {
        setCounts(data.counts);
        onCountsChangeRef.current?.({ all: data.counts.all ?? list.length, new: data.counts.new ?? 0 });
      }
      setDraftNotes((prev) => {
        const notesMap: Record<string, string> = {};
        for (const it of list) {
          notesMap[it.id] = silent && prev[it.id] !== undefined ? prev[it.id] : it.note || '';
        }
        return notesMap;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load enquiries.');
    } finally {
      if (!silent) setLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    void loadEnquiries(false);
    const intervalId = window.setInterval(() => {
      void loadEnquiries(true);
    }, 30_000);
    const onFocus = () => {
      void loadEnquiries(true);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void loadEnquiries(true);
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [loadEnquiries]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (filterStatus !== 'all' && it.status !== filterStatus) return false;
      if (!q) return true;
      return (
        it.name.toLowerCase().includes(q) ||
        it.phone.toLowerCase().includes(q) ||
        it.businessName.toLowerCase().includes(q) ||
        it.city.toLowerCase().includes(q) ||
        it.service.toLowerCase().includes(q) ||
        it.id.toLowerCase().includes(q)
      );
    });
  }, [items, filterStatus, query]);

  const updateEnquiry = async (id: string, patch: { status?: EnquiryStatus; note?: string }) => {
    setBusyId(id);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch(`/api/seo-admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || 'Update failed.');
      setMessage(`Saved update for ${id}.`);
      await loadEnquiries();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setBusyId(null);
    }
  };

  const deleteEnquiry = async (id: string) => {
    setBusyId(id);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch(`/api/seo-admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      const data = await res.json();
      if (!data?.ok) throw new Error(data?.error || 'Delete failed.');
      setMessage(`Removed enquiry ${id}.`);
      await loadEnquiries();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusyId(null);
    }
  };

  const escapeCsvCell = (raw: string) => {
    const str = String(raw ?? '');
    const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
    return `"${neutralized.replace(/"/g, '""')}"`;
  };

  const handleExportCsv = () => {
    if (items.length === 0) return;
    const headers = [
      'Ref ID',
      'Received At',
      'Status',
      'Name',
      'Phone',
      'Business',
      'City',
      'Service',
      'Monthly Budget',
      'Message',
      'Source Page',
      'Landing Page',
      'UTM Source',
      'Internal Note',
    ];
    const rows = items.map((it) =>
      [
        it.id,
        it.receivedAt,
        it.status,
        it.name,
        it.phone,
        it.businessName,
        it.city,
        it.service,
        it.monthlyBudget,
        it.message,
        it.sourcePagePath,
        it.landingPagePath,
        it.utmSource,
        it.note,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `supreme-metrix-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-lg font-extrabold text-[#101D35]">
            Website Enquiry Submissions
          </h2>
          <p className="mt-1 text-xs text-[#596579]">
            All enquiries save to your Hostinger MySQL database (with automatic backup). Export CSV
            anytime.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={items.length === 0}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-4 text-xs font-bold uppercase tracking-wide text-[#101D35] hover:border-[#1838E8] disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => void loadEnquiries()}
            disabled={loading}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#101D35] px-5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1838E8] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Enquiries</span>
          </button>
        </div>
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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {(['all', 'new', 'contacted', 'qualified', 'archived'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilterStatus(st)}
            className={`rounded-xl border p-4 text-left transition-colors ${
              filterStatus === st
                ? 'border-[#101D35] bg-[#101D35] text-white'
                : 'border-[#E5EAF2] bg-white text-[#101D35] hover:border-[#1838E8]'
            }`}
          >
            <p className={`text-[11px] font-bold uppercase tracking-wider ${filterStatus === st ? 'text-white/75' : 'text-[#596579]'}`}>
              {st}
            </p>
            <p className="mt-1 font-heading text-2xl font-extrabold">{counts[st] ?? 0}</p>
          </button>
        ))}
      </div>

      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#596579]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, business, city, ref..."
          aria-label="Search enquiries"
          className="min-h-[42px] w-full rounded-full border border-[#E5EAF2] bg-white pr-4 pl-10 text-xs text-[#101D35] outline-none focus:border-[#1838E8]"
        />
      </div>

      {loading && (
        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-8 text-center text-xs text-[#596579]">
          Loading enquiries...
        </div>
      )}

      {!loading && filteredItems.length === 0 && (
        <div className="flex flex-col items-center rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
          <Inbox className="h-8 w-8 text-[#596579]" aria-hidden="true" />
          <p className="mt-3 font-heading text-base font-bold text-[#101D35]">
            No enquiries yet in this view
          </p>
          <p className="mt-1 max-w-sm text-xs text-[#596579]">
            When a visitor submits the popup enquiry form or Contact page form, their details will
            show up right here with status tracking and WhatsApp follow-up links.
          </p>
        </div>
      )}

      {!loading && filteredItems.length > 0 && (
        <div className="space-y-4">
          {filteredItems.map((it) => {
            const waDigits = sanitizeDigits(it.phone);
            const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
              `Hello ${it.name}, thank you for contacting Supreme Metrix (Ref ${it.id}) regarding ${it.service}.`
            )}`;
            return (
              <article
                key={it.id}
                className="rounded-2xl border border-[#E5EAF2] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-[#E5EAF2] pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold text-[#1838E8]">{it.id}</span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLE[it.status] || STATUS_STYLE.new}`}
                      >
                        {it.status}
                      </span>
                      <span className="text-xs text-[#596579]">
                        {new Date(it.receivedAt).toLocaleString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-extrabold text-[#101D35]">
                      {it.name} · <span className="font-semibold text-[#596579]">{it.businessName}</span>
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#596579]">
                      {it.city} · {it.service}
                      {it.monthlyBudget ? ` · Budget: ${it.monthlyBudget}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${it.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-3.5 text-xs font-bold text-[#101D35] hover:border-[#1838E8]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#1838E8]" aria-hidden="true" />
                      <span>{it.phone}</span>
                    </a>
                    {waDigits && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#168DDA] px-3.5 text-xs font-bold text-white hover:bg-[#1279BD]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      disabled={busyId === it.id}
                      onClick={() => void deleteEnquiry(it.id)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-50"
                      title="Delete enquiry"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {it.message && (
                  <p className="mt-3 rounded-xl bg-[#F5F8FC] px-4 py-3 text-sm leading-relaxed text-[#202431]">
                    {it.message}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#596579]">
                  {it.sourcePagePath && <span>Page: {it.sourcePagePath}</span>}
                  {it.landingPagePath && <span>Landing: {it.landingPagePath}</span>}
                  {it.utmSource && <span>Source: {it.utmSource}</span>}
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <select
                    value={it.status}
                    disabled={busyId === it.id}
                    onChange={(e) =>
                      void updateEnquiry(it.id, { status: e.target.value as EnquiryStatus })
                    }
                    className="min-h-[38px] rounded-lg border border-[#E5EAF2] bg-white px-3 text-xs font-bold text-[#101D35]"
                    aria-label="Update enquiry status"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="archived">Archived</option>
                  </select>
                  <input
                    type="text"
                    value={draftNotes[it.id] ?? ''}
                    onChange={(e) =>
                      setDraftNotes((prev) => ({ ...prev, [it.id]: e.target.value }))
                    }
                    placeholder="Internal follow-up note (private)..."
                    className="min-h-[38px] flex-1 rounded-lg border border-[#E5EAF2] px-3 text-xs text-[#101D35]"
                  />
                  <button
                    type="button"
                    disabled={busyId === it.id}
                    onClick={() => void updateEnquiry(it.id, { note: draftNotes[it.id] ?? '' })}
                    className="min-h-[38px] rounded-lg bg-[#101D35] px-4 text-xs font-bold text-white hover:bg-[#1838E8] disabled:opacity-50"
                  >
                    Save Note
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
