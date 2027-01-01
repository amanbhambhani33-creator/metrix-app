import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { resolveDataFile, writeJsonAtomic } from './server-data-dir.mjs';
import { dbGetKv, dbSetKv } from './server-db.mjs';

const DEFAULT_CHECK_INTERVAL_HOURS = 6;
const FEED_TIMEOUT_MS = 8000;
const MAX_FEED_BYTES = 1_500_000;
const MAX_ITEMS_PER_FEED = 12;
const MAX_LOGS = 60;
const MAX_ALERTS = 30;

export const UPDATE_CATEGORIES = [
  'Meta Ads Manager',
  'Business Suite',
  'Policies & Laws',
  'AI & Advantage+',
  'Lead Generation',
  'WhatsApp Ads',
  'Measurement & CAPI',
];

export const UPDATE_STATUSES = [
  'Officially Confirmed',
  'Officially Announced — Rolling Out',
  'Regulatory Update',
  'Under Verification',
];

export const ADOPTION_TYPES = ['Mandatory', 'Optional', 'Beta', 'Recommendation'];

export const WORKFLOW_STATES = [
  'pending_review',
  'approved',
  'scheduled',
  'published',
  'rejected',
  'archived',
];

const MONITORED_SOURCES = [
  {
    id: 'meta-newsroom-rss',
    name: 'Meta Newsroom',
    url: 'https://about.fb.com/news/feed/',
    siteUrl: 'https://about.fb.com/news/',
    type: 'rss',
    defaultCategory: 'AI & Advantage+',
    jurisdiction: 'Global',
    enabled: true,
    note: 'Official Meta RSS feed (probed HTTP 200 application/rss+xml).',
  },
  {
    id: 'meta-developers-atom',
    name: 'Meta for Developers Blog',
    url: 'https://developers.facebook.com/blog/feed/',
    siteUrl: 'https://developers.facebook.com/docs/',
    type: 'atom',
    defaultCategory: 'Measurement & CAPI',
    jurisdiction: 'Global',
    enabled: true,
    note: 'Official Meta Developer Atom feed (probed HTTP 200 application/atom+xml).',
  },
  {
    id: 'asci-india-rss',
    name: 'ASCI India',
    url: 'https://www.ascionline.in/feed/',
    siteUrl: 'https://www.ascionline.in/',
    type: 'rss',
    defaultCategory: 'Policies & Laws',
    jurisdiction: 'India',
    enabled: true,
    note: 'Official ASCI RSS feed covering Indian advertising standards & disclosures.',
  },
  {
    id: 'meta-business-news-manual',
    name: 'Meta for Business News',
    url: 'https://www.facebook.com/business/news',
    siteUrl: 'https://www.facebook.com/business/',
    type: 'manual',
    defaultCategory: 'Meta Ads Manager',
    jurisdiction: 'Global',
    enabled: false,
    note: 'HTML page only (no public RSS verified) — use Manual Intake for verified announcements.',
  },
  {
    id: 'meta-business-help-manual',
    name: 'Meta Business Help Center',
    url: 'https://www.facebook.com/business/help',
    siteUrl: 'https://www.facebook.com/business/help',
    type: 'manual',
    defaultCategory: 'Policies & Laws',
    jurisdiction: 'Global',
    enabled: false,
    note: 'Reference documentation — submit verified policy/help updates manually.',
  },
];

const SEEDED_UPDATES = [
  {
    id: 'seed-detailed-targeting-exclusions',
    slug: 'detailed-targeting-exclusions-removed',
    headline: 'Meta Removes Detailed Targeting Exclusions Across Ad Sets',
    category: 'AI & Advantage+',
    status: 'Officially Confirmed',
    adoptionType: 'Mandatory',
    workflowState: 'published',
    sourceName: 'Meta Business Help Center',
    officialUrl: 'https://www.facebook.com/business/help',
    jurisdiction: 'Global (Impacts India)',
    effectiveDate: '2025–2026 Rollout',
    legalStage: 'Platform Rule',
    publishedAt: '2026-12-23',
    discoveredAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    updatedAt: '2026-12-23T00:00:00.000Z',
    aiDrafted: false,
    whatChanged:
      'Meta deprecated and removed Detailed Targeting Exclusions (excluding specific interests, behaviors, or demographic nodes) inside ad sets. Custom Audience Exclusions remain available inside Audience Controls.',
    meaningForAdvertisers:
      'You can no longer stack negative interest lists to filter out unwanted viewers. Delivery relies on your hard Audience Controls (location, minimum age, language, Custom Audience Exclusions) and creative specificity.',
    indiaContext:
      'For Indian campaigns, replace old negative interest stacks with honest price/corridor anchoring inside creatives and Instant Forms, plus regularly refreshed Custom Audience Exclusions for past buyers or booked leads.',
    whoShouldCare:
      'All Meta Ads advertisers, performance marketing teams, real estate agencies, and D2C brands running prospecting campaigns.',
    recommendedActions: [
      'Audit existing templates and remove reliance on deprecated interest exclusions.',
      'Upload and maintain Custom Audience Exclusion lists (past customers, booked enquiries, internal staff).',
      'Use explicit creative callouts (city, budget tier, product fit) so mismatched users self-filter.',
    ],
    editorialDisclaimer:
      'Verified from Meta platform documentation on 23 December 2026. Check your specific Ads Manager Account Quality view for rollout nuances.',
  },
  {
    id: 'seed-advantage-plus-audience-controls',
    slug: 'advantage-plus-audience-controls-vs-suggestions',
    headline: 'Advantage+ Audience: Hard Controls vs Flexible AI Suggestions',
    category: 'AI & Advantage+',
    status: 'Officially Confirmed',
    adoptionType: 'Optional',
    workflowState: 'published',
    sourceName: 'Meta Business Help Center',
    officialUrl: 'https://www.facebook.com/business/help',
    jurisdiction: 'Global (Impacts India)',
    effectiveDate: 'Active',
    legalStage: 'Platform Rule',
    publishedAt: '2026-12-23',
    discoveredAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    updatedAt: '2026-12-23T00:00:00.000Z',
    aiDrafted: false,
    whatChanged:
      'Under Advantage+ Audience, Meta splits targeting inputs into hard Audience Controls (Locations, Minimum Age, Languages, Custom Audience Exclusions) and flexible Suggestions (Interests, Behaviors, Lookalikes, age/gender ranges above minimum) that AI may expand beyond.',
    meaningForAdvertisers:
      'Selecting an interest or lookalike under Advantage+ Audience no longer locks delivery strictly inside that audience—Meta expands automatically when its models expect stronger conversions.',
    indiaContext:
      'Protect city/radius boundaries and sales-team language parity using hard Audience Controls. In India, never leave Location open to pan-India if your showroom, property project, or delivery zone serves only specific cities.',
    whoShouldCare:
      'Local businesses, real estate launches, regional service providers, and Indian D2C media buyers.',
    recommendedActions: [
      'Double-check Locations, Minimum Age, and Languages inside Audience Controls before publishing.',
      'Treat interests and lookalikes as initial hints rather than rigid buyer fences.',
      'Feed clean CAPI conversion signals so Advantage+ expands toward serious buyers, not junk clicks.',
    ],
    editorialDisclaimer:
      'Verified from Meta Business Help Center documentation on 23 December 2026.',
  },
  {
    id: 'seed-attribution-window-1day-view',
    slug: 'meta-ads-insights-api-1-day-view-attribution',
    headline: 'Meta Deprecates 7-Day and 28-Day View-Through Windows in Ads Insights API',
    category: 'Measurement & CAPI',
    status: 'Officially Confirmed',
    adoptionType: 'Mandatory',
    workflowState: 'published',
    sourceName: 'Meta Developer Documentation',
    officialUrl: 'https://developers.facebook.com/docs/',
    jurisdiction: 'Global (Impacts India)',
    effectiveDate: 'Active in API',
    legalStage: 'Platform Rule',
    publishedAt: '2026-12-23',
    discoveredAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    updatedAt: '2026-12-23T00:00:00.000Z',
    aiDrafted: false,
    whatChanged:
      'Meta removed 7-day view and 28-day view attribution windows from the Ads Insights API, leaving 1-day view as the active view-through window. Standard default reporting centers on 7-day click (link clicks), 1-day engage-through, and 1-day view.',
    meaningForAdvertisers:
      'Custom dashboards or Partnership Ad reports relying on older multi-day view windows will show fewer view-through conversions—reflecting a measurement change, not necessarily lower sales.',
    indiaContext:
      'For Indian high-ticket categories (real estate, weddings, B2B) and D2C COD brands, always measure actual CRM revenue and net delivered orders alongside Ads Manager attribution.',
    whoShouldCare:
      'Analytics leads, agencies running Partnership Ads, BI teams using Meta Insights API, and D2C founders.',
    recommendedActions: [
      'Update automated reporting scripts to stop requesting deprecated 7d_view / 28d_view fields.',
      'Separate link-click conversions from engage-through and 1-day view reporting.',
      'Track blended MER and CRM-verified close rates for real business truth.',
    ],
    editorialDisclaimer:
      'Verified against Meta attribution update documentation on 23 December 2026. Interface options may vary slightly by ad account.',
  },
  {
    id: 'seed-learning-phase-significant-edits',
    slug: 'meta-learning-phase-significant-edits-rules',
    headline: 'Refresher: Which Meta Ads Edits Always Reset the Learning Phase',
    category: 'Meta Ads Manager',
    status: 'Officially Confirmed',
    adoptionType: 'Recommendation',
    workflowState: 'published',
    sourceName: 'Meta Business Help Center',
    officialUrl: 'https://www.facebook.com/business/help',
    jurisdiction: 'Global (Impacts India)',
    effectiveDate: 'Active',
    legalStage: 'Platform Rule',
    publishedAt: '2026-12-23',
    discoveredAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    updatedAt: '2026-12-23T00:00:00.000Z',
    aiDrafted: false,
    whatChanged:
      'Meta confirms ad sets typically need ~50 optimization events within 7 days to exit learning. Changing creative, changing the optimization event, adding new ads, making major targeting shifts, or pausing for 7+ days always resets learning; budget/bid changes reset learning depending on magnitude.',
    meaningForAdvertisers:
      'Frequent reactive edits trap campaigns in Learning Limited, driving unstable CPMs and unreliable CPL/CPA comparisons.',
    indiaContext:
      'During Indian festive peaks (Diwali, Navratri, wedding muhurat windows), prepare tested creatives 2–3 weeks ahead so you do not have to rebuild ad sets mid-peak.',
    whoShouldCare:
      'Media buyers, in-house marketing teams, and business owners requesting daily campaign tweaks.',
    recommendedActions: [
      'Consolidate overlapping ad sets to give each conversion bucket enough weekly event volume.',
      'Batch planned optimizations into a predictable weekly window instead of daily edits.',
      'Scale budgets gradually rather than doubling spend overnight.',
    ],
    editorialDisclaimer:
      'Confirmed via Meta Business Help Center (About significant edits and the learning phase) checked 23 December 2026.',
  },
  {
    id: 'seed-special-ad-categories-whatsapp',
    slug: 'special-ad-categories-financial-services-whatsapp-status',
    headline: 'Special Ad Categories: Financial Products Expansion & WhatsApp Status Eligibility',
    category: 'WhatsApp Ads',
    status: 'Officially Confirmed',
    adoptionType: 'Mandatory',
    workflowState: 'published',
    sourceName: 'Meta Business Help Center',
    officialUrl: 'https://www.facebook.com/business/help',
    jurisdiction: 'US/Canada & Global',
    effectiveDate: 'Active',
    legalStage: 'Platform Rule',
    publishedAt: '2026-12-23',
    discoveredAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    updatedAt: '2026-12-23T00:00:00.000Z',
    aiDrafted: false,
    whatChanged:
      'Meta expanded the legacy “Credit” Special Ad Category to “Financial Products and Services” (banking, loans, insurance, investments, payments) and clarified WhatsApp Status ad eligibility for Housing, Employment, and Financial SAC campaigns applies only outside the US and Canada.',
    meaningForAdvertisers:
      'Misclassifying regulated offers risks ad rejections or account restrictions. Cross-border campaigns targeting US, Canada, or covered European audiences face locked age/gender, postal-code, and lookalike limits.',
    indiaContext:
      'Indian real estate developers, recruiters, and fintech advertisers running NRI/international campaigns must configure the target region’s SAC rules accurately and link a DPDP-compliant privacy policy on Instant Forms and WhatsApp flows.',
    whoShouldCare:
      'Real estate developers, financial/insurance brands, recruiters, and agencies running multi-country WhatsApp campaigns.',
    recommendedActions: [
      'Audit active campaigns for Housing, Employment, Financial, or Political classification.',
      'Separate India domestic campaigns from US/Canada/EU diaspora campaigns inside Ads Manager.',
      'Use non-discriminatory Instant Form pre-screening questions and CAPI feedback instead of demographic exclusion.',
    ],
    editorialDisclaimer:
      'Summary of Meta policy documentation checked 23 December 2026. Consult qualified legal counsel for regulated advertising compliance.',
  },
  {
    id: 'seed-asci-influencer-disclosure-india',
    slug: 'asci-india-influencer-disclosure-material-connection-reminder',
    headline: 'ASCI India Influencer Guidelines: Material Connections, AI Personas & Joint Liability',
    category: 'Policies & Laws',
    status: 'Regulatory Update',
    adoptionType: 'Mandatory',
    workflowState: 'published',
    sourceName: 'ASCI India',
    officialUrl: 'https://www.ascionline.in/',
    jurisdiction: 'India',
    effectiveDate: 'Active',
    legalStage: 'Self-Regulatory (CCPA Referral Risk)',
    publishedAt: '2026-12-23',
    discoveredAt: '2026-12-23',
    verifiedAt: '2026-12-23',
    updatedAt: '2026-12-23T00:00:00.000Z',
    aiDrafted: false,
    whatChanged:
      'ASCI requires upfront, unmistakable disclosures (#Ad, Advertisement, Sponsored, Collaboration/Partnership, Free gift, or platform Paid Partnership toggles) whenever any material connection exists—including barter, unsolicited gifts, stays, commissions, or employment ties. Virtual/AI influencers must disclose they are not human, and finance/health creators must display relevant credentials.',
    meaningForAdvertisers:
      'Burying #collab in hashtag blocks or using vague tags like #SPON breaches guidelines. Compliance responsibility rests jointly on both brand and influencer.',
    indiaContext:
      'Applies directly to Indian D2C, wellness, real estate, wedding, and local-creator collaborations. Persistent breaches or misleading claims can be referred to the Central Consumer Protection Authority (CCPA) under Indian consumer protection law.',
    whoShouldCare:
      'Indian brands, D2C founders, PR/creator teams, agencies running Partnership Ads, and influencers.',
    recommendedActions: [
      'Add an explicit ASCI compliance clause to every creator brief and paid/barter contract.',
      'Check disclosures appear in the first 2 caption lines and superimposed over Stories/Reels.',
      'Monitor live creator posts and request corrections immediately if disclosures are missing.',
    ],
    editorialDisclaimer:
      'Educational summary of ASCI guidance (ascionline.in) checked 23 December 2026. Not formal legal advice—verify regulated category requirements with legal counsel.',
  },
];

function sanitizeText(value, maxLen = 600) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function stripHtml(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function safeHttpsUrl(raw) {
  if (typeof raw !== 'string') return null;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    u.hash = '';
    return u.toString();
  } catch {
    return null;
  }
}

function slugify(text) {
  return String(text || 'update')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || `update-${Date.now().toString(36)}`;
}

function hashUrl(url) {
  return crypto.createHash('sha256').update(String(url || '').toLowerCase().replace(/\/+$/, '')).digest('hex');
}

function normalizeTitleTokens(title) {
  return new Set(
    String(title || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 2)
  );
}

function titleSimilarity(a, b) {
  const setA = normalizeTitleTokens(a);
  const setB = normalizeTitleTokens(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersect = 0;
  for (const t of setA) {
    if (setB.has(t)) intersect += 1;
  }
  return intersect / new Set([...setA, ...setB]).size;
}

function parseXmlTag(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(re);
  return match ? stripHtml(match[1]) : '';
}

function parseFeedEntries(xmlText, source) {
  const items = [];
  if (!xmlText || typeof xmlText !== 'string') return items;

  if (source.type === 'atom') {
    const entries = xmlText.match(/<entry[\s\S]*?<\/entry>/gi) || [];
    for (const entry of entries.slice(0, MAX_ITEMS_PER_FEED)) {
      const title = parseXmlTag(entry, 'title');
      const linkMatch = entry.match(/<link[^>]*href=["']([^"']+)["'][^>]*>/i);
      const url = safeHttpsUrl(linkMatch ? linkMatch[1] : '');
      const published =
        parseXmlTag(entry, 'published') || parseXmlTag(entry, 'updated') || new Date().toISOString();
      const summary = parseXmlTag(entry, 'summary') || parseXmlTag(entry, 'content');
      if (title && url) {
        items.push({ title, url, published, summary: summary.slice(0, 900) });
      }
    }
  } else {
    const rssItems = xmlText.match(/<item[\s\S]*?<\/item>/gi) || [];
    for (const item of rssItems.slice(0, MAX_ITEMS_PER_FEED)) {
      const title = parseXmlTag(item, 'title');
      const rawLink = parseXmlTag(item, 'link') || parseXmlTag(item, 'guid');
      const url = safeHttpsUrl(rawLink);
      const published = parseXmlTag(item, 'pubDate') || new Date().toISOString();
      const summary = parseXmlTag(item, 'description') || parseXmlTag(item, 'content:encoded');
      if (title && url) {
        items.push({ title, url, published, summary: summary.slice(0, 900) });
      }
    }
  }

  return items;
}

function isRelevantUpdate(title, summary, source) {
  if (source.id === 'asci-india-rss') return true;
  const hay = `${title} ${summary}`.toLowerCase();
  const keywords = [
    'ad ',
    'ads',
    'advertising',
    'advantage',
    'business suite',
    'ads manager',
    'whatsapp',
    'lead',
    'pixel',
    'conversions api',
    'capi',
    'attribution',
    'policy',
    'marketing',
    'reel',
    'instagram',
    'facebook',
    'commerce',
    'shop',
    'ai ',
    'meta business',
    'privacy',
    'creator',
    'partnership',
    'branded content',
  ];
  return keywords.some((kw) => hay.includes(kw));
}

function toIsoDate(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  return d.toISOString().slice(0, 10);
}

async function draftWithGemini({ title, summary, sourceName, officialUrl, defaultCategory, jurisdiction }) {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });
    const prompt = [
      'Summarize this official advertising/policy announcement for Indian business owners and marketers.',
      'Be strictly factual. Do NOT invent dates, numbers, or claims not supported by the source snippet.',
      `Source: ${sourceName} (${officialUrl})`,
      `Title: ${title}`,
      `Snippet: ${summary || '(No snippet provided — base strictly on the title and flag details requiring human verification.)'}`,
      `Suggested category: ${defaultCategory}`,
      `Jurisdiction: ${jurisdiction}`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      store: false,
      system_instruction:
        'You are a careful editorial analyst for Supreme Metrix, an Indian performance marketing agency. Draft concise, honest, human-reviewable summaries without guarantees or hype. Always return valid JSON.',
      input: prompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            category: { type: 'string', enum: UPDATE_CATEGORIES },
            status: { type: 'string', enum: UPDATE_STATUSES },
            adoptionType: { type: 'string', enum: ADOPTION_TYPES },
            whatChanged: { type: 'string' },
            meaningForAdvertisers: { type: 'string' },
            indiaContext: { type: 'string' },
            whoShouldCare: { type: 'string' },
            recommendedActions: { type: 'array', items: { type: 'string' } },
          },
          required: [
            'category',
            'status',
            'adoptionType',
            'whatChanged',
            'meaningForAdvertisers',
            'indiaContext',
            'whoShouldCare',
            'recommendedActions',
          ],
        },
      },
    });

    const outputs = interaction?.outputs || [];
    const textPart = outputs.find((o) => o && typeof o.text === 'string');
    if (!textPart?.text) return null;
    const parsed = JSON.parse(textPart.text);
    return {
      category: UPDATE_CATEGORIES.includes(parsed.category) ? parsed.category : defaultCategory,
      status: UPDATE_STATUSES.includes(parsed.status) ? parsed.status : 'Under Verification',
      adoptionType: ADOPTION_TYPES.includes(parsed.adoptionType) ? parsed.adoptionType : 'Recommendation',
      whatChanged: sanitizeText(parsed.whatChanged, 900),
      meaningForAdvertisers: sanitizeText(parsed.meaningForAdvertisers, 900),
      indiaContext: sanitizeText(parsed.indiaContext, 900),
      whoShouldCare: sanitizeText(parsed.whoShouldCare, 400),
      recommendedActions: Array.isArray(parsed.recommendedActions)
        ? parsed.recommendedActions.map((a) => sanitizeText(a, 240)).filter(Boolean).slice(0, 5)
        : [],
    };
  } catch (err) {
    console.warn('[meta-updates] Gemini drafting skipped:', err?.message || 'error');
    return null;
  }
}

export function attachMetaUpdatesEngine(app, {
  rootDir,
  routeMeta,
  requireAdminAuth,
  setPrivateNoStoreHeaders,
  growthEngine,
}) {
  const storeFile = resolveDataFile(rootDir, 'meta-updates-store.json');

  const intervalHours = Math.max(
    1,
    Math.min(72, Number(process.env.UPDATE_CHECK_INTERVAL_HOURS) || DEFAULT_CHECK_INTERVAL_HOURS)
  );

  let store = loadStore();
  let checkInProgress = false;

  function createInitialStore() {
    return {
      items: SEEDED_UPDATES.map((item) => ({
        ...item,
        urlHash: hashUrl(`${item.officialUrl}#${item.slug}`),
      })),
      sourceCheckLogs: [],
      alerts: [],
      duplicatesDetected: 0,
      lastSuccessfulCheckAt: null,
      lastCheckAttemptAt: null,
    };
  }

  function loadStore() {
    try {
      if (fs.existsSync(storeFile)) {
        const parsed = JSON.parse(fs.readFileSync(storeFile, 'utf8'));
        if (parsed && Array.isArray(parsed.items)) {
          return {
            items: parsed.items,
            sourceCheckLogs: Array.isArray(parsed.sourceCheckLogs) ? parsed.sourceCheckLogs : [],
            alerts: Array.isArray(parsed.alerts) ? parsed.alerts : [],
            duplicatesDetected: Number(parsed.duplicatesDetected) || 0,
            lastSuccessfulCheckAt: parsed.lastSuccessfulCheckAt || null,
            lastCheckAttemptAt: parsed.lastCheckAttemptAt || null,
          };
        }
      }
    } catch {
      // fall through to seeded state
    }
    const initial = createInitialStore();
    saveStore(initial);
    return initial;
  }

  function saveStore(data = store) {
    void dbSetKv('meta_updates', data);
    try {
      writeJsonAtomic(storeFile, data, { mode: 0o600 });
    } catch (err) {
      console.warn('[meta-updates] Could not persist store to disk:', err?.message || 'error');
    }
  }

  // Hydrate latest state from MySQL if available
  void dbGetKv('meta_updates').then((remote) => {
    if (remote && Array.isArray(remote.items) && remote.items.length > 0) {
      store = remote;
      syncPublishedToRouteMeta();
    }
  });

  function syncPublishedToRouteMeta() {
    if (!routeMeta || typeof routeMeta !== 'object') return;
    routeMeta['/meta-ads-updates'] = {
      title: 'Meta Ads Updates & Intelligence | Supreme Metrix',
      description:
        'Verified Meta Ads Manager, Business Suite, Advantage+, Lead Ads, WhatsApp, CAPI, and Indian ASCI advertising policy updates explained for Indian businesses.',
    };
    for (const item of store.items) {
      if (item.workflowState === 'published' && item.slug) {
        const raw = String(item.headline || '').trim();
        const shortTitle =
          raw.length <= 44 ? raw : raw.slice(0, 44).replace(/\s+\S*$/, '').trim();
        routeMeta[`/meta-ads-updates/${item.slug}`] = {
          title: `${shortTitle} | Supreme Metrix`,
          description: sanitizeText(item.whatChanged || item.meaningForAdvertisers, 155),
        };
      }
    }
  }

  syncPublishedToRouteMeta();

  function addAlert(type, message) {
    store.alerts.unshift({
      id: `alt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      message,
      createdAt: new Date().toISOString(),
    });
    if (store.alerts.length > MAX_ALERTS) store.alerts.length = MAX_ALERTS;
  }

  function isDuplicate(url, title) {
    const candidateHash = hashUrl(url);
    for (const existing of store.items) {
      if (existing.urlHash && existing.urlHash === candidateHash) return true;
      if (existing.officialUrl && hashUrl(existing.officialUrl) === candidateHash) return true;
      if (titleSimilarity(existing.headline, title) >= 0.78) return true;
    }
    return false;
  }

  async function runSourceChecks({ trigger = 'scheduled' } = {}) {
    if (checkInProgress) {
      return { ok: false, status: 409, message: 'A source check is already running.' };
    }
    checkInProgress = true;
    const startedAt = new Date().toISOString();
    store.lastCheckAttemptAt = startedAt;

    let newDrafts = 0;
    let duplicates = 0;
    let failedSources = 0;
    let succeededSources = 0;

    try {
      for (const source of MONITORED_SOURCES.filter((s) => s.enabled)) {
        const logEntry = {
          id: `log-${Date.now().toString(36)}-${source.id}`,
          sourceId: source.id,
          sourceName: source.name,
          checkedAt: new Date().toISOString(),
          trigger,
          ok: false,
          itemsFetched: 0,
          newDrafts: 0,
          duplicates: 0,
          error: null,
        };

        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);
          const resp = await fetch(source.url, {
            signal: controller.signal,
            headers: {
              'User-Agent': 'SupremeMetrix-UpdatesMonitor/1.0 (+https://suprememetrix.com/meta-ads-updates)',
              Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9',
            },
          });
          clearTimeout(timer);

          if (!resp.ok) {
            throw new Error(`HTTP ${resp.status}`);
          }
          const rawText = (await resp.text()).slice(0, MAX_FEED_BYTES);
          const entries = parseFeedEntries(rawText, source);
          logEntry.itemsFetched = entries.length;
          logEntry.ok = true;
          succeededSources += 1;

          for (const entry of entries) {
            if (!isRelevantUpdate(entry.title, entry.summary, source)) continue;
            if (isDuplicate(entry.url, entry.title)) {
              duplicates += 1;
              logEntry.duplicates += 1;
              store.duplicatesDetected += 1;
              continue;
            }

            const aiDraft = await draftWithGemini({
              title: entry.title,
              summary: entry.summary,
              sourceName: source.name,
              officialUrl: entry.url,
              defaultCategory: source.defaultCategory,
              jurisdiction: source.jurisdiction,
            });

            const uniqueSlugBase = slugify(entry.title);
            const slug = store.items.some((it) => it.slug === uniqueSlugBase)
              ? `${uniqueSlugBase}-${Date.now().toString(36).slice(-4)}`
              : uniqueSlugBase;

            const today = new Date().toISOString().slice(0, 10);
            const draftItem = {
              id: `upd-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
              slug,
              headline: sanitizeText(entry.title, 180),
              category: aiDraft?.category || source.defaultCategory,
              status: aiDraft?.status || 'Under Verification',
              adoptionType: aiDraft?.adoptionType || 'Recommendation',
              // Critical rule: AI/automated intake NEVER auto-publishes
              workflowState: 'pending_review',
              sourceName: source.name,
              officialUrl: entry.url,
              urlHash: hashUrl(entry.url),
              jurisdiction: source.jurisdiction,
              effectiveDate: 'Pending verification',
              legalStage: source.id === 'asci-india-rss' ? 'Self-Regulatory' : 'Platform Announcement',
              publishedAt: toIsoDate(entry.published),
              discoveredAt: today,
              verifiedAt: null,
              updatedAt: new Date().toISOString(),
              aiDrafted: Boolean(aiDraft),
              whatChanged:
                aiDraft?.whatChanged ||
                sanitizeText(entry.summary, 900) ||
                'Source item detected — review official link before publishing.',
              meaningForAdvertisers:
                aiDraft?.meaningForAdvertisers ||
                'Awaiting Supreme Metrix editorial review of practical advertiser impact.',
              indiaContext:
                aiDraft?.indiaContext ||
                'Awaiting verification of applicability to Indian advertisers.',
              whoShouldCare: aiDraft?.whoShouldCare || 'Meta Ads advertisers and agencies (verify scope).',
              recommendedActions: aiDraft?.recommendedActions?.length
                ? aiDraft.recommendedActions
                : ['Open the official source link and confirm details before advising clients.'],
              editorialDisclaimer:
                'Draft awaiting human verification by Supreme Metrix. Not published publicly until approved.',
            };

            store.items.unshift(draftItem);
            newDrafts += 1;
            logEntry.newDrafts += 1;
          }
        } catch (err) {
          failedSources += 1;
          logEntry.error = sanitizeText(err?.message || 'Fetch failed', 180);
          addAlert('source_error', `${source.name} check failed: ${logEntry.error}`);
        }

        store.sourceCheckLogs.unshift(logEntry);
        if (store.sourceCheckLogs.length > MAX_LOGS) store.sourceCheckLogs.length = MAX_LOGS;
      }

      if (succeededSources > 0) {
        store.lastSuccessfulCheckAt = new Date().toISOString();
      }
      if (newDrafts > 0) {
        addAlert(
          'new_updates',
          `${newDrafts} new update draft${newDrafts > 1 ? 's' : ''} awaiting verification.`
        );
      }

      saveStore();
      return {
        ok: true,
        status: 200,
        trigger,
        startedAt,
        succeededSources,
        failedSources,
        newDrafts,
        duplicates,
        geminiConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
      };
    } finally {
      checkInProgress = false;
    }
  }

  // Schedule server-side checks only (never browser timers)
  const intervalMs = intervalHours * 60 * 60 * 1000;
  const scheduledTimer = setInterval(() => {
    runSourceChecks({ trigger: 'scheduled' }).catch(() => {});
  }, intervalMs);
  if (typeof scheduledTimer.unref === 'function') scheduledTimer.unref();

  // ---- PUBLIC READ-ONLY ENDPOINTS (PUBLISHED ITEMS ONLY) ----
  app.get('/api/meta-updates', (req, res) => {
    const category = sanitizeText(req.query.category, 60);
    const status = sanitizeText(req.query.status, 60);
    const q = sanitizeText(req.query.q, 100).toLowerCase();

    let list = store.items
      .filter((item) => item.workflowState === 'published')
      .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));

    if (category && category !== 'All') {
      list = list.filter((item) => item.category === category);
    }
    if (status && status !== 'All') {
      list = list.filter((item) => item.status === status);
    }
    if (q) {
      list = list.filter((item) =>
        `${item.headline} ${item.whatChanged} ${item.indiaContext} ${item.category} ${item.sourceName}`
          .toLowerCase()
          .includes(q)
      );
    }

    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      ok: true,
      lastSuccessfulCheckAt: store.lastSuccessfulCheckAt,
      checkIntervalHours: intervalHours,
      categories: UPDATE_CATEGORIES,
      statuses: UPDATE_STATUSES,
      monitoredSources: MONITORED_SOURCES.map((s) => ({
        name: s.name,
        siteUrl: s.siteUrl,
        type: s.type,
        enabled: s.enabled,
      })),
      totalPublished: list.length,
      items: list.map(({ urlHash: _h, workflowState: _w, ...pub }) => pub),
    });
  });

  app.get('/api/meta-updates/:slug', (req, res) => {
    const slug = sanitizeText(req.params.slug, 100);
    const item = store.items.find(
      (entry) => entry.slug === slug && entry.workflowState === 'published'
    );
    if (!item) {
      res.status(404).json({ ok: false, error: 'Update not found.' });
      return;
    }
    const { urlHash: _h, workflowState: _w, ...pub } = item;
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({ ok: true, item: pub });
  });

  // ---- AUTHENTICATED ADMIN ENDPOINTS ----
  app.get('/api/seo-admin/meta-updates', requireAdminAuth, (_req, res) => {
    setPrivateNoStoreHeaders(res);
    const publishedCount = store.items.filter((i) => i.workflowState === 'published').length;
    const pendingCount = store.items.filter((i) => i.workflowState === 'pending_review').length;
    const failedChecks = store.sourceCheckLogs.filter((l) => !l.ok).length;

    res.json({
      ok: true,
      metrics: {
        totalItems: store.items.length,
        publishedArticles: publishedCount,
        awaitingVerification: pendingCount,
        failedSourceChecks: failedChecks,
        duplicatesDetected: store.duplicatesDetected,
        monitoredSources: MONITORED_SOURCES.filter((s) => s.enabled).length,
        lastSuccessfulCheckAt: store.lastSuccessfulCheckAt,
        lastCheckAttemptAt: store.lastCheckAttemptAt,
        checkIntervalHours: intervalHours,
        geminiConfigured: Boolean((process.env.GEMINI_API_KEY || '').trim()),
      },
      sources: MONITORED_SOURCES,
      items: store.items,
      sourceCheckLogs: store.sourceCheckLogs.slice(0, 25),
      alerts: store.alerts.slice(0, 15),
    });
  });

  app.post('/api/seo-admin/meta-updates/check', requireAdminAuth, async (_req, res) => {
    setPrivateNoStoreHeaders(res);
    const result = await runSourceChecks({ trigger: 'manual' });
    res.status(result.status || 200).json(result);
  });

  app.post('/api/seo-admin/meta-updates', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const body = req.body || {};
    const headline = sanitizeText(body.headline, 180);
    const officialUrl = safeHttpsUrl(body.officialUrl);
    if (headline.length < 6) {
      res.status(400).json({ ok: false, error: 'Headline must be at least 6 characters.' });
      return;
    }
    if (!officialUrl) {
      res.status(400).json({ ok: false, error: 'Please provide a valid official https:// URL.' });
      return;
    }

    const baseSlug = slugify(headline);
    const slug = store.items.some((i) => i.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString(36).slice(-4)}`
      : baseSlug;
    const today = new Date().toISOString().slice(0, 10);

    const newItem = {
      id: `upd-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      slug,
      headline,
      category: UPDATE_CATEGORIES.includes(body.category) ? body.category : 'Meta Ads Manager',
      status: UPDATE_STATUSES.includes(body.status) ? body.status : 'Under Verification',
      adoptionType: ADOPTION_TYPES.includes(body.adoptionType) ? body.adoptionType : 'Recommendation',
      workflowState: 'pending_review',
      sourceName: sanitizeText(body.sourceName, 100) || 'Official Source',
      officialUrl,
      urlHash: hashUrl(officialUrl),
      jurisdiction: sanitizeText(body.jurisdiction, 60) || 'India',
      effectiveDate: sanitizeText(body.effectiveDate, 60) || 'Pending verification',
      legalStage: sanitizeText(body.legalStage, 60) || 'Platform Announcement',
      publishedAt: toIsoDate(body.publishedAt || today),
      discoveredAt: today,
      verifiedAt: null,
      updatedAt: new Date().toISOString(),
      aiDrafted: false,
      whatChanged: sanitizeText(body.whatChanged, 1200) || 'Draft created for editorial review.',
      meaningForAdvertisers: sanitizeText(body.meaningForAdvertisers, 1200) || '',
      indiaContext: sanitizeText(body.indiaContext, 1200) || '',
      whoShouldCare: sanitizeText(body.whoShouldCare, 400) || '',
      recommendedActions: Array.isArray(body.recommendedActions)
        ? body.recommendedActions.map((a) => sanitizeText(a, 240)).filter(Boolean).slice(0, 6)
        : [],
      editorialDisclaimer:
        sanitizeText(body.editorialDisclaimer, 400) ||
        'Drafted for Supreme Metrix editorial verification.',
    };

    store.items.unshift(newItem);
    saveStore();
    res.status(201).json({ ok: true, item: newItem });
  });

  app.patch('/api/seo-admin/meta-updates/:id', requireAdminAuth, async (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 100);
    const item = store.items.find((entry) => entry.id === id);
    if (!item) {
      res.status(404).json({ ok: false, error: 'Update not found.' });
      return;
    }

    const body = req.body || {};
    if (typeof body.headline === 'string' && body.headline.trim().length >= 6) {
      item.headline = sanitizeText(body.headline, 180);
    }
    if (typeof body.officialUrl === 'string') {
      const checked = safeHttpsUrl(body.officialUrl);
      if (!checked) {
        res.status(400).json({ ok: false, error: 'Invalid official URL.' });
        return;
      }
      item.officialUrl = checked;
      item.urlHash = hashUrl(checked);
    }
    if (UPDATE_CATEGORIES.includes(body.category)) item.category = body.category;
    if (UPDATE_STATUSES.includes(body.status)) item.status = body.status;
    if (ADOPTION_TYPES.includes(body.adoptionType)) item.adoptionType = body.adoptionType;
    if (typeof body.sourceName === 'string') item.sourceName = sanitizeText(body.sourceName, 100);
    if (typeof body.jurisdiction === 'string') item.jurisdiction = sanitizeText(body.jurisdiction, 60);
    if (typeof body.effectiveDate === 'string') item.effectiveDate = sanitizeText(body.effectiveDate, 60);
    if (typeof body.legalStage === 'string') item.legalStage = sanitizeText(body.legalStage, 60);
    if (typeof body.whatChanged === 'string') item.whatChanged = sanitizeText(body.whatChanged, 1200);
    if (typeof body.meaningForAdvertisers === 'string') {
      item.meaningForAdvertisers = sanitizeText(body.meaningForAdvertisers, 1200);
    }
    if (typeof body.indiaContext === 'string') item.indiaContext = sanitizeText(body.indiaContext, 1200);
    if (typeof body.whoShouldCare === 'string') item.whoShouldCare = sanitizeText(body.whoShouldCare, 400);
    if (typeof body.editorialDisclaimer === 'string') {
      item.editorialDisclaimer = sanitizeText(body.editorialDisclaimer, 400);
    }
    if (Array.isArray(body.recommendedActions)) {
      item.recommendedActions = body.recommendedActions
        .map((a) => sanitizeText(a, 240))
        .filter(Boolean)
        .slice(0, 6);
    }

    const prevState = item.workflowState;
    if (WORKFLOW_STATES.includes(body.workflowState)) {
      item.workflowState = body.workflowState;
      if (body.workflowState === 'published' || body.workflowState === 'approved') {
        item.verifiedAt = new Date().toISOString().slice(0, 10);
      }
    }
    item.updatedAt = new Date().toISOString();

    syncPublishedToRouteMeta();
    saveStore();

    if (prevState !== 'published' && item.workflowState === 'published' && growthEngine?.pushIndexNow) {
      growthEngine.pushIndexNow({ force: false }).catch(() => {});
    }

    res.json({ ok: true, item });
  });

  app.delete('/api/seo-admin/meta-updates/:id', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 100);
    const idx = store.items.findIndex((entry) => entry.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Update not found.' });
      return;
    }
    store.items.splice(idx, 1);
    saveStore();
    res.json({ ok: true });
  });

  return {
    getPublishedItems: () => store.items.filter((i) => i.workflowState === 'published'),
    runSourceChecks,
  };
}
