import fs from 'fs';
import { resolveDataFile, writeJsonAtomic } from './server-data-dir.mjs';
import { dbGetKv, dbSetKv } from './server-db.mjs';

export const YOUTUBE_CHANNEL_ID = 'UCJXsmcBnmzgo2TFO2RXetBg';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@suprememetrix';
export const YOUTUBE_HANDLE = '@suprememetrix';

const ALLOWED_FEED_HOSTS = new Set(['www.youtube.com']);
const RSS_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const REFRESH_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes
const MANUAL_REFRESH_COOLDOWN_MS = 60 * 1000; // 1 minute cooldown for ?refresh=1
const AWAIT_SYNC_TIMEOUT_MS = 3500;
const FETCH_TIMEOUT_MS = 8000;
const MAX_FEED_BYTES = 1_000_000;
const MAX_VIDEOS = 12;
const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;

// Verified live videos from UCJXsmcBnmzgo2TFO2RXetBg used strictly as initial cold-start fallback
const INITIAL_FALLBACK_VIDEOS = [
  {
    id: 'U4kRRACmj9Q',
    title: 'Sharma Ji vs Verma Ji: Same Business, Different Growth! | Meta Ads Decoded',
    description:
      'Two businesses. Same market. Same opportunity. But two completely different approaches to getting customers and scaling with Meta Ads.',
    url: 'https://www.youtube.com/shorts/U4kRRACmj9Q',
    thumbnailUrl: 'https://i2.ytimg.com/vi/U4kRRACmj9Q/hqdefault.jpg',
    publishedAt: '2026-12-31T18:30:03+00:00',
    isShort: true,
  },
  {
    id: 'XhmGRgf2tWo',
    title: 'Your Competitors Are Getting Your Customers. What About You? | Meta Ads Decoded',
    description:
      'Why customers choose your competitors—and how strategic Meta Ads and creatives help your business get discovered and drive action.',
    url: 'https://www.youtube.com/shorts/XhmGRgf2tWo',
    thumbnailUrl: 'https://i1.ytimg.com/vi/XhmGRgf2tWo/hqdefault.jpg',
    publishedAt: '2026-12-31T11:09:49+00:00',
    isShort: true,
  },
  {
    id: '-iKJVfeXeGo',
    title: 'Running Meta Ads But Still Not Getting Results? | Meta Ads Decoded',
    description:
      'Getting leads is one thing—turning those leads into paying customers is what matters. Learn how audience clarity and creative strategy change results.',
    url: 'https://www.youtube.com/shorts/-iKJVfeXeGo',
    thumbnailUrl: 'https://i2.ytimg.com/vi/-iKJVfeXeGo/hqdefault.jpg',
    publishedAt: '2026-12-31T11:05:46+00:00',
    isShort: true,
  },
];

let memoryCache = null;
let inflightSync = null;
let lastAttemptMs = 0;

function getStoreFile(rootDir) {
  return resolveDataFile(rootDir, 'youtube-videos-store.json');
}

function decodeXmlEntities(raw) {
  return String(raw || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, n) => {
      const code = Number(n);
      return Number.isFinite(code) && code > 0 && code < 0x110000
        ? String.fromCodePoint(code)
        : '';
    })
    .trim();
}

function cleanDescription(raw) {
  const decoded = decodeXmlEntities(raw);
  const withoutHashtags = decoded.replace(/#[A-Za-z0-9_]+/g, '').replace(/\s+/g, ' ').trim();
  return withoutHashtags.slice(0, 220);
}

function isSafeThumbnailUrl(raw) {
  try {
    const parsed = new URL(raw);
    return (
      parsed.protocol === 'https:' &&
      /^(i[1-4]?\.ytimg\.com)$/.test(parsed.hostname)
    );
  } catch {
    return false;
  }
}

function parseYoutubeRss(xml) {
  const entries = [];
  const matches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g);
  for (const m of matches) {
    const block = m[1];
    const idMatch = block.match(/<yt:videoId>([A-Za-z0-9_-]{11})<\/yt:videoId>/);
    const id = idMatch ? idMatch[1] : '';
    if (!VIDEO_ID_RE.test(id)) continue;

    const titleRaw =
      (block.match(/<media:title>([\s\S]*?)<\/media:title>/) ||
        block.match(/<title>([\s\S]*?)<\/title>/) ||
        [])[1] || '';
    const title = decodeXmlEntities(titleRaw).slice(0, 160);
    if (!title) continue;

    const linkMatch = block.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/);
    const rawHref = linkMatch ? decodeXmlEntities(linkMatch[1]) : '';
    const isShort = /\/shorts\//.test(rawHref);
    const url = isShort
      ? `https://www.youtube.com/shorts/${id}`
      : `https://www.youtube.com/watch?v=${id}`;

    const thumbMatch = block.match(/<media:thumbnail[^>]*url="([^"]+)"/);
    const candidateThumb = thumbMatch ? decodeXmlEntities(thumbMatch[1]) : '';
    const thumbnailUrl = isSafeThumbnailUrl(candidateThumb)
      ? candidateThumb
      : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

    const descMatch = block.match(/<media:description>([\s\S]*?)<\/media:description>/);
    const description = cleanDescription(descMatch ? descMatch[1] : '');

    const pubMatch = block.match(/<published>([^<]+)<\/published>/);
    const publishedAt = pubMatch ? decodeXmlEntities(pubMatch[1]).slice(0, 40) : '';

    entries.push({
      id,
      title,
      description,
      url,
      thumbnailUrl,
      publishedAt,
      isShort,
    });
  }

  // Always return newest videos first
  entries.sort((a, b) => {
    const ta = Date.parse(a.publishedAt) || 0;
    const tb = Date.parse(b.publishedAt) || 0;
    return tb - ta;
  });

  return entries.slice(0, MAX_VIDEOS);
}

function loadStore(storeFile) {
  try {
    if (fs.existsSync(storeFile)) {
      const parsed = JSON.parse(fs.readFileSync(storeFile, 'utf8'));
      if (parsed && Array.isArray(parsed.videos) && parsed.videos.length > 0) {
        const valid = parsed.videos.filter((v) => v && VIDEO_ID_RE.test(v.id));
        if (valid.length > 0) {
          return {
            lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
            videos: valid.slice(0, MAX_VIDEOS),
          };
        }
      }
    }
  } catch {
    // Fallback below
  }
  return {
    lastSyncedAt: null,
    videos: INITIAL_FALLBACK_VIDEOS,
  };
}

function saveStore(storeFile, state) {
  void dbSetKv('youtube_videos', state);
  writeJsonAtomic(storeFile, state, { mode: 0o600 });
}

async function fetchAllowlistedFeed(urlStr, hops = 0) {
  if (hops > 2) {
    throw new Error('Too many redirects from YouTube RSS feed.');
  }
  const parsedUrl = new URL(urlStr);
  if (parsedUrl.protocol !== 'https:' || !ALLOWED_FEED_HOSTS.has(parsedUrl.hostname)) {
    throw new Error('Blocked non-allowlisted YouTube feed host.');
  }

  const res = await fetch(parsedUrl.toString(), {
    headers: {
      'User-Agent': 'SupremeMetrixSiteBot/1.0',
      Accept: 'application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
    },
    redirect: 'manual',
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get('location');
    if (!location) {
      throw new Error(`YouTube RSS redirect (${res.status}) missing location header.`);
    }
    const nextUrl = new URL(location, parsedUrl).toString();
    return fetchAllowlistedFeed(nextUrl, hops + 1);
  }

  if (res.status < 200 || res.status >= 300) {
    throw new Error(`YouTube RSS returned status ${res.status}`);
  }
  return res.text();
}

async function syncYoutubeFeed(storeFile) {
  const xml = await fetchAllowlistedFeed(RSS_FEED_URL);
  if (xml.length > MAX_FEED_BYTES) {
    throw new Error('YouTube RSS payload exceeded size limit.');
  }
  const videos = parseYoutubeRss(xml);
  if (videos.length === 0) {
    throw new Error('No valid videos found in YouTube RSS feed.');
  }

  const nextState = {
    lastSyncedAt: new Date().toISOString(),
    videos,
  };
  saveStore(storeFile, nextState);
  memoryCache = nextState;
  return nextState;
}

/**
 * Mounts public read-only GET /api/youtube-videos endpoint backed by YouTube's
 * official channel RSS feed with automatic 10-minute background refresh and
 * stale-check awaiting so newly published videos appear immediately.
 */
export function attachYoutubeVideosApi(app, rootDir) {
  const storeFile = getStoreFile(rootDir);
  memoryCache = loadStore(storeFile);
  void dbGetKv('youtube_videos').then((remote) => {
    if (remote && Array.isArray(remote.videos) && remote.videos.length > 0) {
      const valid = remote.videos.filter((v) => v && VIDEO_ID_RE.test(v.id));
      if (valid.length > 0) {
        const localMs = memoryCache?.lastSyncedAt ? Date.parse(memoryCache.lastSyncedAt) : 0;
        const remoteMs = typeof remote.lastSyncedAt === 'string' ? Date.parse(remote.lastSyncedAt) : 0;
        if (remoteMs >= localMs) {
          memoryCache = { lastSyncedAt: remote.lastSyncedAt || null, videos: valid.slice(0, MAX_VIDEOS) };
        }
      }
    }
  });

  const runSyncIfNeeded = (force = false) => {
    const now = Date.now();
    const lastMs = memoryCache?.lastSyncedAt ? Date.parse(memoryCache.lastSyncedAt) : 0;
    const isStale = !lastMs || now - lastMs > REFRESH_INTERVAL_MS;
    const cooldownOk = now - lastAttemptMs > (force ? MANUAL_REFRESH_COOLDOWN_MS : REFRESH_INTERVAL_MS);

    if (inflightSync) return inflightSync;
    if (!force && !isStale) return null;
    if (!cooldownOk) return null;

    lastAttemptMs = now;
    inflightSync = syncYoutubeFeed(storeFile)
      .catch((err) => {
        console.warn('[youtube-sync] Feed refresh failed, keeping cached videos:', err?.message || err);
        return memoryCache;
      })
      .finally(() => {
        inflightSync = null;
      });
    return inflightSync;
  };

  // Warm cache shortly after startup and keep syncing automatically in the background
  setTimeout(() => {
    void runSyncIfNeeded(true);
  }, 1500).unref?.();

  const timer = setInterval(() => {
    void runSyncIfNeeded(false);
  }, REFRESH_INTERVAL_MS);
  timer.unref?.();

  app.get('/api/youtube-videos', async (req, res) => {
    const force = req.query.refresh === '1';
    const pending = runSyncIfNeeded(force);
    if (pending) {
      let timerId;
      await Promise.race([
        pending,
        new Promise((resolve) => {
          timerId = setTimeout(resolve, AWAIT_SYNC_TIMEOUT_MS);
        }),
      ]);
      if (timerId) clearTimeout(timerId);
    }

    const state = memoryCache || loadStore(storeFile);
    res.setHeader(
      'Cache-Control',
      force ? 'no-store' : 'public, max-age=60, stale-while-revalidate=120'
    );
    res.json({
      ok: true,
      channelId: YOUTUBE_CHANNEL_ID,
      channelUrl: YOUTUBE_CHANNEL_URL,
      channelHandle: YOUTUBE_HANDLE,
      lastSyncedAt: state.lastSyncedAt,
      videos: state.videos,
    });
  });
}
