export interface YouTubeVideoItem {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  publishedAt: string;
  isShort: boolean;
}

export const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;

// Verified live videos from UCJXsmcBnmzgo2TFO2RXetBg used strictly as cold-start fallback
export const FALLBACK_YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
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

const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedVideos: YouTubeVideoItem[] | null = null;
let cachedAtMs = 0;
let inflightFetch: Promise<YouTubeVideoItem[]> | null = null;

/**
 * Fetches live videos from /api/youtube-videos with a lightweight shared in-memory
 * cache so navigating across pages stays instant while refreshing automatically.
 */
export async function fetchLatestYouTubeVideos(force = false): Promise<YouTubeVideoItem[]> {
  const now = Date.now();
  if (!force && cachedVideos && now - cachedAtMs < CACHE_TTL_MS) {
    return cachedVideos;
  }
  if (!force && inflightFetch) {
    return inflightFetch;
  }

  inflightFetch = fetch('/api/youtube-videos', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { ok?: boolean; videos?: YouTubeVideoItem[] } | null) => {
      if (data?.ok && Array.isArray(data.videos)) {
        const safe = data.videos.filter((v) => v && VIDEO_ID_RE.test(v.id));
        if (safe.length > 0) {
          cachedVideos = safe;
          cachedAtMs = Date.now();
          return safe;
        }
      }
      return cachedVideos || FALLBACK_YOUTUBE_VIDEOS;
    })
    .catch(() => cachedVideos || FALLBACK_YOUTUBE_VIDEOS)
    .finally(() => {
      inflightFetch = null;
    });

  return inflightFetch;
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'you', 'our', 'are', 'but',
  'not', 'get', 'how', 'why', 'what', 'when', 'who', 'can', 'will', 'all', 'into', 'out',
  'about', 'more', 'best', 'top', 'india', 'indian', 'page', 'guide', 'agency', 'company',
  'services', 'service', 'supreme', 'metrix', 'marketing', 'digital', 'decoded', 'still',
  'actually', 'work', 'works', 'using', 'used', 'need', 'vs', 'over', 'city', 'cities',
]);

// Related keyword clusters so new uploads automatically match related pages
const SYNONYM_CLUSTERS: string[][] = [
  ['meta', 'facebook', 'instagram', 'reels', 'odax', 'advantage', 'boost'],
  ['lead', 'leads', 'enquiry', 'enquiries', 'cpl', 'cpql', 'qualification', 'qualified', 'junk', 'fake'],
  ['result', 'results', 'roi', 'roas', 'cac', 'conversion', 'converting', 'sales', 'paying', 'customers', 'closing'],
  ['competitor', 'competitors', 'discover', 'discovered', 'visibility', 'stand', 'competition', 'brand'],
  ['growth', 'grow', 'scale', 'scaling', 'business', 'opportunity', 'market', 'approach'],
  ['creative', 'creatives', 'hook', 'hooks', 'video', 'ad', 'ads', 'fatigue', 'testing'],
  ['audience', 'targeting', 'clarity', 'pixel', 'capi', 'tracking', 'attribution', 'learning'],
  ['realestate', 'real', 'estate', 'property', 'builder', 'flat', 'plot', 'rera', 'broker', 'housing'],
  ['dubai', 'uae', 'offplan', 'nri', 'emirates'],
  ['wedding', 'weddings', 'bridal', 'sangeet', 'sufi', 'singer', 'decorator', 'banquet', 'marriage'],
  ['event', 'events', 'concert', 'party', 'birthday', 'corporate', 'gala', 'booking', 'bookings'],
  ['d2c', 'ecommerce', 'shopify', 'store', 'fashion', 'apparel', 'cod', 'rto', 'catalog'],
  ['crm', 'whatsapp', 'followup', 'automation', 'speed', 'pipeline'],
  ['clinic', 'healthcare', 'dental', 'derma', 'doctor', 'hospital', 'wellness'],
  ['school', 'admission', 'admissions', 'education', 'coaching', 'preschool'],
  ['gym', 'fitness', 'pilates', 'yoga', 'studio'],
  ['pricing', 'price', 'cost', 'fee', 'retainer', 'budget', 'cheap', 'spend', 'gst'],
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

function getRelevantClusters(tokens: Set<string>): number[] {
  const matched: number[] = [];
  SYNONYM_CLUSTERS.forEach((cluster, idx) => {
    if (cluster.some((term) => tokens.has(term))) {
      matched.push(idx);
    }
  });
  return matched;
}

export interface TopicMatchOptions {
  topic?: string;
  keywords?: string[];
  limit?: number;
}

export interface TopicMatchResult {
  videos: YouTubeVideoItem[];
  hasTopicMatch: boolean;
}

/**
 * Ranks live YouTube videos by topical relevance to the current page.
 * Newly uploaded channel videos are automatically prioritized on matching pages.
 */
export function rankVideosByTopic(
  allVideos: YouTubeVideoItem[],
  options: TopicMatchOptions = {}
): TopicMatchResult {
  const limit = options.limit ?? 3;
  const queryParts = [options.topic || '', ...(options.keywords || [])].join(' ');
  const queryTokens = new Set(tokenize(queryParts));

  if (queryTokens.size === 0 || allVideos.length === 0) {
    return {
      videos: allVideos.slice(0, limit),
      hasTopicMatch: false,
    };
  }

  const queryClusters = getRelevantClusters(queryTokens);

  const scored = allVideos.map((video, index) => {
    const titleTokens = new Set(tokenize(video.title));
    const descTokens = new Set(tokenize(video.description));
    const titleClusters = new Set(getRelevantClusters(titleTokens));
    const descClusters = new Set(getRelevantClusters(descTokens));

    let score = 0;

    // Direct keyword matches (strongest signal)
    for (const token of queryTokens) {
      if (token.length < 3) continue;
      if (titleTokens.has(token)) score += 6;
      else if (descTokens.has(token)) score += 2.5;
    }

    // Synonym cluster matches (e.g. Facebook/Instagram <-> Meta Ads, enquiry <-> leads)
    for (const clusterIdx of queryClusters) {
      if (titleClusters.has(clusterIdx)) score += 4;
      else if (descClusters.has(clusterIdx)) score += 2;
    }

    // Subtle bonus for specific multi-word differentiators so non-generic videos win on exact topics
    const specificityPenalty =
      queryTokens.has('competitor') || queryTokens.has('competitors')
        ? titleTokens.has('competitors')
          ? 8
          : 0
        : queryTokens.has('results') || queryTokens.has('leads') || queryTokens.has('lead')
          ? titleTokens.has('results')
            ? 6
            : descTokens.has('leads')
              ? 4
              : 0
          : queryTokens.has('growth') || queryTokens.has('scale') || queryTokens.has('scaling')
            ? titleTokens.has('growth')
              ? 6
              : 0
            : 0;

    score += specificityPenalty;

    // Tiny recency tie-breaker (index 0 is newest)
    const tieBreak = Math.max(0, (allVideos.length - index) * 0.05);

    return { video, score: score + tieBreak, rawScore: score };
  });

  scored.sort((a, b) => b.score - a.score);

  const bestScore = scored[0]?.rawScore ?? 0;
  return {
    videos: scored.slice(0, limit).map((s) => s.video),
    hasTopicMatch: bestScore >= 4,
  };
}
