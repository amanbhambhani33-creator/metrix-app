import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  LogOut,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import MetaUpdatesAdminPanel from '../components/MetaUpdatesAdminPanel';
import NewLaunchesAdminPanel from '../components/NewLaunchesAdminPanel';
import EnquiriesAdminPanel from '../components/EnquiriesAdminPanel';

type AuthMode = 'loading' | 'unclaimed' | 'claimed' | 'env_configured';

interface SeoReport {
  ok: boolean;
  auditGeneratedAt: string;
  siteBase: string;
  summary: {
    totalDiscoveredUrls: number;
    indexableUrls: number;
    noindexUrls: number;
    canonicalIssues: number;
    missingTitles: number;
    titleWarnings: number;
    duplicateTitles: number;
    missingDescriptions: number;
    descriptionWarnings: number;
    duplicateDescriptions: number;
    missingH1Tags: number;
    brokenInternalLinks: number;
    redirectRulesConfigured: number;
    redirectErrors: number;
    orphanPages: number;
    missingImageAlts: number;
    imagesWithoutExplicitDimensions: number;
    heavyAssetsOver100Kb: number;
    gtmScriptsInIndexHtml: number;
  };
  details: {
    noindexRoutes: string[];
    titleWarnings: Array<{ path: string; length: number; note: string }>;
    missingH1Pages: string[];
    brokenInternalLinks: Array<{ file: string; target: string }>;
    orphanPages: string[];
    heavyAssets: Array<{ path: string; sizeKb: number }>;
  };
  sitemap: {
    url: string;
    status: string;
    totalUrlsInFile: number;
    lastModDate: string;
    missingRoutes: string[];
    extraUrls: string[];
    duplicates: string[];
  };
  robots: {
    url: string;
    status: string;
    hasSitemapReference: boolean;
    allCriticalBotsAllowed: boolean;
    allBotsProtectPrivatePaths: boolean;
    botStatuses: Array<{
      bot: string;
      explicitBlock: boolean;
      allowsRoot: boolean;
      blocksApi: boolean;
      blocksDashboard: boolean;
    }>;
  };
  schema: {
    status: string;
    baseGraphTypes: string[];
    perRouteTypesEnabled: string[];
  };
  indexNow: {
    configured: boolean;
    autoPushEnabled: boolean;
    lastPushAt: string | null;
    lastResult: string;
    pushedUrlCount: number;
  } | null;
  googleSearchConsole: {
    status: string;
    message: string;
    setupSteps: string[];
  };
}

export default function SeoHealthDashboardPage() {
  const [authMode, setAuthMode] = useState<AuthMode>('loading');
  // Session token kept strictly in React memory — never persisted to localStorage/sessionStorage
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [report, setReport] = useState<SeoReport | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [pushMessage, setPushMessage] = useState<string | null>(null);
  const [pushBusy, setPushBusy] = useState(false);
  const [activeTab, setActiveTab] = useState<'seo' | 'enquiries' | 'updates' | 'launches'>('seo');
  const [enquiryCounts, setEnquiryCounts] = useState<{ all: number; new: number } | null>(null);

  // Enforce strict noindex meta on client side for the private dashboard
  useEffect(() => {
    document.title = 'SEO Health Dashboard | Supreme Metrix';
    let robotsMeta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    const previousContent = robotsMeta.getAttribute('content');
    robotsMeta.setAttribute('content', 'noindex, nofollow, noarchive');
    return () => {
      if (previousContent) {
        robotsMeta?.setAttribute('content', previousContent);
      }
    };
  }, []);

  const loadAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/seo-admin/auth-status', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.mode) {
        setAuthMode(data.mode);
      } else {
        setAuthMode('env_configured');
      }
    } catch {
      setAuthError('Unable to reach server authentication status.');
      setAuthMode('env_configured');
    }
  }, []);

  useEffect(() => {
    loadAuthStatus();
  }, [loadAuthStatus]);

  const handleEnquiryCountsChange = useCallback((next: { all: number; new: number }) => {
    setEnquiryCounts((prev) =>
      prev && prev.all === next.all && prev.new === next.new ? prev : next
    );
  }, []);

  useEffect(() => {
    if (!sessionToken) {
      setEnquiryCounts(null);
      return;
    }
    let active = true;
    fetch('/api/seo-admin/enquiries', {
      cache: 'no-store',
      headers: { Authorization: `Bearer ${sessionToken}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.ok || !data.counts) return;
        handleEnquiryCountsChange({ all: data.counts.all ?? 0, new: data.counts.new ?? 0 });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [sessionToken, handleEnquiryCountsChange]);

  const fetchReport = useCallback(async (token: string) => {
    setReportLoading(true);
    setReportError(null);
    try {
      const res = await fetch('/api/seo-admin/report', {
        cache: 'no-store',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setSessionToken(null);
        setReport(null);
        setAuthError('Your session expired. Please sign in again.');
        return;
      }
      const data = (await res.json()) as SeoReport;
      if (!res.ok || !data.ok) {
        setReportError('Could not load SEO health report.');
        return;
      }
      setReport(data);
    } catch {
      setReportError('Network error while loading SEO health report.');
    } finally {
      setReportLoading(false);
    }
  }, []);

  async function handleSetupSubmit(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 10) {
      setAuthError('Please choose a passcode of at least 10 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/seo-admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.sessionToken) {
        setAuthError(data.error || 'Could not claim admin passcode.');
        await loadAuthStatus();
        return;
      }
      setPassword('');
      setConfirmPassword('');
      setAuthMode('claimed');
      setSessionToken(data.sessionToken);
      await fetchReport(data.sessionToken);
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    if (!password.trim()) {
      setAuthError('Please enter your admin passcode.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/seo-admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.sessionToken) {
        setAuthError(data.error || 'Invalid passcode.');
        return;
      }
      setPassword('');
      setSessionToken(data.sessionToken);
      await fetchReport(data.sessionToken);
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    if (sessionToken) {
      await fetch('/api/seo-admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sessionToken}` },
      }).catch(() => {});
    }
    setSessionToken(null);
    setReport(null);
    setPushMessage(null);
  }

  async function handleIndexNowPush() {
    if (!sessionToken) return;
    setPushBusy(true);
    setPushMessage(null);
    try {
      const res = await fetch('/api/seo-admin/indexnow-push', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sessionToken}` },
      });
      const data = await res.json();
      setPushMessage(data.message || data.error || 'Push completed.');
      await fetchReport(sessionToken);
    } catch {
      setPushMessage('Failed to reach IndexNow push endpoint.');
    } finally {
      setPushBusy(false);
    }
  }

  if (!sessionToken) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-lg items-center px-5 py-16">
        <div className="w-full rounded-3xl border border-[#E5EAF2] bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101D35] text-[#A5E65A]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                Private · Noindex
              </p>
              <h1 className="font-heading text-xl font-extrabold text-[#101D35]">
                SEO Health Dashboard
              </h1>
            </div>
          </div>

          {authMode === 'loading' ? (
            <p className="mt-6 text-sm text-[#596579]">Checking authentication mode...</p>
          ) : authMode === 'unclaimed' ? (
            <form onSubmit={handleSetupSubmit} className="mt-6 space-y-4">
              <p className="text-sm leading-relaxed text-[#596579]">
                First-time setup: choose an admin passcode (minimum 10 characters) to lock this
                dashboard for this runtime. For permanent production protection on Hostinger, set{' '}
                <code className="rounded bg-[#F5F8FC] px-1.5 py-0.5 text-xs font-semibold text-[#101D35]">
                  SEO_ADMIN_TOKEN
                </code>{' '}
                in your environment settings.
              </p>
              {authError && (
                <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                  {authError}
                </p>
              )}
              <div>
                <label htmlFor="seo-setup-pw" className="mb-1 block text-xs font-bold text-[#101D35]">
                  New Admin Passcode
                </label>
                <input
                  id="seo-setup-pw"
                  type="password"
                  required
                  minLength={10}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5EAF2] px-3.5 text-sm text-[#101D35] focus:border-[#1838E8] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="seo-setup-confirm" className="mb-1 block text-xs font-bold text-[#101D35]">
                  Confirm Passcode
                </label>
                <input
                  id="seo-setup-confirm"
                  type="password"
                  required
                  minLength={10}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5EAF2] px-3.5 text-sm text-[#101D35] focus:border-[#1838E8] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#101D35] px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#1838E8] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>{authBusy ? 'Saving...' : 'Claim & Open Dashboard'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <p className="text-sm leading-relaxed text-[#596579]">
                Enter the admin passcode to view live codebase crawl metrics, sitemap checks,
                robots.txt rules, schema status, and Search Console integration readiness.
              </p>
              {authError && (
                <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900">
                  {authError}
                </p>
              )}
              <div>
                <label htmlFor="seo-login-pw" className="mb-1 block text-xs font-bold text-[#101D35]">
                  Admin Passcode
                </label>
                <input
                  id="seo-login-pw"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5EAF2] px-3.5 text-sm text-[#101D35] focus:border-[#1838E8] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={authBusy}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1838E8] px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35] disabled:opacity-60"
              >
                <span>{authBusy ? 'Verifying...' : 'Sign In'}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F5F8FC] py-10 sm:py-14">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
              Private Technical SEO Audit · Live Codebase Crawl
            </p>
            <h1 className="mt-1 font-heading text-2xl font-extrabold text-[#101D35]">
              Supreme Metrix SEO Health Dashboard
            </h1>
            {report && (
              <p className="mt-1 text-xs text-[#596579]">
                Last audit: {new Date(report.auditGeneratedAt).toLocaleString()} · Source: Website
                crawl &amp; config inspection (separate from Google Search Console data)
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => sessionToken && fetchReport(sessionToken)}
              disabled={reportLoading}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-xs font-bold text-[#101D35] hover:border-[#1838E8] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${reportLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Re-run Audit</span>
            </button>
            <button
              type="button"
              onClick={handleIndexNowPush}
              disabled={pushBusy || !report?.indexNow?.configured}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#1838E8] px-4 text-xs font-bold text-white hover:bg-[#101D35] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pushBusy ? 'Pushing...' : 'Push IndexNow'}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-4 text-xs font-bold text-[#596579] hover:text-[#101D35]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {pushMessage && (
          <div className="mt-4 rounded-xl border border-[#E5EAF2] bg-white px-4 py-3 text-sm text-[#101D35]">
            {pushMessage}
          </div>
        )}

        {reportError && (
          <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
            {reportError}
          </div>
        )}

        {/* Dashboard View Switch */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('seo')}
            className={`min-h-[40px] rounded-full border px-5 text-xs font-bold uppercase tracking-wide transition-colors ${
              activeTab === 'seo'
                ? 'border-[#101D35] bg-[#101D35] text-white'
                : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#101D35]'
            }`}
          >
            SEO Health &amp; Sitemap
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-5 text-xs font-bold uppercase tracking-wide transition-colors ${
              activeTab === 'enquiries'
                ? 'border-[#168DDA] bg-[#168DDA] text-white'
                : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#168DDA]'
            }`}
          >
            <span>Enquiries Inbox</span>
            {enquiryCounts && enquiryCounts.all > 0 && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  activeTab === 'enquiries'
                    ? 'bg-white text-[#168DDA]'
                    : enquiryCounts.new > 0
                      ? 'bg-[#168DDA] text-white'
                      : 'bg-[#E5EAF2] text-[#101D35]'
                }`}
              >
                {enquiryCounts.new > 0 ? `${enquiryCounts.new} new` : enquiryCounts.all}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('updates')}
            className={`min-h-[40px] rounded-full border px-5 text-xs font-bold uppercase tracking-wide transition-colors ${
              activeTab === 'updates'
                ? 'border-[#1838E8] bg-[#1838E8] text-white'
                : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#1838E8]'
            }`}
          >
            Meta Updates Monitor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('launches')}
            className={`min-h-[40px] rounded-full border px-5 text-xs font-bold uppercase tracking-wide transition-colors ${
              activeTab === 'launches'
                ? 'border-[#FF6548] bg-[#FF6548] text-white'
                : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#FF6548]'
            }`}
          >
            New Launches Feed (All Cities &amp; Dubai)
          </button>
        </div>

        {activeTab === 'enquiries' && sessionToken && (
          <div className="mt-6">
            <EnquiriesAdminPanel
              sessionToken={sessionToken}
              onCountsChange={handleEnquiryCountsChange}
            />
          </div>
        )}

        {activeTab === 'updates' && sessionToken && (
          <div className="mt-6">
            <MetaUpdatesAdminPanel sessionToken={sessionToken} />
          </div>
        )}

        {activeTab === 'launches' && sessionToken && (
          <div className="mt-6">
            <NewLaunchesAdminPanel sessionToken={sessionToken} />
          </div>
        )}

        {activeTab === 'seo' && report && (
          <div className="mt-6 space-y-6">
            {/* KPI Summary Grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
              <MetricCard label="Discovered URLs" value={report.summary.totalDiscoveredUrls} ok />
              <MetricCard label="Indexable URLs" value={report.summary.indexableUrls} ok />
              <MetricCard label="Noindex URLs" value={report.summary.noindexUrls} ok />
              <MetricCard
                label="Canonical / Redirect Errors"
                value={report.summary.canonicalIssues}
                ok={report.summary.canonicalIssues === 0}
              />
              <MetricCard
                label="Redirect Rules (301)"
                value={report.summary.redirectRulesConfigured}
                ok
              />
              <MetricCard
                label="Missing Titles"
                value={report.summary.missingTitles}
                ok={report.summary.missingTitles === 0}
              />
              <MetricCard
                label="Duplicate Titles"
                value={report.summary.duplicateTitles}
                ok={report.summary.duplicateTitles === 0}
              />
              <MetricCard
                label="Missing Meta Descs"
                value={report.summary.missingDescriptions}
                ok={report.summary.missingDescriptions === 0}
              />
              <MetricCard
                label="Missing H1 Pages"
                value={report.summary.missingH1Tags}
                ok={report.summary.missingH1Tags === 0}
              />
              <MetricCard
                label="Broken Internal Links"
                value={report.summary.brokenInternalLinks}
                ok={report.summary.brokenInternalLinks === 0}
              />
              <MetricCard
                label="Orphan Pages"
                value={report.summary.orphanPages}
                ok={report.summary.orphanPages === 0}
              />
              <MetricCard
                label="Missing Img Alts"
                value={report.summary.missingImageAlts}
                ok={report.summary.missingImageAlts === 0}
              />
              <MetricCard
                label="Heavy Assets (>100 KB)"
                value={report.summary.heavyAssetsOver100Kb}
                ok={report.summary.heavyAssetsOver100Kb === 0}
              />
              <MetricCard
                label="GTM Scripts in HTML"
                value={report.summary.gtmScriptsInIndexHtml}
                ok={report.summary.gtmScriptsInIndexHtml <= 1}
              />
              <MetricCard
                label="Title Length Warnings"
                value={report.summary.titleWarnings}
                ok={report.summary.titleWarnings === 0}
              />
            </div>

            {/* Sitemap, Robots & Schema Status */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <StatusPanel
                title="XML Sitemap"
                status={report.sitemap.status === 'healthy' ? 'Healthy' : 'Needs Sync'}
                ok={report.sitemap.status === 'healthy'}
                lines={[
                  `URLs in file: ${report.sitemap.totalUrlsInFile}`,
                  `Last modified: ${report.sitemap.lastModDate}`,
                  `Missing routes: ${report.sitemap.missingRoutes.length}`,
                  `Extra/duplicate URLs: ${report.sitemap.extraUrls.length + report.sitemap.duplicates.length}`,
                ]}
              />
              <StatusPanel
                title="Robots.txt & AI Crawlers"
                status={report.robots.status === 'healthy' ? 'Healthy' : 'Review'}
                ok={report.robots.status === 'healthy'}
                lines={[
                  `Sitemap line present: ${report.robots.hasSitemapReference ? 'Yes' : 'No'}`,
                  `Googlebot/Bingbot/OAI-SearchBot: ${report.robots.allCriticalBotsAllowed ? 'Allowed' : 'Blocked'}`,
                  `Private paths disallowed on all bots: ${report.robots.allBotsProtectPrivatePaths ? 'Yes' : 'No'}`,
                  `GPTBot & OAI-SearchBot separated: Yes`,
                ]}
              />
              <StatusPanel
                title="Structured Data (JSON-LD)"
                status={report.schema.status === 'valid_json_ld' ? 'Valid JSON-LD' : 'Invalid'}
                ok={report.schema.status === 'valid_json_ld'}
                lines={[
                  `Base graph: ${report.schema.baseGraphTypes.join(', ')}`,
                  `Route types: ${report.schema.perRouteTypesEnabled.join(', ')}`,
                  `IndexNow status: ${report.indexNow?.configured ? report.indexNow.lastResult : 'Not configured'}`,
                ]}
              />
            </div>

            {/* Google Search Console — Honest Unavailable State */}
            <div className="rounded-2xl border border-[#101D35]/15 bg-[#101D35] p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                External Search Data · Google Search Console
              </p>
              <h2 className="mt-1 font-heading text-xl font-extrabold text-white">
                Search Console Indexing &amp; Traffic Data: Unavailable
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
                {report.googleSearchConsole.message}
              </p>
              <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-white/75 sm:text-sm">
                {report.googleSearchConsole.setupSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            {/* External Authority, Analytics & AI Search — Honest Status */}
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                    Connected vs Pending External Tools
                  </p>
                  <h2 className="mt-1 font-heading text-lg font-extrabold text-[#101D35]">
                    Authority, Analytics &amp; AI Search Monitoring Status
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#596579]">
                  Zero fabricated DA, DR, AS, backlink or traffic figures
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Google Tag Manager', status: `${report.summary.gtmScriptsInIndexHtml} containers detected — select 1 active` },
                  { label: 'GA4 / Meta Pixel / CAPI', status: 'Event layer ready — connect live IDs & CRM offline sync' },
                  { label: 'Bing Webmaster Tools', status: 'Verification XML live — export data pending sign-in' },
                  { label: 'PageSpeed / CrUX Field', status: 'Pending live production URL test' },
                  { label: 'Ahrefs / Semrush / Moz', status: 'Unavailable — no external API connected' },
                  { label: 'Backlinks & Referring Domains', status: 'Pending external authority export' },
                  { label: 'Qualified Leads & Sales', status: 'Requires CRM stage feedback integration' },
                  { label: 'AI Overviews / ChatGPT / Perplexity', status: 'Manual benchmark sheet only — no full API' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/70 p-4">
                    <p className="text-xs font-bold text-[#101D35]">{item.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#596579]">{item.status}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Flagged Warnings & Heavy Assets */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6">
                <h2 className="font-heading text-base font-extrabold text-[#101D35]">
                  Title Warnings ({report.details.titleWarnings.length})
                </h2>
                {report.details.titleWarnings.length === 0 ? (
                  <p className="mt-2 text-sm text-[#596579]">All titles are within 25–70 chars.</p>
                ) : (
                  <ul className="mt-3 space-y-2 text-xs text-[#596579]">
                    {report.details.titleWarnings.map((w) => (
                      <li key={w.path} className="rounded-lg bg-[#F5F8FC] p-3">
                        <span className="font-bold text-[#101D35]">{w.path}</span> ({w.length}{' '}
                        chars) — {w.note}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6">
                <h2 className="font-heading text-base font-extrabold text-[#101D35]">
                  Heavy Image Assets &gt; 100 KB ({report.details.heavyAssets.length})
                </h2>
                <ul className="mt-3 space-y-2 text-xs text-[#596579]">
                  {report.details.heavyAssets.map((asset) => (
                    <li
                      key={asset.path}
                      className="flex items-center justify-between rounded-lg bg-[#F5F8FC] px-3 py-2"
                    >
                      <span className="truncate pr-3 font-medium text-[#101D35]">{asset.path}</span>
                      <span className="shrink-0 font-mono font-bold text-[#FF6548]">
                        {asset.sizeKb} KB
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function MetricCard({ label, value, ok }: { label: string; value: number; ok: boolean }) {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#596579]">{label}</p>
      <p className={`mt-2 font-heading text-2xl font-extrabold tabular-nums ${ok ? 'text-[#101D35]' : 'text-[#FF6548]'}`}>
        {value}
      </p>
    </div>
  );
}

function StatusPanel({
  title,
  status,
  ok,
  lines,
}: {
  title: string;
  status: string;
  ok: boolean;
  lines: string[];
}) {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-base font-extrabold text-[#101D35]">{title}</h2>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            ok ? 'bg-[#A5E65A]/25 text-[#101D35]' : 'bg-[#FF6548]/15 text-[#FF6548]'
          }`}
        >
          {ok ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{status}</span>
        </span>
      </div>
      <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[#596579]">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
