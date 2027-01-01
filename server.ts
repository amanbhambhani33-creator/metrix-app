import express, { Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  applyBackendSeoMiddleware,
  getSiteBase,
  injectRouteSeo,
  maybeServeMarkdown,
  setSeoHtmlHeaders,
} from './server-seo.mjs';
import { migrateLocalEnquiriesToMysql, recordEnquiry } from './server-enquiries.mjs';
import { initMysqlDb } from './server-db.mjs';
import { attachYoutubeVideosApi } from './server-youtube.mjs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryPayload {
  name: string;
  phone: string;
  businessName: string;
  city: string;
  service: string;
  monthlyBudget?: string;
  message?: string;
}

const VALID_SERVICES = new Set([
  'Meta Ads & Performance Marketing',
  'Lead Generation',
  'Real Estate Marketing',
  'Event & Wedding Marketing',
  'Wedding Singer & Event Artist Marketing',
  'Event & Birthday Party Marketing',
  'Corporate Event & Party Lead Generation',
  'Multi-Business Performance Marketing',
  'Education & School Admission Marketing',
  'Gym & Fitness Lead Generation',
  'Clinic & Healthcare Marketing',
  'Private Theatre Marketing',
  'B2B & B2C Marketing',
  'D2C & E-commerce Growth',
  'Product Launch Campaigns',
  'Social Media Management',
  'CRM & Sales Automation',
  'Lead Management Systems',
  'Website Development',
  'Complete Growth System',
]);

// Bounded in-memory log of recent enquiries for runtime continuity without leaking PII
const recentEnquiries: Array<{
  id: string;
  receivedAt: string;
  service: string;
  city: string;
  sourcePagePath?: string;
  landingPagePath?: string;
  utmSource?: string;
  eventId?: string;
}> = [];

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validatePhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^\d+$/.test(digits);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isCompiledJs = __filename.endsWith('.js');
  const isProduction = process.env.NODE_ENV === 'production' || isCompiledJs;

  const mysqlConnected = await initMysqlDb();
  if (mysqlConnected) {
    await migrateLocalEnquiriesToMysql(__dirname);
  }

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.use((req: Request, res: Response, next) => {
    let decodedPath = req.path;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      res.status(400).setHeader('Cache-Control', 'no-store').type('text/plain').send('Bad request');
      return;
    }
    const normalized = path.posix.normalize(decodedPath).toLowerCase();
    if (
      normalized === '/seo-ops' ||
      normalized.startsWith('/seo-ops/') ||
      normalized.includes('/seo-ops/')
    ) {
      res.status(404).setHeader('Cache-Control', 'no-store').type('text/plain').send('Not found');
      return;
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  attachYoutubeVideosApi(app, __dirname);

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const name = sanitizeString(body.name, 100);
    const phone = sanitizeString(body.phone, 24);
    const businessName = sanitizeString(body.businessName, 140);
    const city = sanitizeString(body.city, 80);
    const service = sanitizeString(body.service, 80);
    const monthlyBudget = sanitizeString(body.monthlyBudget, 60);
    const message = sanitizeString(body.message, 1200);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your name (at least 2 characters).' });
      return;
    }

    if (!validatePhone(phone)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid 10-digit mobile or WhatsApp number.' });
      return;
    }

    if (businessName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your business or brand name.' });
      return;
    }

    if (city.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your city.' });
      return;
    }

    const normalizedService = VALID_SERVICES.has(service) ? service : 'Complete Growth System';
    const enquiry: EnquiryPayload = {
      name,
      phone,
      businessName,
      city,
      service: normalizedService,
      monthlyBudget,
      message,
    };

    const rawAttr =
      body.attribution && typeof body.attribution === 'object'
        ? (body.attribution as Record<string, unknown>)
        : {};
    const eventId = sanitizeString(body.eventId, 80);
    const sourcePagePath = sanitizeString(rawAttr.source_page_path, 200);
    const landingPagePath = sanitizeString(rawAttr.landing_page_path, 200);
    const utmSource = sanitizeString(rawAttr.utm_source, 100);

    const referenceId = `SA-${Date.now().toString(36).toUpperCase()}`;
    recentEnquiries.unshift({
      id: referenceId,
      receivedAt: new Date().toISOString(),
      service: enquiry.service,
      city: enquiry.city,
      sourcePagePath,
      landingPagePath,
      utmSource,
      eventId,
    });
    if (recentEnquiries.length > 100) {
      recentEnquiries.pop();
    }

    try {
      await recordEnquiry(__dirname, {
        id: referenceId,
        receivedAt: new Date().toISOString(),
        name: enquiry.name,
        phone: enquiry.phone,
        businessName: enquiry.businessName,
        city: enquiry.city,
        service: enquiry.service,
        monthlyBudget: enquiry.monthlyBudget,
        message: enquiry.message,
        sourcePagePath,
        landingPagePath,
        utmSource,
        eventId,
      });
    } catch (err) {
      console.error('[enquiries] Failed to persist enquiry:', err instanceof Error ? err.message : err);
    }

    const whatsappSummary = encodeURIComponent(
      `Hello Supreme Metrix, I just submitted an enquiry (${referenceId}).\nName: ${enquiry.name}\nBusiness: ${enquiry.businessName}\nCity: ${enquiry.city}\nFocus: ${enquiry.service}${enquiry.monthlyBudget ? `\nMonthly Ad Spend: ${enquiry.monthlyBudget}` : ''}`
    );

    const capiPixelId = process.env.META_PIXEL_ID?.trim();
    const capiToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
    if (capiPixelId && capiToken && eventId) {
      const normalizedDigits = enquiry.phone.replace(/[^\d]/g, '');
      const e164Phone = normalizedDigits.length === 10 ? `91${normalizedDigits}` : normalizedDigits;
      const hashedPhone = crypto.createHash('sha256').update(e164Phone).digest('hex');
      const hashedCity = crypto.createHash('sha256').update(enquiry.city.trim().toLowerCase()).digest('hex');
      const eventSourceUrl = sourcePagePath
        ? `${getSiteBase(req)}${sourcePagePath.startsWith('/') ? sourcePagePath : `/${sourcePagePath}`}`
        : `${getSiteBase(req)}/contact`;
      void fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(capiPixelId)}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [
            {
              event_name: 'Lead',
              event_time: Math.floor(Date.now() / 1000),
              event_id: eventId,
              action_source: 'website',
              event_source_url: eventSourceUrl,
              user_data: {
                ph: [hashedPhone],
                ct: [hashedCity],
                client_ip_address: req.ip || undefined,
                client_user_agent: req.get('user-agent') || undefined,
              },
              custom_data: {
                content_name: enquiry.service,
                currency: 'INR',
              },
            },
          ],
          access_token: capiToken,
        }),
      }).catch(() => {
        // Non-blocking: never delay or fail enquiry response if Meta Graph API is unreachable
      });
    }

    res.status(201).json({
      ok: true,
      referenceId,
      whatsappUrl: `https://wa.me/919667173693?text=${whatsappSummary}`,
      message: 'Your enquiry has been received. Our team will reach out shortly, or you can message us directly on WhatsApp.',
    });
  });

  const routeMeta = applyBackendSeoMiddleware(app, __dirname);

  if (!isProduction) {
    app.use((req: Request, res: Response, next) => {
      if (
        req.path.startsWith('/node_modules/.vite/') ||
        req.path.startsWith('/src/') ||
        req.path.startsWith('/@vite/') ||
        req.path.startsWith('/@id/')
      ) {
        const origSetHeader = res.setHeader.bind(res);
        res.setHeader = function patchedSetHeader(name: string, value: number | string | readonly string[]) {
          if (name.toLowerCase() === 'cache-control') {
            return origSetHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
          }
          return origSetHeader(name, value);
        };
        origSetHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      }
      next();
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      const urlPath = req.path;
      if (
        urlPath.startsWith('/api/') ||
        urlPath.startsWith('/@') ||
        urlPath.startsWith('/src/') ||
        urlPath.startsWith('/node_modules/') ||
        urlPath.includes('.')
      ) {
        next();
        return;
      }
      if (maybeServeMarkdown(req, res, routeMeta)) {
        return;
      }
      try {
        const rawIndexPath = path.resolve(__dirname, 'index.html');
        if (!fs.existsSync(rawIndexPath)) {
          next();
          return;
        }
        const siteBase = getSiteBase(req);
        const rawHtml = fs.readFileSync(rawIndexPath, 'utf8');
        const { html: seoHtml, isKnownRoute, isNoindex } = injectRouteSeo(
          rawHtml,
          urlPath,
          routeMeta,
          siteBase
        );
        const transformed = await vite.transformIndexHtml(req.originalUrl, seoHtml);
        setSeoHtmlHeaders(res, isKnownRoute, siteBase, isNoindex);
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res
          .status(isKnownRoute ? 200 : 404)
          .set({ 'Content-Type': 'text/html' })
          .end(transformed);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const indexFile = path.join(distPath, 'index.html');

    if (!fs.existsSync(indexFile)) {
      console.log('Production dist/ build not found; building frontend bundle...');
      const { build } = await import('vite');
      await build({ root: __dirname });
    }

    // Cache index.html in memory to avoid synchronous disk reads on every page request
    let cachedIndexHtml = fs.existsSync(indexFile) ? fs.readFileSync(indexFile, 'utf8') : '';

    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '1y',
        immutable: true,
        fallthrough: true,
      })
    );

    app.use(
      '/src/assets',
      express.static(path.join(distPath, 'src', 'assets'), {
        maxAge: '30d',
        fallthrough: true,
      })
    );

    app.use(express.static(distPath, { index: false, maxAge: '7d' }));

    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Not found' });
        return;
      }
      if (
        req.path.startsWith('/assets/') ||
        /\.(?:js|mjs|css|map|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|json|xml|txt)$/i.test(
          req.path
        )
      ) {
        res
          .status(404)
          .setHeader('Cache-Control', 'no-store')
          .type('text/plain')
          .send('Asset not found');
        return;
      }
      if (maybeServeMarkdown(req, res, routeMeta)) {
        return;
      }
      if (cachedIndexHtml || fs.existsSync(indexFile)) {
        if (!cachedIndexHtml) {
          cachedIndexHtml = fs.readFileSync(indexFile, 'utf8');
        }
        const siteBase = getSiteBase(req);
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        const { html: seoHtml, isKnownRoute, isNoindex } = injectRouteSeo(
          cachedIndexHtml,
          req.path,
          routeMeta,
          siteBase
        );
        setSeoHtmlHeaders(res, isKnownRoute, siteBase, isNoindex);
        const acceptEncoding = String(req.headers['accept-encoding'] || '');
        if (acceptEncoding.includes('gzip') && !res.getHeader('Content-Encoding')) {
          const compressed = zlib.gzipSync(Buffer.from(seoHtml, 'utf8'));
          res.setHeader('Content-Encoding', 'gzip');
          res.setHeader('Vary', 'Accept-Encoding');
          res.status(isKnownRoute ? 200 : 404).type('html').send(compressed);
        } else {
          res.status(isKnownRoute ? 200 : 404).type('html').send(seoHtml);
        }
      } else {
        res.status(500).send('Application build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Supreme Metrix server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
