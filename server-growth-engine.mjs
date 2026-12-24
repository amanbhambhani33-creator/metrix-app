import crypto from 'crypto';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 6000;
const MANUAL_PUSH_COOLDOWN_MS = 60 * 1000;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const GOOGLE_SUGGEST_HOST = 'https://suggestqueries.google.com/complete/search';

const KEYWORD_SEEDS = [
  {
    cluster: 'Meta Ads Agency India',
    seed: 'meta ads agency india',
    targetPath: '/best-meta-ads-agency-india',
  },
  {
    cluster: 'Meta Ads Expert & Guides',
    seed: 'how meta ads work',
    targetPath: '/how-meta-ads-work',
  },
  {
    cluster: 'Lead Generation Agency India',
    seed: 'lead generation agency india',
    targetPath: '/lead-generation',
  },
  {
    cluster: 'Real Estate Leads India',
    seed: 'real estate lead generation india',
    targetPath: '/real-estate-leads',
  },
  {
    cluster: 'Real Estate Meta Ads',
    seed: 'facebook ads for real estate india',
    targetPath: '/real-estate-meta-ads',
  },
  {
    cluster: 'Delhi NCR Meta Ads',
    seed: 'meta ads agency delhi',
    targetPath: '/digital-marketing-agency-delhi-ncr',
  },
  {
    cluster: 'Mumbai Meta Ads',
    seed: 'meta ads agency mumbai',
    targetPath: '/digital-marketing-agency-mumbai',
  },
  {
    cluster: 'Bengaluru Meta Ads',
    seed: 'meta ads agency bangalore',
    targetPath: '/digital-marketing-agency-bangalore',
  },
  {
    cluster: 'Facebook & Instagram Ads',
    seed: 'instagram ads agency india',
    targetPath: '/instagram-ads-agency',
  },
  {
    cluster: 'Wedding & Event Marketing',
    seed: 'wedding planner marketing india',
    targetPath: '/wedding-planner-marketing',
  },
  {
    cluster: 'Wedding Singer & Sufi Band Leads',
    seed: 'wedding singer sufi band marketing india',
    targetPath: '/wedding-singer-sufi-band-leads',
  },
  {
    cluster: 'Sangeet Singer Booking Ads',
    seed: 'sangeet night singer booking ads india',
    targetPath: '/wedding-singer-sufi-band-leads',
  },
  {
    cluster: 'Birthday Party Event Marketing',
    seed: 'birthday party event marketing india',
    targetPath: '/birthday-party-event-marketing',
  },
  {
    cluster: 'Kids Birthday Party Venue Ads',
    seed: 'kids birthday party venue ads india',
    targetPath: '/birthday-party-event-marketing',
  },
  {
    cluster: 'Multi-Business Owner Marketing',
    seed: 'marketing agency for multi business owners india',
    targetPath: '/multi-business-growth-marketing-agency',
  },
  {
    cluster: 'Corporate Event & Party Leads',
    seed: 'corporate event lead generation india',
    targetPath: '/corporate-event-party-lead-generation',
  },
];

const DAILY_CONTENT_ANGLES = [
  {
    topic: 'Exclusive Real Estate Leads vs Shared Property Portals',
    targetPath: '/insights/property-portals-vs-facebook-instagram-ads',
    linkedInHook:
      'Tired of calling the same property lead 10 other brokers just called? Here is how Indian builders switch from shared portals to exclusive Meta Ads buyer pipelines with CRM speed-to-lead.',
    instagramHook:
      'Stop paying for shared property leads that never answer. Build your own exclusive RERA-clear buyer pipeline on Instagram & Facebook.',
    googlePostTitle: 'Exclusive New Project Buyer Leads for Indian Builders',
    cta: 'Compare portals vs exclusive Meta Ads:',
  },
  {
    topic: 'Delhi NCR Real Estate & Local Business Lead Generation',
    targetPath: '/delhi-ncr-real-estate-leads',
    linkedInHook:
      'One broad Delhi NCR ad wastes budget fast. Golf Course Road, Dwarka Expressway, Noida Expressway, and South Delhi each convert with completely different hooks and qualification questions.',
    instagramHook:
      'Running one ad across all of Delhi NCR? Split Gurugram, Noida & Delhi micro-markets first to stop junk enquiries.',
    googlePostTitle: 'Corridor-Specific Meta Ads Across Delhi, Noida & Gurugram',
    cta: 'See the Delhi NCR playbook:',
  },
  {
    topic: 'How to Choose the Best Meta Ads Agency in India',
    targetPath: '/best-meta-ads-agency-india',
    linkedInHook:
      'Before hiring any Meta Ads agency in India, check 3 things: Do you own your Business Manager? Is Conversion API deduplicated? Are leads qualified before hitting your sales desk?',
    instagramHook:
      '3 red flags before paying any Meta Ads agency in India. Save this checklist before your next ad budget.',
    googlePostTitle: 'How Smart Brands Pick a Meta Ads Agency in India',
    cta: 'Read the full India checklist:',
  },
  {
    topic: 'How Meta Ads Work in 2026 (Without Wasting Budget on Boosts)',
    targetPath: '/how-meta-ads-work',
    linkedInHook:
      'Boosting posts chases likes, not buyers. Inside Meta Ads Manager, the first 3 seconds of your creative filter your audience, and Conversion API feeds real sales signals back into the auction.',
    instagramHook:
      'Still hitting the Boost Post button? Here is how the Meta Ads auction actually picks who sees your business.',
    googlePostTitle: 'Plain-English Guide: How Meta Ads Actually Work in India',
    cta: 'Read the guide:',
  },
  {
    topic: 'Tier-2 India Growth Cities: Lower CPM, High WhatsApp Intent',
    targetPath: '/digital-marketing-agency-tier-2-india',
    linkedInHook:
      'Everyone fights over metro CPMs while Jaipur, Indore, Lucknow, Surat, Kochi, Coimbatore, Dehradun, and Nagpur respond fast to local Hinglish Reels and instant WhatsApp replies.',
    instagramHook:
      'India’s next wave of high-intent buyers is in Tier-2 cities. Lower ad costs + faster WhatsApp replies.',
    googlePostTitle: 'Meta Ads Across 18+ Fast-Growing Indian Tier-2 Cities',
    cta: 'Explore Tier-2 city hubs:',
  },
  {
    topic: 'Mumbai, Pune & Bangalore Real Estate Buyer Pipelines',
    targetPath: '/mumbai-real-estate-leads',
    linkedInHook:
      'High-ticket property buyers in MMR, Bengaluru, and Pune evaluate carpet area, commute reality, and RERA clarity before ever sharing their number. Clear upfront creatives win better site visits.',
    instagramHook:
      'Want serious weekend site visits in Mumbai, Pune, or Bengaluru? Lead with RERA clarity, location, and starting ticket size.',
    googlePostTitle: 'Qualified Property Site-Visit Pipelines Across Tier-1 Metros',
    cta: 'See city-specific strategies:',
  },
  {
    topic: 'Luxury Wedding Planners, Artists & Event Booking Funnels',
    targetPath: '/wedding-planner-marketing',
    linkedInHook:
      'Big fat Indian wedding bookings start 5 to 9 months ahead of peak muhurat dates. Pairing feeder-city Reels with guest-count and budget screening keeps planners out of low-budget enquiries.',
    instagramHook:
      'Book high-budget wedding enquiries months ahead with guest-count & budget pre-screening on Instagram Ads.',
    googlePostTitle: 'Qualified Enquiries for Indian Wedding Planners & Decorators',
    cta: 'See the wedding marketing system:',
  },
];

const WHITE_HAT_AUTHORITY_CHECKLIST = [
  {
    platform: 'Google Business Profile',
    type: 'Local SEO & Brand Disambiguation',
    action: 'Verify exact name "Supreme Metrix" linking to https://suprememetrix.com and post weekly updates from /api/seo-growth-engine.',
  },
  {
    platform: 'LinkedIn Company Page',
    type: 'B2B Authority & AI Citation Signal',
    action: 'Post 3x weekly teardowns using exact spelling "Supreme Metrix" and linking back to matching SSR-tagged guide pages.',
  },
  {
    platform: 'Instagram & Facebook Pages',
    type: 'Meta Ecosystem & Social Search',
    action: 'Match exact bio spelling "Supreme Metrix | Meta Ads Agency India", pin https://suprememetrix.com, and post Reels matching daily angles.',
  },
  {
    platform: 'YouTube Channel',
    type: 'Google Search Video Carousel & Trust',
    action: 'Upload short explainers ("How Meta Ads Work", "Real Estate Meta Ads India") with https://suprememetrix.com in descriptions.',
  },
  {
    platform: 'Clutch / GoodFirms / DesignRush',
    type: 'High-Authority Agency Backlinks',
    action: 'Create verified agency profiles with consistent NAP (+91 9667173693) and exact domain https://suprememetrix.com.',
  },
  {
    platform: 'Justdial & IndiaMART',
    type: 'Indian Local Citation Signals',
    action: 'List "Supreme Metrix" under Digital Marketing & Lead Generation Services for Indian city search visibility.',
  },
  {
    platform: 'Client Website Credits & Case Studies',
    type: 'Organic Editorial Backlinks',
    action: 'Ask partner brands to credit "Marketing & Web by Supreme Metrix" linking naturally to https://suprememetrix.com.',
  },
];

/** @param {unknown} raw */
function sanitizeKeyword(raw) {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 90);
}

/** @param {string} val */
function isValidIndexNowKey(val) {
  return /^[A-Za-z0-9-]{8,128}$/.test(val);
}

/** @param {string} canonicalBase */
function isPublicProductionHost(canonicalBase) {
  try {
    const parsed = new URL(canonicalBase);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'suprememetrix.com' || parsed.hostname === 'www.suprememetrix.com')
    );
  } catch {
    return false;
  }
}

/**
 * @param {string} providedToken
 * @param {string} expectedToken
 * @returns {boolean}
 */
function timingSafeBearerMatch(providedToken, expectedToken) {
  const a = Buffer.from(providedToken, 'utf8');
  const b = Buffer.from(expectedToken, 'utf8');
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * @param {string} seed
 * @returns {Promise<string[]>}
 */
async function fetchGoogleIndiaSuggestions(seed) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const url = `${GOOGLE_SUGGEST_HOST}?client=firefox&hl=en&gl=in&q=${encodeURIComponent(seed)}`;
    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'SupremeMetrixSEOEngine/1.0',
        Accept: 'application/json',
      },
    });
    if (!response.ok) return [];
    const data = await response.json();
    if (!Array.isArray(data) || !Array.isArray(data[1])) return [];
    const seen = new Set();
    const cleaned = [];
    for (const item of data[1]) {
      const kw = sanitizeKeyword(item);
      if (!kw) continue;
      const lower = kw.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      cleaned.push(kw);
      if (cleaned.length >= 12) break;
    }
    return cleaned;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * @param {import('express').Express} app
 * @param {Record<string, { title: string; description: string }>} routeMeta
 * @param {() => string} getLastModDate
 */
export function attachGrowthEngine(app, routeMeta, getLastModDate) {
  const indexNowKeyRaw = (process.env.INDEXNOW_KEY || process.env.INDEXNOW_KEY1 || '').trim();
  const indexNowKey = isValidIndexNowKey(indexNowKeyRaw) ? indexNowKeyRaw : '';
  const canonicalHost = 'suprememetrix.com';
  const canonicalBase = `https://${canonicalHost}`;
  const isProd = process.env.NODE_ENV === 'production';

  /** @type {{ lastRefreshedAt: string | null; nextRefreshAt: string | null; status: string; totalKeywords: number; clusters: Array<{ cluster: string; seed: string; targetUrl: string; keywords: string[] }> }} */
  const keywordState = {
    lastRefreshedAt: null,
    nextRefreshAt: null,
    status: 'initializing',
    totalKeywords: 0,
    clusters: KEYWORD_SEEDS.map((s) => ({
      cluster: s.cluster,
      seed: s.seed,
      targetUrl: `${canonicalBase}${s.targetPath}`,
      keywords: [s.seed],
    })),
  };

  /** @type {{ configured: boolean; autoPushEnabled: boolean; lastPushAt: string | null; lastStatusCode: number | null; lastResult: string; pushedUrlCount: number; lastAttemptMs: number }} */
  const indexNowState = {
    configured: Boolean(indexNowKey),
    autoPushEnabled: Boolean(indexNowKey && isProd),
    lastPushAt: null,
    lastStatusCode: null,
    lastResult: indexNowKey
      ? isProd
        ? 'ready_scheduled'
        : 'ready_manual_only_in_dev'
      : 'not_configured_set_INDEXNOW_KEY',
    pushedUrlCount: 0,
    lastAttemptMs: 0,
  };

  let refreshRunning = false;
  async function refreshGoogleKeywords() {
    if (refreshRunning) return keywordState;
    refreshRunning = true;
    try {
      const uniqueAll = new Set();
      const updatedClusters = [];
      let fetchedCount = 0;

      for (const entry of KEYWORD_SEEDS) {
        const suggestions = await fetchGoogleIndiaSuggestions(entry.seed);
        const list = suggestions.length > 0 ? suggestions : [entry.seed];
        if (suggestions.length > 0) fetchedCount += 1;
        for (const kw of list) uniqueAll.add(kw.toLowerCase());
        updatedClusters.push({
          cluster: entry.cluster,
          seed: entry.seed,
          targetUrl: `${canonicalBase}${entry.targetPath}`,
          keywords: list,
        });
      }

      const now = new Date();
      keywordState.clusters = updatedClusters;
      keywordState.totalKeywords = uniqueAll.size;
      keywordState.lastRefreshedAt = now.toISOString();
      keywordState.nextRefreshAt = new Date(now.getTime() + ONE_DAY_MS).toISOString();
      keywordState.status = fetchedCount > 0 ? 'live_google_india_suggest' : 'fallback_seed_keywords';
    } finally {
      refreshRunning = false;
    }
    return keywordState;
  }

  /**
   * Push canonical URL list to IndexNow (Bing, Yahoo, DuckDuckGo, Yandex, Seznam, Naver, Copilot/ChatGPT Search).
   * @param {{ force?: boolean }} [opts]
   */
  async function pushIndexNow(opts = {}) {
    if (!indexNowKey) {
      return { ok: false, status: 400, message: 'INDEXNOW_KEY is not configured.' };
    }
    const nowMs = Date.now();
    if (!opts.force && indexNowState.lastAttemptMs > 0 && nowMs - indexNowState.lastAttemptMs < MANUAL_PUSH_COOLDOWN_MS) {
      return { ok: false, status: 429, message: 'IndexNow cooldown active. Try again in a minute.' };
    }
    indexNowState.lastAttemptMs = nowMs;

    const urlList = Object.keys(routeMeta).map((p) => `${canonicalBase}${p === '/' ? '/' : p}`);
    const payload = {
      host: canonicalHost,
      key: indexNowKey,
      keyLocation: `${canonicalBase}/${indexNowKey}.txt`,
      urlList,
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      indexNowState.lastPushAt = new Date().toISOString();
      indexNowState.lastStatusCode = response.status;
      indexNowState.pushedUrlCount = urlList.length;
      if (response.status === 200 || response.status === 202) {
        indexNowState.lastResult = 'accepted';
        return {
          ok: true,
          status: response.status,
          pushedUrlCount: urlList.length,
          message: 'Submitted canonical URLs to IndexNow (Bing, Yahoo, DuckDuckGo & AI search partners).',
        };
      }
      indexNowState.lastResult = `rejected_http_${response.status}`;
      return {
        ok: false,
        status: response.status,
        pushedUrlCount: urlList.length,
        message: `IndexNow responded with HTTP ${response.status}.`,
      };
    } catch {
      indexNowState.lastPushAt = new Date().toISOString();
      indexNowState.lastStatusCode = null;
      indexNowState.lastResult = 'network_error';
      return { ok: false, status: 502, message: 'Unable to reach IndexNow endpoint.' };
    } finally {
      clearTimeout(timeout);
    }
  }

  // Public IndexNow domain ownership verification file (served only when INDEXNOW_KEY env var is set)
  if (indexNowKey) {
    app.get(`/${indexNowKey}.txt`, (_req, res) => {
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.type('text/plain').send(indexNowKey);
    });
  }

  // Read-only live Google India keyword suggestions mapped to Supreme Metrix landing pages
  app.get('/api/seo-keywords', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      ok: true,
      brand: 'Supreme Metrix',
      region: 'IN',
      language: 'en-IN',
      status: keywordState.status,
      totalKeywords: keywordState.totalKeywords,
      lastRefreshedAt: keywordState.lastRefreshedAt,
      nextRefreshAt: keywordState.nextRefreshAt,
      clusters: keywordState.clusters,
      note: 'Discovered automatically every 24 hours from Google India autocomplete suggestions for editorial, landing-page, and social planning without keyword stuffing.',
    });
  });

  // Read-only IndexNow automation status (never exposes the key value)
  app.get('/api/indexnow/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.json({
      ok: true,
      engine: 'IndexNow (Bing, Yahoo, DuckDuckGo, Yandex, Seznam, Naver, ChatGPT/Copilot Search Ecosystem)',
      configured: indexNowState.configured,
      autoPushEnabled: indexNowState.autoPushEnabled,
      verificationFileReady: indexNowState.configured,
      lastPushAt: indexNowState.lastPushAt,
      lastStatusCode: indexNowState.lastStatusCode,
      lastResult: indexNowState.lastResult,
      pushedUrlCount: indexNowState.pushedUrlCount,
    });
  });

  // Protected manual IndexNow push trigger (fail-closed if SEO_ADMIN_TOKEN is unset)
  app.post('/api/indexnow/push', async (req, res) => {
    const adminToken = (process.env.SEO_ADMIN_TOKEN || '').trim();
    if (!adminToken) {
      res.status(503).json({
        ok: false,
        error: 'Manual IndexNow trigger is disabled until SEO_ADMIN_TOKEN is configured.',
      });
      return;
    }
    const authHeader = req.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!timingSafeBearerMatch(token, adminToken)) {
      res.status(401).json({ ok: false, error: 'Unauthorized.' });
      return;
    }
    const result = await pushIndexNow({ force: false });
    res.status(result.ok ? 200 : result.status).json(result);
  });

  // Unified 24/7 Growth Engine feed (daily catchy social/PR angles, live Google keywords, IndexNow & white-hat backlink checklist)
  app.get('/api/seo-growth-engine', (_req, res) => {
    const now = new Date();
    const startOfYear = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
    const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / ONE_DAY_MS);
    const todayAngle = DAILY_CONTENT_ANGLES[dayOfYear % DAILY_CONTENT_ANGLES.length];
    const tomorrowAngle = DAILY_CONTENT_ANGLES[(dayOfYear + 1) % DAILY_CONTENT_ANGLES.length];
    const todayUrl = `${canonicalBase}${todayAngle.targetPath}`;

    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      ok: true,
      brand: 'Supreme Metrix',
      canonicalSite: canonicalBase,
      sitemapLastMod: getLastModDate(),
      totalIndexedRoutes: Object.keys(routeMeta).length,
      automation: {
        googleKeywordRefreshInterval: '24h',
        keywordStatus: keywordState.status,
        keywordLastRefreshedAt: keywordState.lastRefreshedAt,
        keywordNextRefreshAt: keywordState.nextRefreshAt,
        indexNowConfigured: indexNowState.configured,
        indexNowAutoPushEnabled: indexNowState.autoPushEnabled,
        indexNowLastPushAt: indexNowState.lastPushAt,
        indexNowLastResult: indexNowState.lastResult,
      },
      platformsCovered: {
        google: 'SSR metadata, canonical non-www 301 consolidation, XML sitemap with real lastmod, JSON-LD graph, en-IN geo tags, Search Console.',
        bingAndYahoo: 'IndexNow instant ping automation + Bingbot & Yahoo Slurp allowed in robots.txt.',
        chatgptAndGemini: 'OAI-SearchBot, ChatGPT-User, GPTBot, Google-Extended, PerplexityBot, ClaudeBot, llms.txt, llms-full.txt, MCP Server Card & Markdown negotiation.',
        facebookAndInstagram: 'facebookexternalhit, FacebookBot, meta-externalagent, meta-externalfetcher allowed + 1200x630 OpenGraph preview cards.',
      },
      dailyPublishingPlan: {
        dateUtc: now.toISOString().slice(0, 10),
        today: {
          ...todayAngle,
          targetUrl: todayUrl,
          readyLinkedInPost: `${todayAngle.linkedInHook}\n\n${todayAngle.cta} ${todayUrl}`,
          readyInstagramCaption: `${todayAngle.instagramHook}\n\n${todayAngle.cta} ${todayUrl}\n\n#SupremeMetrix #MetaAdsIndia #RealEstateLeadsIndia #PerformanceMarketingIndia #LeadGenerationIndia`,
          readyGoogleBusinessPost: `${todayAngle.googlePostTitle} — ${todayAngle.linkedInHook}\n\nLearn more: ${todayUrl}`,
        },
        nextUp: {
          topic: tomorrowAngle.topic,
          targetUrl: `${canonicalBase}${tomorrowAngle.targetPath}`,
        },
      },
      liveGoogleIndiaKeywords: keywordState.clusters,
      whiteHatBacklinkChecklist: WHITE_HAT_AUTHORITY_CHECKLIST,
      rankingSafetyNote:
        'Automated spam backlink builders violate Google policies and risk de-indexing. Use the daily content angles and verified directory checklist above to build lasting authority across Google, Bing, Yahoo, ChatGPT, Gemini, Facebook, and Instagram.',
    });
  });

  // Schedule 24/7 background tasks cleanly (unref timers so container shutdown is instant)
  const bootKeywordTimer = setTimeout(() => {
    refreshGoogleKeywords().catch(() => {});
  }, 2500);
  bootKeywordTimer.unref?.();

  const dailyKeywordInterval = setInterval(() => {
    refreshGoogleKeywords().catch(() => {});
  }, ONE_DAY_MS);
  dailyKeywordInterval.unref?.();

  if (indexNowKey && isProd) {
    const configuredAppUrl = (process.env.APP_URL || '').trim();
    const allowAutoPush = !configuredAppUrl || isPublicProductionHost(configuredAppUrl);
    if (allowAutoPush) {
      const bootIndexNowTimer = setTimeout(() => {
        pushIndexNow({ force: true }).catch(() => {});
      }, 10000);
      bootIndexNowTimer.unref?.();

      const dailyIndexNowInterval = setInterval(() => {
        pushIndexNow({ force: true }).catch(() => {});
      }, ONE_DAY_MS);
      dailyIndexNowInterval.unref?.();
    } else {
      indexNowState.autoPushEnabled = false;
      indexNowState.lastResult = 'skipped_non_production_app_url';
    }
  }

  return { keywordState, indexNowState, refreshGoogleKeywords, pushIndexNow };
}
