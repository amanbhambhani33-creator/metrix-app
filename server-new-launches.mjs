import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const REFRESH_INTERVAL_HOURS = 6;
const FEED_TIMEOUT_MS = 8000;
const MAX_FEED_BYTES = 1_500_000;
const MAX_ITEMS_PER_CITY = 10;
const MAX_MANUAL_ENTRIES = 100;
const MAX_DISMISSED_IDS = 500;
const ALLOWED_FEED_HOSTS = new Set(['news.google.com']);
const MIN_MANUAL_REFRESH_GAP_MS = 20_000;

export const NEW_LAUNCH_CITIES = [
  {
    id: 'delhi',
    label: 'Delhi',
    region: 'Delhi NCR, India',
    pagePath: '/delhi-ncr-real-estate-leads',
    query: 'new launch residential project Delhi real estate',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'gurugram',
    label: 'Gurugram',
    region: 'Delhi NCR, India',
    pagePath: '/delhi-ncr-real-estate-leads',
    query: 'new launch project Gurugram Gurgaon real estate',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'noida',
    label: 'Noida & Greater Noida',
    region: 'Delhi NCR, India',
    pagePath: '/delhi-ncr-real-estate-leads',
    query: 'new launch residential project Noida Greater Noida',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'mumbai',
    label: 'Mumbai',
    region: 'Maharashtra, India',
    pagePath: '/mumbai-real-estate-leads',
    query: 'new launch residential project Mumbai MMR Thane Navi Mumbai',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'bengaluru',
    label: 'Bengaluru',
    region: 'Karnataka, India',
    pagePath: '/bangalore-real-estate-leads',
    query: 'new launch residential project Bengaluru Bangalore real estate',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'hyderabad',
    label: 'Hyderabad',
    region: 'Telangana, India',
    pagePath: '/hyderabad-real-estate-leads',
    query: 'new launch residential project Hyderabad Kokapet Gachibowli',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'pune',
    label: 'Pune',
    region: 'Maharashtra, India',
    pagePath: '/pune-real-estate-leads',
    query: 'new launch residential project Pune real estate',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'chennai',
    label: 'Chennai',
    region: 'Tamil Nadu, India',
    pagePath: '/chennai-real-estate-leads',
    query: 'new launch residential project Chennai OMR real estate',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'kolkata',
    label: 'Kolkata',
    region: 'West Bengal, India',
    pagePath: '/kolkata-real-estate-leads',
    query: 'new launch residential project Kolkata New Town Rajarhat',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'ahmedabad',
    label: 'Ahmedabad',
    region: 'Gujarat, India',
    pagePath: '/ahmedabad-real-estate-leads',
    query: 'new launch project Ahmedabad GIFT City SG Highway real estate',
    hl: 'en-IN',
    gl: 'IN',
    ceid: 'IN:en',
  },
  {
    id: 'dubai',
    label: 'Dubai',
    region: 'United Arab Emirates',
    pagePath: '/dubai-real-estate-leads',
    query: 'Dubai off plan new launch Emaar DAMAC Sobha',
    hl: 'en-US',
    gl: 'US',
    ceid: 'US:en',
  },
];

const CITY_MAP = new Map(NEW_LAUNCH_CITIES.map((c) => [c.id, c]));

const ALLOWED_CATEGORY_LABELS = new Set([
  'Luxury Residential',
  'Premium Residential',
  'Commercial',
  'Plotted / Villa',
  'Off-Plan Launch',
  'Mixed Use',
]);

function buildFeedUrl(cityCfg) {
  const params = new URLSearchParams({
    q: cityCfg.query,
    hl: cityCfg.hl,
    gl: cityCfg.gl,
    ceid: cityCfg.ceid,
  });
  return `https://news.google.com/rss/search?${params.toString()}`;
}

function decodeXmlEntities(str) {
  if (!str) return '';
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, n) => {
      const code = Number(n);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : '';
    });
}

function stripHtmlTags(raw) {
  return decodeXmlEntities(raw)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function safeExternalUrl(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    return u.toString();
  } catch {
    return '';
  }
}

function inferCategory(text, cityId) {
  const lower = text.toLowerCase();
  if (cityId === 'dubai' || lower.includes('off-plan') || lower.includes('off plan')) {
    return 'Off-Plan Launch';
  }
  if (lower.includes('commercial') || lower.includes('office') || lower.includes('retail') || lower.includes('sco')) {
    return 'Commercial';
  }
  if (lower.includes('villa') || lower.includes('plot') || lower.includes('plotted') || lower.includes('township')) {
    return 'Plotted / Villa';
  }
  if (lower.includes('ultra-luxury') || lower.includes('luxury') || lower.includes('crore') || lower.includes('penthouse')) {
    return 'Luxury Residential';
  }
  if (lower.includes('mixed-use') || lower.includes('mixed use')) {
    return 'Mixed Use';
  }
  return 'Premium Residential';
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? m[1] : '';
}

function parseRssItems(xmlText, cityCfg) {
  const items = [];
  const itemMatches = xmlText.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const seenTitles = new Set();

  for (const block of itemMatches) {
    if (items.length >= MAX_ITEMS_PER_CITY) break;

    const rawTitle = stripHtmlTags(extractTag(block, 'title'));
    const rawSource = stripHtmlTags(extractTag(block, 'source'));
    const rawLink = decodeXmlEntities(extractTag(block, 'link')).trim();
    const rawPubDate = stripHtmlTags(extractTag(block, 'pubDate'));

    const safeLink = safeExternalUrl(rawLink);
    if (!rawTitle || !safeLink) continue;

    // Clean trailing " - Publisher Name" if Google News appended it
    let headline = rawTitle;
    let sourceName = rawSource || 'Public Press Feed';
    if (rawSource && headline.endsWith(` - ${rawSource}`)) {
      headline = headline.slice(0, headline.length - ` - ${rawSource}`.length).trim();
    } else if (!rawSource && headline.includes(' - ')) {
      const idx = headline.lastIndexOf(' - ');
      if (idx > 20) {
        sourceName = headline.slice(idx + 3).trim();
        headline = headline.slice(0, idx).trim();
      }
    }

    const dedupeKey = headline.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!dedupeKey || seenTitles.has(dedupeKey)) continue;
    seenTitles.add(dedupeKey);

    let publishedDate = '';
    if (rawPubDate) {
      const dt = new Date(rawPubDate);
      if (!Number.isNaN(dt.getTime())) {
        publishedDate = dt.toISOString().slice(0, 10);
      }
    }

    const id = `rss-${crypto.createHash('sha1').update(`${cityCfg.id}|${headline}`).digest('hex').slice(0, 14)}`;
    items.push({
      id,
      cityId: cityCfg.id,
      cityLabel: cityCfg.label,
      region: cityCfg.region,
      headline: headline.slice(0, 220),
      sourceName: sourceName.slice(0, 80),
      sourceUrl: safeLink,
      publishedDate: publishedDate || new Date().toISOString().slice(0, 10),
      category: inferCategory(headline, cityCfg.id),
      origin: 'automated_press_feed',
    });
  }

  return items;
}

async function fetchCityFeed(cityCfg) {
  const urlStr = buildFeedUrl(cityCfg);
  const parsedUrl = new URL(urlStr);
  if (parsedUrl.protocol !== 'https:' || !ALLOWED_FEED_HOSTS.has(parsedUrl.hostname)) {
    throw new Error('Feed URL rejected by host allowlist.');
  }

  const res = await fetch(parsedUrl.toString(), {
    method: 'GET',
    redirect: 'manual',
    headers: {
      'User-Agent': 'SupremeMetrixPressFeed/1.0 (+https://suprememetrix.com)',
      Accept: 'application/rss+xml, application/xml, text/xml;q=0.9',
    },
    signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const buf = await res.arrayBuffer();
  if (buf.byteLength > MAX_FEED_BYTES) {
    throw new Error('Feed response exceeded size cap.');
  }

  const xmlText = new TextDecoder('utf-8').decode(buf);
  return parseRssItems(xmlText, cityCfg);
}

function getDefaultStore() {
  return {
    version: 1,
    lastSyncedAt: null,
    lastSyncStatus: 'never_run',
    syncLog: [],
    items: [],
    manualItems: [],
    dismissedIds: [],
  };
}

function loadStore(storeFile) {
  try {
    if (fs.existsSync(storeFile)) {
      const parsed = JSON.parse(fs.readFileSync(storeFile, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        return {
          ...getDefaultStore(),
          ...parsed,
          items: Array.isArray(parsed.items) ? parsed.items : [],
          manualItems: Array.isArray(parsed.manualItems) ? parsed.manualItems : [],
          dismissedIds: Array.isArray(parsed.dismissedIds) ? parsed.dismissedIds : [],
          syncLog: Array.isArray(parsed.syncLog) ? parsed.syncLog : [],
        };
      }
    }
  } catch {
    // Fallback to clean empty store
  }
  return getDefaultStore();
}

function saveStore(storeFile, store) {
  const dir = path.dirname(storeFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpFile = `${storeFile}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpFile, storeFile);
}

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

export function attachNewLaunchesEngine(app, { rootDir, requireAdminAuth, setPrivateNoStoreHeaders }) {
  const storeDir = path.resolve(rootDir, 'seo-ops');
  const storeFile = path.resolve(storeDir, 'new-launch-projects-store.json');
  if (!storeFile.startsWith(storeDir + path.sep)) {
    throw new Error('Invalid store path.');
  }

  let store = loadStore(storeFile);
  let syncing = false;
  let lastManualRefreshMs = 0;

  async function syncAllCities({ trigger = 'auto' } = {}) {
    if (syncing) {
      return { ok: false, status: 409, error: 'Sync already in progress.' };
    }
    syncing = true;
    const startedAt = new Date().toISOString();
    const collected = [];
    const perCityCounts = {};
    const errors = [];

    try {
      const results = await Promise.allSettled(
        NEW_LAUNCH_CITIES.map(async (cityCfg) => {
          const items = await fetchCityFeed(cityCfg);
          return { cityId: cityCfg.id, items };
        })
      );

      for (let i = 0; i < results.length; i++) {
        const cityCfg = NEW_LAUNCH_CITIES[i];
        const r = results[i];
        if (r.status === 'fulfilled') {
          perCityCounts[cityCfg.id] = r.value.items.length;
          collected.push(...r.value.items);
        } else {
          // Preserve existing cached items for this city on transient upstream failure
          const fallback = store.items.filter((it) => it.cityId === cityCfg.id);
          collected.push(...fallback);
          perCityCounts[cityCfg.id] = fallback.length;
          errors.push({ cityId: cityCfg.id, reason: r.reason?.message || 'Fetch failed' });
        }
      }

      collected.sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));

      store = {
        ...store,
        lastSyncedAt: startedAt,
        lastSyncStatus: errors.length === 0 ? 'ok' : errors.length < NEW_LAUNCH_CITIES.length ? 'partial' : 'error',
        items: collected,
        syncLog: [
          { at: startedAt, trigger, totalItems: collected.length, errors: errors.length },
          ...store.syncLog.slice(0, 29),
        ],
      };
      saveStore(storeFile, store);

      return {
        ok: true,
        status: 200,
        lastSyncedAt: store.lastSyncedAt,
        lastSyncStatus: store.lastSyncStatus,
        totalItems: collected.length,
        perCityCounts,
        errors,
      };
    } finally {
      syncing = false;
    }
  }

  function getMergedVisibleItems(cityIdFilter) {
    const dismissed = new Set(store.dismissedIds);
    const merged = [
      ...store.manualItems.map((m) => ({ ...m, origin: 'verified_manual' })),
      ...store.items,
    ].filter((it) => !dismissed.has(it.id));

    const filtered = cityIdFilter
      ? merged.filter((it) => it.cityId === cityIdFilter)
      : merged;

    filtered.sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
    return filtered;
  }

  // Public read-only endpoint: city-level or all-city live launch announcements
  app.get('/api/new-launches', (req, res) => {
    const rawCity = typeof req.query.city === 'string' ? req.query.city.trim().toLowerCase() : '';
    const cityFilter = rawCity && rawCity !== 'all' ? (CITY_MAP.has(rawCity) ? rawCity : '__invalid__') : '';
    if (cityFilter === '__invalid__') {
      res.status(400).json({ ok: false, error: 'Unsupported city filter.' });
      return;
    }

    const rawLimit = Number(req.query.limit);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(Math.floor(rawLimit), 120) : 60;

    const visible = getMergedVisibleItems(cityFilter);
    const items = visible.slice(0, limit);

    res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=900');
    res.json({
      ok: true,
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
      refreshIntervalHours: REFRESH_INTERVAL_HOURS,
      totalMatching: visible.length,
      items,
      disclaimer:
        'Live headlines are automatically refreshed every 6 hours from public real estate press feeds. Supreme Metrix is not affiliated with 99acres or the developers listed; projects shown are public market benchmarks for launch-marketing context, not claimed as clients.',
    });
  });

  app.get('/api/new-launches/cities', (_req, res) => {
    const allVisible = getMergedVisibleItems('');
    const counts = {};
    for (const c of NEW_LAUNCH_CITIES) counts[c.id] = 0;
    for (const it of allVisible) {
      if (counts[it.cityId] !== undefined) counts[it.cityId] += 1;
    }

    res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=900');
    res.json({
      ok: true,
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
      totalItems: allVisible.length,
      cities: NEW_LAUNCH_CITIES.map((c) => ({
        id: c.id,
        label: c.label,
        region: c.region,
        pagePath: c.pagePath,
        count: counts[c.id] || 0,
      })),
    });
  });

  // Admin status & controls (protected by requireAdminAuth)
  app.get('/api/seo-admin/new-launches/status', requireAdminAuth, (_req, res) => {
    setPrivateNoStoreHeaders(res);
    res.json({
      ok: true,
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
      refreshIntervalHours: REFRESH_INTERVAL_HOURS,
      totalAutomated: store.items.length,
      totalManual: store.manualItems.length,
      totalDismissed: store.dismissedIds.length,
      syncLog: store.syncLog.slice(0, 12),
      cities: NEW_LAUNCH_CITIES.map((c) => ({
        id: c.id,
        label: c.label,
        count: getMergedVisibleItems(c.id).length,
      })),
      manualItems: store.manualItems,
    });
  });

  app.post('/api/seo-admin/new-launches/refresh', requireAdminAuth, async (_req, res) => {
    setPrivateNoStoreHeaders(res);
    const now = Date.now();
    if (now - lastManualRefreshMs < MIN_MANUAL_REFRESH_GAP_MS) {
      res.status(429).json({ ok: false, error: 'Please wait a moment before refreshing again.' });
      return;
    }
    lastManualRefreshMs = now;
    const result = await syncAllCities({ trigger: 'manual_admin' });
    res.status(result.ok ? 200 : result.status).json(result);
  });

  app.post('/api/seo-admin/new-launches/manual', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body) {
      res.status(400).json({ ok: false, error: 'Invalid JSON body.' });
      return;
    }

    const cityId = sanitizeText(body.cityId, 32).toLowerCase();
    const cityCfg = CITY_MAP.get(cityId);
    if (!cityCfg) {
      res.status(400).json({ ok: false, error: 'Please choose a supported city.' });
      return;
    }

    const headline = sanitizeText(body.headline, 200);
    const sourceName = sanitizeText(body.sourceName, 80) || 'Developer Announcement';
    const sourceUrl = safeExternalUrl(body.sourceUrl);
    const categoryRaw = sanitizeText(body.category, 40);
    const category = ALLOWED_CATEGORY_LABELS.has(categoryRaw)
      ? categoryRaw
      : inferCategory(headline, cityId);
    const publishedDateRaw = sanitizeText(body.publishedDate, 10);
    const publishedDate = /^\d{4}-\d{2}-\d{2}$/.test(publishedDateRaw)
      ? publishedDateRaw
      : new Date().toISOString().slice(0, 10);

    if (headline.length < 6) {
      res.status(400).json({ ok: false, error: 'Headline must be at least 6 characters.' });
      return;
    }
    if (!sourceUrl) {
      res.status(400).json({ ok: false, error: 'Please provide a valid https:// official source URL.' });
      return;
    }

    const item = {
      id: `manual-${crypto.randomBytes(6).toString('hex')}`,
      cityId: cityCfg.id,
      cityLabel: cityCfg.label,
      region: cityCfg.region,
      headline,
      sourceName,
      sourceUrl,
      publishedDate,
      category,
      origin: 'verified_manual',
    };

    store.manualItems = [item, ...store.manualItems].slice(0, MAX_MANUAL_ENTRIES);
    saveStore(storeFile, store);
    res.status(201).json({ ok: true, item });
  });

  app.delete('/api/seo-admin/new-launches/:id', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 64);
    if (!id) {
      res.status(400).json({ ok: false, error: 'Invalid item id.' });
      return;
    }

    const beforeManual = store.manualItems.length;
    store.manualItems = store.manualItems.filter((it) => it.id !== id);
    if (store.manualItems.length === beforeManual) {
      if (!store.dismissedIds.includes(id)) {
        store.dismissedIds = [id, ...store.dismissedIds].slice(0, MAX_DISMISSED_IDS);
      }
    }
    saveStore(storeFile, store);
    res.json({ ok: true, id });
  });

  // Trigger non-blocking initial sync if empty or older than 6 hours
  const lastMs = store.lastSyncedAt ? new Date(store.lastSyncedAt).getTime() : 0;
  const stale = !lastMs || Date.now() - lastMs > REFRESH_INTERVAL_HOURS * 3600 * 1000;
  if (stale || store.items.length === 0) {
    setTimeout(() => {
      void syncAllCities({ trigger: 'startup' });
    }, 1500).unref?.();
  }

  // Recurring automatic refresh every 6 hours
  setInterval(() => {
    void syncAllCities({ trigger: 'schedule_6h' });
  }, REFRESH_INTERVAL_HOURS * 3600 * 1000).unref?.();

  return { syncAllCities, storeFile };
}
