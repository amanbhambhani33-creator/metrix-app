import fs from 'fs';
import path from 'path';

/** @typedef {{ title: string; description: string }} RouteMetaEntry */

const LEGACY_REDIRECTS = {
  '/services/zoho-crm': '/services/crm-sales-automation',
  '/meta-ads': '/meta-ads-agency',
  '/best-meta-ads': '/how-meta-ads-work',
  '/bangalore-leads': '/bangalore-real-estate-leads',
  '/delhi-leads': '/delhi-ncr-real-estate-leads',
  '/mumbai-leads': '/mumbai-real-estate-leads',
  '/hyderabad-leads': '/hyderabad-real-estate-leads',
  '/pune-leads': '/pune-real-estate-leads',
  '/chennai-leads': '/chennai-real-estate-leads',
  '/kolkata-leads': '/kolkata-real-estate-leads',
  '/ahmedabad-leads': '/ahmedabad-real-estate-leads',
  '/wedding-planners': '/wedding-planner-marketing',
  '/marriage-bureau': '/marriage-bureau-marketing',
  '/artist-booking': '/artist-booking-event-marketing',
};

const NON_SERVICE_ROUTES = new Set([
  '/',
  '/about',
  '/contact',
  '/clients',
  '/work',
  '/industries',
  '/faqs',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
]);

/**
 * @param {string} rootDir
 * @returns {Record<string, RouteMetaEntry>}
 */
export function loadRouteMeta(rootDir) {
  const publicMeta = path.resolve(rootDir, 'public', 'route-meta.json');
  const distMeta = path.resolve(rootDir, 'dist', 'route-meta.json');
  try {
    const active = fs.existsSync(publicMeta) ? publicMeta : distMeta;
    if (fs.existsSync(active)) {
      return JSON.parse(fs.readFileSync(active, 'utf8'));
    }
  } catch {
    // fallback to empty object
  }
  return {};
}

/**
 * @param {import('express').Request} [req]
 * @returns {string}
 */
export function getSiteBase(req) {
  const configured = process.env.APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (req) {
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
    if (
      rawHost &&
      !rawHost.startsWith('localhost') &&
      !rawHost.startsWith('127.0.0.1') &&
      !rawHost.startsWith('0.0.0.0')
    ) {
      const rawProto = (req.get('x-forwarded-proto') || req.protocol || 'https')
        .split(',')[0]
        .trim();
      const proto = rawProto === 'http' || rawProto === 'https' ? rawProto : 'https';
      return `${proto}://${rawHost}`.replace(/\/+$/, '');
    }
  }
  return 'https://supremefinal.vercel.app';
}

/** @param {string} str */
function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** @param {string} str */
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** @param {string} routePath */
function getRoutePriority(routePath) {
  if (routePath === '/') return '1.0';
  if (
    routePath === '/clients' ||
    routePath === '/meta-ads-agency' ||
    routePath === '/meta-ads-services' ||
    routePath === '/real-estate-leads' ||
    routePath === '/wedding-planner-marketing'
  ) {
    return '0.95';
  }
  if (
    routePath.endsWith('-real-estate-leads') ||
    routePath.startsWith('/meta-ads-') ||
    routePath === '/how-meta-ads-work' ||
    routePath === '/wedding-marketing' ||
    routePath === '/destination-wedding-marketing' ||
    routePath === '/artist-booking-event-marketing' ||
    routePath === '/wedding-decorator-marketing' ||
    routePath === '/marriage-bureau-marketing' ||
    routePath === '/digital-marketing-agency-delhi-ncr' ||
    routePath === '/services' ||
    routePath === '/work' ||
    routePath === '/contact'
  ) {
    return '0.9';
  }
  if (
    routePath === '/privacy-policy' ||
    routePath === '/terms-and-conditions' ||
    routePath === '/cookie-policy'
  ) {
    return '0.4';
  }
  return '0.85';
}

/**
 * @param {string} html
 * @param {string} reqPath
 * @param {Record<string, RouteMetaEntry>} routeMeta
 * @param {string} siteBase
 * @returns {{ html: string; isKnownRoute: boolean }}
 */
export function injectRouteSeo(html, reqPath, routeMeta, siteBase) {
  const cleanPath = reqPath === '/' ? '/' : reqPath.replace(/\/+$/, '');
  const meta = routeMeta[cleanPath];
  const ogImageUrl = `${siteBase}/assets/aistudio/Supreme_Metrix_Neon_Brand_Identity_734e8ff7.png`;

  if (!meta) {
    const noindexHtml = html.replace(
      /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    return { html: noindexHtml, isKnownRoute: false };
  }

  const canonicalUrl = `${siteBase}${cleanPath}`;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeOgImage = escapeHtmlAttr(ogImageUrl);

  const labelSlug =
    cleanPath === '/'
      ? 'Home'
      : cleanPath
          .split('/')
          .filter(Boolean)
          .pop()
          ?.replace(/-/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Page';

  /** @type {Array<Record<string, unknown>>} */
  const graphNodes = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${siteBase}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBase}/` },
        ...(cleanPath === '/'
          ? []
          : [{ '@type': 'ListItem', position: 2, name: labelSlug, item: canonicalUrl }]),
      ],
    },
  ];

  if (!NON_SERVICE_ROUTES.has(cleanPath)) {
    graphNodes.push({
      '@type': 'Service',
      name: meta.title.split('—')[0].split('|')[0].trim(),
      description: meta.description,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: 'Supreme Metrix',
        url: siteBase,
        telephone: '+91-9667173693',
      },
      areaServed: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad', 'India'],
    });
  }

  const ssrJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  }).replace(/<\/script>/gi, '<\\/script>');

  const gscCode = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const extraHeadTags = [
    '<meta property="og:locale" content="en_IN" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="author" content="Supreme Metrix" />',
    ...(gscCode
      ? [`<meta name="google-site-verification" content="${escapeHtmlAttr(gscCode)}" />`]
      : []),
    `<link rel="alternate" type="application/rss+xml" title="Supreme Metrix Growth Playbooks" href="${escapeHtmlAttr(siteBase)}/feed.xml" />`,
    `<script id="ssr-route-schema" type="application/ld+json">${ssrJsonLd}</script>`,
  ].join('\n    ');

  let enriched = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:image" content="${safeOgImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:image" content="${safeOgImage}" />`
    );

  if (siteBase !== 'https://supremefinal.vercel.app') {
    enriched = enriched.replace(/https:\/\/supremefinal\.vercel\.app/g, siteBase);
  }
  enriched = enriched.replace('</head>', `    ${extraHeadTags}\n  </head>`);
  return { html: enriched, isKnownRoute: true };
}

/**
 * @param {import('express').Response} res
 * @param {boolean} isKnownRoute
 * @param {string} siteBase
 */
export function setSeoHtmlHeaders(res, isKnownRoute, siteBase) {
  res.setHeader(
    'X-Robots-Tag',
    isKnownRoute
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, nofollow'
  );
  res.setHeader('Link', `<${siteBase}/llms.txt>; rel="alternate"; type="text/plain"`);
}

/**
 * @param {import('express').Express} app
 * @param {string} rootDir
 * @returns {Record<string, RouteMetaEntry>}
 */
export function applyBackendSeoMiddleware(app, rootDir) {
  const routeMeta = loadRouteMeta(rootDir);

  // Baseline SXO & security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Trailing-slash canonical 301 normalization
  app.use((req, res, next) => {
    if (
      req.method === 'GET' &&
      req.path.length > 1 &&
      req.path.endsWith('/') &&
      !req.path.startsWith('/api/')
    ) {
      const target = req.path.replace(/\/+$/, '');
      const queryIdx = req.url.indexOf('?');
      const query = queryIdx >= 0 ? req.url.slice(queryIdx) : '';
      res.redirect(301, `${target}${query}`);
      return;
    }
    next();
  });

  // Legacy & shorthand intent 301 redirects (preserves crawl equity & prevents 404s)
  for (const [fromPath, toPath] of Object.entries(LEGACY_REDIRECTS)) {
    app.get(fromPath, (_req, res) => {
      res.redirect(301, toPath);
    });
  }

  // Dynamic robots.txt with AI & LinkedIn crawler access
  app.get('/robots.txt', (req, res) => {
    const siteBase = getSiteBase(req);
    const lines = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      'User-agent: Googlebot',
      'Allow: /',
      'Disallow: /api/',
      '',
      'User-agent: Google-Extended',
      'Allow: /',
      '',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      '',
      'User-agent: ChatGPT-User',
      'Allow: /',
      '',
      'User-agent: GPTBot',
      'Allow: /',
      '',
      'User-agent: PerplexityBot',
      'Allow: /',
      '',
      'User-agent: ClaudeBot',
      'Allow: /',
      '',
      'User-agent: Applebot-Extended',
      'Allow: /',
      '',
      'User-agent: LinkedInBot',
      'Allow: /',
      '',
      'User-agent: Bingbot',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${siteBase}/sitemap.xml`,
      `# AI Knowledge Summary: ${siteBase}/llms.txt`,
      `# AI Full Knowledge Dossier: ${siteBase}/llms-full.txt`,
      `# RSS Guide Feed: ${siteBase}/feed.xml`,
    ];
    res.type('text/plain').send(lines.join('\n'));
  });

  // Dynamic XML Sitemap built cleanly from route-meta.json
  app.get('/sitemap.xml', (req, res) => {
    const siteBase = getSiteBase(req);
    const urls = Object.keys(routeMeta)
      .map(
        (routePath) =>
          `  <url><loc>${escapeXml(`${siteBase}${routePath}`)}</loc><priority>${getRoutePriority(routePath)}</priority></url>`
      )
      .join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    res.type('application/xml').send(xml);
  });

  // RSS 2.0 Feed of Supreme Metrix Core Guides & Vertical Playbooks (Google / LinkedIn / AI indexers)
  app.get('/feed.xml', (req, res) => {
    const siteBase = getSiteBase(req);
    const featuredPaths = Object.keys(routeMeta).filter(
      (p) =>
        p !== '/privacy-policy' &&
        p !== '/terms-and-conditions' &&
        p !== '/cookie-policy'
    );
    const itemsXml = featuredPaths
      .map((p) => {
        const entry = routeMeta[p];
        const link = `${siteBase}${p}`;
        return [
          '    <item>',
          `      <title>${escapeXml(entry.title)}</title>`,
          `      <link>${escapeXml(link)}</link>`,
          `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
          `      <description>${escapeXml(entry.description)}</description>`,
          '    </item>',
        ].join('\n');
      })
      .join('\n');

    const rss = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
      '  <channel>',
      '    <title>Supreme Metrix — Meta Ads, Real Estate, Wedding &amp; Growth Playbooks</title>',
      `    <link>${escapeXml(siteBase)}</link>`,
      `    <atom:link href="${escapeXml(`${siteBase}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
      '    <description>Performance marketing, Meta Ads, Tier-1 real estate lead generation, wedding planner, artist booking, and marriage bureau growth guides in India.</description>',
      '    <language>en-in</language>',
      itemsXml,
      '  </channel>',
      '</rss>',
    ].join('\n');

    res.type('application/rss+xml').send(rss);
  });

  // Backend-only SEO / GEO / AIO / AEO / SXO audit & daily LinkedIn/market operations JSON
  app.get('/api/seo-audit', (req, res) => {
    const siteBase = getSiteBase(req);
    const entries = Object.entries(routeMeta);
    const titleWarnings = entries
      .filter(([k, v]) => (k === '/' ? v.title.length > 100 : v.title.length > 70) || v.title.length < 25)
      .map(([k, v]) => ({ path: k, length: v.title.length, title: v.title }));
    const descWarnings = entries
      .filter(([, v]) => v.description.length > 165 || v.description.length < 100)
      .map(([k, v]) => ({ path: k, length: v.description.length }));

    res.json({
      ok: true,
      brand: 'Supreme Metrix',
      siteBase,
      totalRoutesIndexed: entries.length,
      redirectsConfigured: Object.keys(LEGACY_REDIRECTS).length,
      crawlerAssets: {
        robotsTxt: `${siteBase}/robots.txt`,
        sitemapXml: `${siteBase}/sitemap.xml`,
        llmsTxt: `${siteBase}/llms.txt`,
        llmsFullTxt: `${siteBase}/llms-full.txt`,
        rssFeed: `${siteBase}/feed.xml`,
      },
      metadataHealth: {
        titleWarnings,
        descriptionWarnings: descWarnings,
        status: titleWarnings.length === 0 && descWarnings.length === 0 ? 'healthy' : 'review_lengths',
      },
      dailyBackendAndMarketChecklist: {
        seo: 'Verify Search Console high-impression/low-CTR queries and keep all route titles <= 65 chars without keyword stuffing.',
        geo: 'Maintain Tier-1 city real estate micro-corridor accuracy (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad) and regional wedding markets.',
        aio_aeo: 'Keep direct 40-65 word answers + FAQPage/HowTo/Service JSON-LD synced across /llms.txt, /llms-full.txt, and /feed.xml.',
        sxo: 'Monitor mobile Core Web Vitals (LCP < 2.5s), zero soft-404s, and sub-5-minute WhatsApp/CRM conversion routing.',
        linkedinBehaviour: 'Publish daily/3x-weekly Indian B2B teardowns (Meta Ads creative math, RERA site-visit qualification, luxury wedding budget screening, marriage bureau CRM workflows) linking back to matching SSR-tagged guide URLs for LinkedInBot rich cards.',
      },
    });
  });

  return routeMeta;
}
