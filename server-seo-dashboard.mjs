import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { attachMetaUpdatesEngine } from './server-meta-updates.mjs';
import { attachNewLaunchesEngine } from './server-new-launches.mjs';
import { attachEnquiriesAdminApi } from './server-enquiries.mjs';
import { resolveDataFile, writeJsonAtomic } from './server-data-dir.mjs';
import { dbGetKv, dbSetKv } from './server-db.mjs';

const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 8;
const MIN_PASSWORD_LEN = 10;

const EXPECTED_BOTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Google-Extended',
  'PerplexityBot',
  'ClaudeBot',
];

function timingSafeEqualString(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString('hex');
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve({ salt, hashHex: derivedKey.toString('hex') });
    });
  });
}

function verifyPassword(password, salt, hashHex) {
  return new Promise((resolve) => {
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return resolve(false);
      const expected = Buffer.from(hashHex, 'hex');
      if (derivedKey.length !== expected.length) return resolve(false);
      resolve(crypto.timingSafeEqual(derivedKey, expected));
    });
  });
}

function walkSourceFiles(baseDir, currentDir, results = []) {
  if (!fs.existsSync(currentDir)) return results;
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const full = path.resolve(currentDir, entry.name);
    if (!full.startsWith(baseDir + path.sep)) continue;
    if (entry.isDirectory()) {
      walkSourceFiles(baseDir, full, results);
    } else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function collectHeavyAssets(rootDir, relDir) {
  const baseDir = path.resolve(rootDir, relDir);
  if (!fs.existsSync(baseDir)) return [];
  const items = [];
  const scan = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.resolve(dir, entry.name);
      if (!full.startsWith(baseDir + path.sep)) continue;
      if (entry.isDirectory()) {
        scan(full);
      } else if (/\.(png|jpe?g|webp|gif|svg)$/i.test(entry.name)) {
        const sizeBytes = fs.statSync(full).size;
        if (sizeBytes >= 100 * 1024) {
          items.push({
            path: path.relative(rootDir, full).replace(/\\/g, '/'),
            sizeKb: Math.round(sizeBytes / 1024),
          });
        }
      }
    }
  };
  scan(baseDir);
  return items.sort((a, b) => b.sizeKb - a.sizeKb);
}

function checkRobotsDirectives(robotsText) {
  const lines = robotsText.split(/\r?\n/).map((l) => l.trim());
  const blocks = new Map();
  let currentAgents = [];
  for (const line of lines) {
    if (!line || line.startsWith('#')) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim();
    if (key === 'user-agent') {
      if (blocks.has(val) && currentAgents.length === 0) {
        currentAgents = [val];
      } else {
        currentAgents = [val];
      }
      if (!blocks.has(val)) blocks.set(val, { allow: [], disallow: [] });
    } else if (currentAgents.length > 0) {
      for (const agent of currentAgents) {
        const entry = blocks.get(agent);
        if (key === 'allow') entry.allow.push(val);
        if (key === 'disallow') entry.disallow.push(val);
      }
    }
  }
  const botStatuses = EXPECTED_BOTS.map((bot) => {
    const rule = blocks.get(bot);
    return {
      bot,
      explicitBlock: Boolean(rule),
      allowsRoot: rule ? rule.allow.includes('/') : true,
      blocksApi: rule ? rule.disallow.includes('/api/') : false,
      blocksDashboard: rule ? rule.disallow.includes('/seo-dashboard') : false,
    };
  });
  return {
    hasSitemapReference: /^sitemap:\s*https?:\/\//im.test(robotsText),
    botStatuses,
    allCriticalBotsAllowed: botStatuses.every((b) => b.allowsRoot),
    allBotsProtectPrivatePaths: botStatuses.every((b) => b.blocksApi && b.blocksDashboard),
  };
}

function buildLiveSeoReport({ rootDir, routeMeta, legacyRedirects, siteBase, lastModDate, indexNowState }) {
  const entries = Object.entries(routeMeta);
  const routes = entries.map(([p]) => p);

  const missingTitles = [];
  const titleWarnings = [];
  const missingDescriptions = [];
  const descriptionWarnings = [];
  const titleMap = new Map();
  const descMap = new Map();

  for (const [routePath, meta] of entries) {
    const title = typeof meta?.title === 'string' ? meta.title.trim() : '';
    const desc = typeof meta?.description === 'string' ? meta.description.trim() : '';

    if (!title) {
      missingTitles.push(routePath);
    } else {
      const key = title.toLowerCase();
      titleMap.set(key, [...(titleMap.get(key) || []), routePath]);
      if (title.length < 25 || title.length > 70) {
        titleWarnings.push({
          path: routePath,
          length: title.length,
          note:
            routePath === '/' && title.length > 70
              ? 'Homepage title exceeds typical 60-65 char Google SERP width (preserved pending approval).'
              : title.length > 70
                ? 'Title exceeds 70 characters.'
                : 'Title shorter than 25 characters.',
        });
      }
    }

    if (!desc) {
      missingDescriptions.push(routePath);
    } else {
      const key = desc.toLowerCase();
      descMap.set(key, [...(descMap.get(key) || []), routePath]);
      if (desc.length < 100 || desc.length > 165) {
        descriptionWarnings.push({ path: routePath, length: desc.length });
      }
    }
  }

  const duplicateTitles = Array.from(titleMap.entries())
    .filter(([, paths]) => paths.length > 1)
    .map(([title, paths]) => ({ title, paths }));
  const duplicateDescriptions = Array.from(descMap.entries())
    .filter(([, paths]) => paths.length > 1)
    .map(([description, paths]) => ({ description, paths }));

  // Sitemap validation
  const publicSitemapPath = path.resolve(rootDir, 'public', 'sitemap.xml');
  const distSitemapPath = path.resolve(rootDir, 'dist', 'sitemap.xml');
  const activeSitemap = fs.existsSync(publicSitemapPath) ? publicSitemapPath : distSitemapPath;
  let sitemapUrls = [];
  let sitemapStatus = 'missing';
  let sitemapMissingRoutes = [];
  let sitemapExtraUrls = [];
  let sitemapDuplicates = [];

  if (fs.existsSync(activeSitemap)) {
    const xml = fs.readFileSync(activeSitemap, 'utf8');
    sitemapUrls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const pathList = sitemapUrls.map((u) => {
      try {
        return new URL(u).pathname.replace(/\/+$/, '') || '/';
      } catch {
        return u;
      }
    });
    const seen = new Set();
    const dupSet = new Set();
    for (const p of pathList) {
      if (seen.has(p)) dupSet.add(p);
      seen.add(p);
    }
    sitemapDuplicates = Array.from(dupSet);
    sitemapMissingRoutes = routes.filter((r) => !seen.has(r));
    sitemapExtraUrls = pathList.filter((p) => !routeMeta[p]);
    sitemapStatus =
      sitemapMissingRoutes.length === 0 &&
      sitemapExtraUrls.length === 0 &&
      sitemapDuplicates.length === 0
        ? 'healthy'
        : 'needs_sync';
  }

  // Robots.txt validation
  const publicRobotsPath = path.resolve(rootDir, 'public', 'robots.txt');
  const robotsText = fs.existsSync(publicRobotsPath)
    ? fs.readFileSync(publicRobotsPath, 'utf8')
    : '';
  const robotsReport = checkRobotsDirectives(robotsText);

  // Source scan for H1, PageSEO, image alts, broken links, orphan routes
  const srcRoot = path.resolve(rootDir, 'src');
  const srcFiles = walkSourceFiles(srcRoot, srcRoot);
  const brokenInternalLinks = [];
  const missingImageAlts = [];
  const imagesWithoutDimensions = [];
  const allCodeParts = [];

  for (const file of srcFiles) {
    const rel = path.relative(rootDir, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf8');
    allCodeParts.push(content);

    for (const match of content.matchAll(/\b(?:to|href)=["'](\/[a-zA-Z0-9/_-]*)["']/g)) {
      const target = match[1].replace(/\/+$/, '') || '/';
      if (
        target.startsWith('/api/') ||
        target.startsWith('/assets/') ||
        target.startsWith('/src/') ||
        target === '/seo-dashboard'
      ) {
        continue;
      }
      if (!routeMeta[target] && !legacyRedirects[target]) {
        brokenInternalLinks.push({ file: rel, target });
      }
    }

    const imgs = content.match(/<img\b[\s\S]*?>/g) || [];
    for (const imgTag of imgs) {
      if (!/\balt=/.test(imgTag)) {
        missingImageAlts.push({ file: rel });
      }
      if (!/\bwidth=/.test(imgTag) && !/\bheight=/.test(imgTag)) {
        imagesWithoutDimensions.push({ file: rel });
      }
    }
  }

  const combinedCode = allCodeParts.join('\n');
  const slugRefs = new Set();
  for (const m of combinedCode.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)) {
    slugRefs.add(m[1]);
  }
  const orphanPages = routes.filter((r) => {
    if (r === '/') return false;
    if (
      combinedCode.includes(`"${r}"`) ||
      combinedCode.includes(`'${r}'`) ||
      combinedCode.includes(`\`${r}\``)
    ) {
      return false;
    }
    const lastSegment = r.split('/').filter(Boolean).pop();
    if (lastSegment && slugRefs.has(lastSegment)) return false;
    return true;
  });

  // Page H1 scan (excluding pure resolver/redirect/admin dashboard components)
  const pagesDir = path.resolve(srcRoot, 'pages');
  const missingH1Pages = [];
  if (fs.existsSync(pagesDir)) {
    for (const entry of fs.readdirSync(pagesDir)) {
      if (!entry.endsWith('.tsx')) continue;
      if (entry === 'SeoRouteResolver.tsx') continue;
      const content = fs.readFileSync(path.resolve(pagesDir, entry), 'utf8');
      if ((content.match(/<h1\b/g) || []).length === 0) {
        missingH1Pages.push(`src/pages/${entry}`);
      }
    }
  }

  // Schema check on index.html
  const indexHtmlPath = path.resolve(rootDir, 'index.html');
  let baseSchemaValid = false;
  let schemaTypesFound = [];
  let gtmScriptCount = 0;
  if (fs.existsSync(indexHtmlPath)) {
    const html = fs.readFileSync(indexHtmlPath, 'utf8');
    gtmScriptCount = (html.match(/googletagmanager\.com\/gtm\.js/g) || []).length;
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (ldMatch) {
      try {
        const parsed = JSON.parse(ldMatch[1]);
        baseSchemaValid = true;
        const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        schemaTypesFound = graph.flatMap((n) => (Array.isArray(n['@type']) ? n['@type'] : [n['@type']])).filter(Boolean);
      } catch {
        baseSchemaValid = false;
      }
    }
  }

  // Redirect chain check
  const redirectTargets = Object.entries(legacyRedirects);
  const redirectChains = redirectTargets
    .filter(([, to]) => Boolean(legacyRedirects[to]))
    .map(([from, to]) => ({ from, to, nextHop: legacyRedirects[to] }));

  // Heavy images inventory
  const heavyAssets = [
    ...collectHeavyAssets(rootDir, 'public/assets'),
    ...collectHeavyAssets(rootDir, 'src/assets'),
  ].sort((a, b) => b.sizeKb - a.sizeKb);

  // Explicit noindex routes list
  const noindexRoutes = ['/seo-dashboard'];

  return {
    ok: true,
    auditGeneratedAt: new Date().toISOString(),
    dataSource: 'live_codebase_and_server_crawl',
    siteBase,
    summary: {
      totalDiscoveredUrls: routes.length + noindexRoutes.length,
      indexableUrls: routes.length,
      noindexUrls: noindexRoutes.length,
      canonicalIssues: redirectChains.length,
      missingTitles: missingTitles.length,
      titleWarnings: titleWarnings.length,
      duplicateTitles: duplicateTitles.length,
      missingDescriptions: missingDescriptions.length,
      descriptionWarnings: descriptionWarnings.length,
      duplicateDescriptions: duplicateDescriptions.length,
      missingH1Tags: missingH1Pages.length,
      brokenInternalLinks: brokenInternalLinks.length,
      redirectRulesConfigured: redirectTargets.length,
      redirectErrors: redirectChains.length,
      orphanPages: orphanPages.length,
      missingImageAlts: missingImageAlts.length,
      imagesWithoutExplicitDimensions: imagesWithoutDimensions.length,
      heavyAssetsOver100Kb: heavyAssets.length,
      gtmScriptsInIndexHtml: gtmScriptCount,
    },
    details: {
      noindexRoutes,
      missingTitles,
      titleWarnings,
      duplicateTitles,
      missingDescriptions,
      descriptionWarnings,
      duplicateDescriptions,
      missingH1Pages,
      brokenInternalLinks,
      redirectChains,
      orphanPages,
      missingImageAlts,
      heavyAssets,
    },
    sitemap: {
      url: `${siteBase}/sitemap.xml`,
      status: sitemapStatus,
      totalUrlsInFile: sitemapUrls.length,
      lastModDate,
      missingRoutes: sitemapMissingRoutes,
      extraUrls: sitemapExtraUrls,
      duplicates: sitemapDuplicates,
    },
    robots: {
      url: `${siteBase}/robots.txt`,
      status:
        robotsReport.hasSitemapReference &&
        robotsReport.allCriticalBotsAllowed &&
        robotsReport.allBotsProtectPrivatePaths
          ? 'healthy'
          : 'needs_review',
      ...robotsReport,
    },
    schema: {
      status: baseSchemaValid ? 'valid_json_ld' : 'invalid_json_ld',
      baseGraphTypes: schemaTypesFound,
      perRouteTypesEnabled: ['WebPage', 'BreadcrumbList', 'Service', 'Article', 'CollectionPage', 'FAQPage', 'HowTo'],
    },
    indexNow: indexNowState
      ? {
          configured: Boolean(indexNowState.configured),
          autoPushEnabled: Boolean(indexNowState.autoPushEnabled),
          lastPushAt: indexNowState.lastPushAt,
          lastResult: indexNowState.lastResult,
          pushedUrlCount: indexNowState.pushedUrlCount,
        }
      : null,
    googleSearchConsole: {
      status: 'unavailable',
      message:
        'Google Search Console API is not connected. Indexing counts, search impressions, clicks, CTR, and average positions shown here are intentionally left blank rather than fabricated.',
      setupSteps: [
        'Verify https://suprememetrix.com in Google Search Console (Domain property via Hostinger DNS TXT record).',
        'Submit https://suprememetrix.com/sitemap.xml inside Sitemaps.',
        'To enable live API pulls in the future, create a read-only Google Cloud service account, add it as a Restricted user in Search Console, and store its credentials as server-side environment variables.',
      ],
    },
  };
}

/**
 * Attaches fail-closed, authenticated SEO Health Dashboard endpoints.
 * Keeps credentials exclusively in server-side env or runtime scrypt hash (never plaintext files).
 */
export function attachSeoDashboardApi(app, { rootDir, routeMeta, legacyRedirects, getSiteBase, getLastModDate, growthEngine }) {
  const authStoreFile = resolveDataFile(rootDir, 'admin-auth.json');

  function loadClaimedAdminHash() {
    try {
      if (fs.existsSync(authStoreFile)) {
        const parsed = JSON.parse(fs.readFileSync(authStoreFile, 'utf8'));
        if (
          parsed &&
          typeof parsed.salt === 'string' &&
          parsed.salt.length >= 16 &&
          typeof parsed.hashHex === 'string' &&
          parsed.hashHex.length >= 64
        ) {
          return { salt: parsed.salt, hashHex: parsed.hashHex };
        }
      }
    } catch {
      // Treat corrupt/unreadable auth file as unclaimed so owner can re-claim
    }
    return null;
  }

  /** @type {{ salt: string; hashHex: string } | null} */
  let claimedAdminHash = loadClaimedAdminHash();
  let dbAuthChecked = false;

  async function ensureClaimedHashLoaded() {
    if (claimedAdminHash || dbAuthChecked) return claimedAdminHash;
    dbAuthChecked = true;
    const saved = await dbGetKv('admin_auth');
    if (
      saved &&
      typeof saved.salt === 'string' &&
      saved.salt.length >= 16 &&
      typeof saved.hashHex === 'string' &&
      saved.hashHex.length >= 64
    ) {
      claimedAdminHash = { salt: saved.salt, hashHex: saved.hashHex };
    }
    return claimedAdminHash;
  }
  /** @type {Map<string, number>} */
  const sessions = new Map();
  /** @type {Map<string, { count: number; resetAt: number }>} */
  const loginAttempts = new Map();

  function getEnvAdminToken() {
    return (process.env.SEO_ADMIN_TOKEN || '').trim();
  }

  function getAuthMode() {
    if (getEnvAdminToken()) return 'env_configured';
    if (claimedAdminHash) return 'claimed';
    return 'unclaimed';
  }

  function getClientKey(req) {
    return (req.get('x-forwarded-for') || req.ip || 'unknown').split(',')[0].trim();
  }

  function checkRateLimit(req) {
    const key = getClientKey(req);
    const now = Date.now();
    const record = loginAttempts.get(key);
    if (!record || now > record.resetAt) {
      loginAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
      return true;
    }
    if (record.count >= MAX_LOGIN_ATTEMPTS) return false;
    record.count += 1;
    return true;
  }

  function clearRateLimit(req) {
    loginAttempts.delete(getClientKey(req));
  }

  function createSession() {
    const token = crypto.randomBytes(32).toString('hex');
    sessions.set(token, Date.now() + SESSION_TTL_MS);
    return token;
  }

  function isAuthorized(req) {
    const authHeader = req.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ')) return false;
    const token = authHeader.slice(7).trim();
    if (!token) return false;

    const envToken = getEnvAdminToken();
    if (envToken && timingSafeEqualString(token, envToken)) {
      return true;
    }

    const expiresAt = sessions.get(token);
    if (!expiresAt) return false;
    if (Date.now() > expiresAt) {
      sessions.delete(token);
      return false;
    }
    return true;
  }

  function requireAdminAuth(req, res, next) {
    if (!isAuthorized(req)) {
      res.status(401).json({ ok: false, error: 'Authentication required.' });
      return;
    }
    next();
  }

  function setPrivateNoStoreHeaders(res) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }

  app.get('/api/seo-admin/auth-status', async (_req, res) => {
    setPrivateNoStoreHeaders(res);
    await ensureClaimedHashLoaded();
    res.json({ ok: true, mode: getAuthMode() });
  });

  app.post('/api/seo-admin/setup', async (req, res) => {
    setPrivateNoStoreHeaders(res);
    if (!checkRateLimit(req)) {
      res.status(429).json({ ok: false, error: 'Too many attempts. Please wait 15 minutes.' });
      return;
    }
    if (getEnvAdminToken()) {
      res.status(409).json({
        ok: false,
        error: 'Dashboard passcode is already configured via SEO_ADMIN_TOKEN.',
      });
      return;
    }
    await ensureClaimedHashLoaded();
    if (claimedAdminHash) {
      res.status(409).json({
        ok: false,
        error: 'Dashboard passcode has already been claimed for this runtime. Please sign in.',
      });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < MIN_PASSWORD_LEN || password.length > 128) {
      res.status(400).json({
        ok: false,
        error: `Passcode must be between ${MIN_PASSWORD_LEN} and 128 characters.`,
      });
      return;
    }
    try {
      claimedAdminHash = await hashPassword(password);
      const authPayload = {
        salt: claimedAdminHash.salt,
        hashHex: claimedAdminHash.hashHex,
        savedAt: new Date().toISOString(),
      };
      await dbSetKv('admin_auth', authPayload);
      writeJsonAtomic(authStoreFile, authPayload, { mode: 0o600 });
      clearRateLimit(req);
      const sessionToken = createSession();
      res.status(201).json({ ok: true, sessionToken, mode: 'claimed' });
    } catch {
      res.status(500).json({ ok: false, error: 'Could not initialize dashboard passcode.' });
    }
  });

  app.post('/api/seo-admin/login', async (req, res) => {
    setPrivateNoStoreHeaders(res);
    if (!checkRateLimit(req)) {
      res.status(429).json({ ok: false, error: 'Too many login attempts. Try again in 15 minutes.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!password) {
      res.status(400).json({ ok: false, error: 'Please enter the admin passcode.' });
      return;
    }

    const envToken = getEnvAdminToken();
    if (envToken) {
      if (!timingSafeEqualString(password, envToken)) {
        res.status(401).json({ ok: false, error: 'Invalid passcode.' });
        return;
      }
      clearRateLimit(req);
      const sessionToken = createSession();
      res.json({ ok: true, sessionToken, mode: 'env_configured' });
      return;
    }

    await ensureClaimedHashLoaded();
    if (!claimedAdminHash) {
      res.status(409).json({
        ok: false,
        error: 'No admin passcode configured yet. Create one using first-time setup.',
      });
      return;
    }

    const valid = await verifyPassword(password, claimedAdminHash.salt, claimedAdminHash.hashHex);
    if (!valid) {
      res.status(401).json({ ok: false, error: 'Invalid passcode.' });
      return;
    }
    clearRateLimit(req);
    const sessionToken = createSession();
    res.json({ ok: true, sessionToken, mode: 'claimed' });
  });

  app.post('/api/seo-admin/logout', (req, res) => {
    setPrivateNoStoreHeaders(res);
    const authHeader = req.get('authorization') || '';
    if (authHeader.startsWith('Bearer ')) {
      sessions.delete(authHeader.slice(7).trim());
    }
    res.json({ ok: true });
  });

  app.get('/api/seo-admin/report', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const report = buildLiveSeoReport({
      rootDir,
      routeMeta,
      legacyRedirects,
      siteBase: getSiteBase(req),
      lastModDate: getLastModDate(),
      indexNowState: growthEngine?.indexNowState || null,
    });
    res.json(report);
  });

  app.post('/api/seo-admin/indexnow-push', requireAdminAuth, async (_req, res) => {
    setPrivateNoStoreHeaders(res);
    if (!growthEngine?.pushIndexNow) {
      res.status(503).json({ ok: false, error: 'IndexNow engine is not available.' });
      return;
    }
    const result = await growthEngine.pushIndexNow({ force: false });
    res.status(result.ok ? 200 : result.status).json(result);
  });

  attachMetaUpdatesEngine(app, {
    rootDir,
    routeMeta,
    requireAdminAuth,
    setPrivateNoStoreHeaders,
    growthEngine,
  });

  attachNewLaunchesEngine(app, {
    rootDir,
    requireAdminAuth,
    setPrivateNoStoreHeaders,
  });

  attachEnquiriesAdminApi(app, {
    rootDir,
    requireAdminAuth,
    setPrivateNoStoreHeaders,
  });
}
