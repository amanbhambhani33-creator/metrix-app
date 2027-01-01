import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { attachGrowthEngine } from './server-growth-engine.mjs';
import { attachSeoDashboardApi } from './server-seo-dashboard.mjs';

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));

const NOINDEX_ROUTES = new Set(['/seo-dashboard']);
const COMPRESSIBLE_CT_RE = /^(?:text\/|application\/(?:json|xml|rss\+xml|javascript))/i;

/** @typedef {{ title: string; description: string }} RouteMetaEntry */

const LEGACY_REDIRECTS = {
  '/services/zoho-crm': '/services/crm-sales-automation',
  '/meta-ads': '/meta-ads-agency',
  '/meta-ads-india': '/meta-ads-agency',
  '/best-meta-ads': '/how-meta-ads-work',
  '/best-meta-agency-india': '/best-meta-ads-agency-india',
  '/best-meta-ads-agency': '/best-meta-ads-agency-india',
  '/best-meta-agency': '/best-meta-ads-agency-india',
  '/meta-ads-expert-india': '/meta-ads-expert',
  '/best-facebook-ads-agency-india': '/facebook-ads-agency',
  '/best-instagram-ads-agency-india': '/instagram-ads-agency',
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
  '/delhi-ncr-marketing': '/digital-marketing-agency-delhi-ncr',
  '/delhi-marketing': '/digital-marketing-agency-delhi',
  '/noida-marketing': '/digital-marketing-agency-noida',
  '/gurugram-marketing': '/digital-marketing-agency-gurugram',
  '/gurgaon-marketing': '/digital-marketing-agency-gurugram',
  '/digital-marketing-agency-gurgaon': '/digital-marketing-agency-gurugram',
  '/punjab-marketing': '/digital-marketing-agency-punjab',
  '/chandigarh-marketing': '/digital-marketing-agency-chandigarh',
  '/ludhiana-marketing': '/digital-marketing-agency-ludhiana',
  '/jalandhar-marketing': '/digital-marketing-agency-jalandhar',
  '/amritsar-marketing': '/digital-marketing-agency-amritsar',
  '/mumbai-marketing': '/digital-marketing-agency-mumbai',
  '/bangalore-marketing': '/digital-marketing-agency-bangalore',
  '/bengaluru-marketing': '/digital-marketing-agency-bangalore',
  '/hyderabad-marketing': '/digital-marketing-agency-hyderabad',
  '/pune-marketing': '/digital-marketing-agency-pune',
  '/chennai-marketing': '/digital-marketing-agency-chennai',
  '/kolkata-marketing': '/digital-marketing-agency-kolkata',
  '/ahmedabad-marketing': '/digital-marketing-agency-ahmedabad',
  '/tier-2-cities': '/digital-marketing-agency-tier-2-india',
  '/tier-2-marketing': '/digital-marketing-agency-tier-2-india',
  '/tier-2-cities-india': '/digital-marketing-agency-tier-2-india',
  '/jaipur-marketing': '/digital-marketing-agency-jaipur',
  '/udaipur-marketing': '/digital-marketing-agency-udaipur',
  '/lucknow-marketing': '/digital-marketing-agency-lucknow',
  '/indore-marketing': '/digital-marketing-agency-indore',
  '/surat-marketing': '/digital-marketing-agency-surat',
  '/vadodara-marketing': '/digital-marketing-agency-vadodara',
  '/rajkot-marketing': '/digital-marketing-agency-rajkot',
  '/nagpur-marketing': '/digital-marketing-agency-nagpur',
  '/kochi-marketing': '/digital-marketing-agency-kochi',
  '/coimbatore-marketing': '/digital-marketing-agency-coimbatore',
  '/dehradun-marketing': '/digital-marketing-agency-dehradun',
  '/bhopal-marketing': '/digital-marketing-agency-bhopal',
  '/bhubaneswar-marketing': '/digital-marketing-agency-bhubaneswar',
  '/patna-marketing': '/digital-marketing-agency-patna',
  '/visakhapatnam-marketing': '/digital-marketing-agency-visakhapatnam',
  '/vizag-marketing': '/digital-marketing-agency-visakhapatnam',
  '/digital-marketing-agency-vizag': '/digital-marketing-agency-visakhapatnam',
  '/kanpur-marketing': '/digital-marketing-agency-kanpur',
  '/faridabad-marketing': '/digital-marketing-agency-faridabad',
  '/ghaziabad-marketing': '/digital-marketing-agency-ghaziabad',
};

/** @type {Record<string, { city: string; state: string; region: string; lat: string; lng: string }>} */
const CITY_GEO_SIGNALS = {
  '/digital-marketing-agency-delhi-ncr': { city: 'Delhi NCR', state: 'Delhi', region: 'IN-DL', lat: '28.6139', lng: '77.2090' },
  '/delhi-ncr-real-estate-leads': { city: 'Delhi NCR', state: 'Delhi', region: 'IN-DL', lat: '28.6139', lng: '77.2090' },
  '/digital-marketing-agency-delhi': { city: 'New Delhi', state: 'Delhi', region: 'IN-DL', lat: '28.6139', lng: '77.2090' },
  '/digital-marketing-agency-noida': { city: 'Noida', state: 'Uttar Pradesh', region: 'IN-UP', lat: '28.5355', lng: '77.3910' },
  '/digital-marketing-agency-gurugram': { city: 'Gurugram', state: 'Haryana', region: 'IN-HR', lat: '28.4595', lng: '77.0266' },
  '/digital-marketing-agency-faridabad': { city: 'Faridabad', state: 'Haryana', region: 'IN-HR', lat: '28.4089', lng: '77.3178' },
  '/digital-marketing-agency-ghaziabad': { city: 'Ghaziabad', state: 'Uttar Pradesh', region: 'IN-UP', lat: '28.6692', lng: '77.4538' },
  '/digital-marketing-agency-punjab': { city: 'Punjab', state: 'Punjab', region: 'IN-PB', lat: '30.9010', lng: '75.8573' },
  '/digital-marketing-agency-chandigarh': { city: 'Chandigarh', state: 'Chandigarh', region: 'IN-CH', lat: '30.7333', lng: '76.7794' },
  '/digital-marketing-agency-ludhiana': { city: 'Ludhiana', state: 'Punjab', region: 'IN-PB', lat: '30.9010', lng: '75.8573' },
  '/digital-marketing-agency-jalandhar': { city: 'Jalandhar', state: 'Punjab', region: 'IN-PB', lat: '31.3260', lng: '75.5762' },
  '/digital-marketing-agency-amritsar': { city: 'Amritsar', state: 'Punjab', region: 'IN-PB', lat: '31.6340', lng: '74.8723' },
  '/digital-marketing-agency-mumbai': { city: 'Mumbai', state: 'Maharashtra', region: 'IN-MH', lat: '19.0760', lng: '72.8777' },
  '/mumbai-real-estate-leads': { city: 'Mumbai', state: 'Maharashtra', region: 'IN-MH', lat: '19.0760', lng: '72.8777' },
  '/digital-marketing-agency-bangalore': { city: 'Bengaluru', state: 'Karnataka', region: 'IN-KA', lat: '12.9716', lng: '77.5946' },
  '/bangalore-real-estate-leads': { city: 'Bengaluru', state: 'Karnataka', region: 'IN-KA', lat: '12.9716', lng: '77.5946' },
  '/digital-marketing-agency-hyderabad': { city: 'Hyderabad', state: 'Telangana', region: 'IN-TS', lat: '17.3850', lng: '78.4867' },
  '/hyderabad-real-estate-leads': { city: 'Hyderabad', state: 'Telangana', region: 'IN-TS', lat: '17.3850', lng: '78.4867' },
  '/digital-marketing-agency-pune': { city: 'Pune', state: 'Maharashtra', region: 'IN-MH', lat: '18.5204', lng: '73.8567' },
  '/pune-real-estate-leads': { city: 'Pune', state: 'Maharashtra', region: 'IN-MH', lat: '18.5204', lng: '73.8567' },
  '/digital-marketing-agency-chennai': { city: 'Chennai', state: 'Tamil Nadu', region: 'IN-TN', lat: '13.0827', lng: '80.2707' },
  '/chennai-real-estate-leads': { city: 'Chennai', state: 'Tamil Nadu', region: 'IN-TN', lat: '13.0827', lng: '80.2707' },
  '/digital-marketing-agency-kolkata': { city: 'Kolkata', state: 'West Bengal', region: 'IN-WB', lat: '22.5726', lng: '88.3639' },
  '/kolkata-real-estate-leads': { city: 'Kolkata', state: 'West Bengal', region: 'IN-WB', lat: '22.5726', lng: '88.3639' },
  '/digital-marketing-agency-ahmedabad': { city: 'Ahmedabad', state: 'Gujarat', region: 'IN-GJ', lat: '23.0225', lng: '72.5714' },
  '/ahmedabad-real-estate-leads': { city: 'Ahmedabad', state: 'Gujarat', region: 'IN-GJ', lat: '23.0225', lng: '72.5714' },
  '/digital-marketing-agency-jaipur': { city: 'Jaipur', state: 'Rajasthan', region: 'IN-RJ', lat: '26.9124', lng: '75.7873' },
  '/digital-marketing-agency-udaipur': { city: 'Udaipur', state: 'Rajasthan', region: 'IN-RJ', lat: '24.5854', lng: '73.7125' },
  '/digital-marketing-agency-lucknow': { city: 'Lucknow', state: 'Uttar Pradesh', region: 'IN-UP', lat: '26.8467', lng: '80.9462' },
  '/digital-marketing-agency-indore': { city: 'Indore', state: 'Madhya Pradesh', region: 'IN-MP', lat: '22.7196', lng: '75.8577' },
  '/digital-marketing-agency-surat': { city: 'Surat', state: 'Gujarat', region: 'IN-GJ', lat: '21.1702', lng: '72.8311' },
  '/digital-marketing-agency-vadodara': { city: 'Vadodara', state: 'Gujarat', region: 'IN-GJ', lat: '22.3072', lng: '73.1812' },
  '/digital-marketing-agency-rajkot': { city: 'Rajkot', state: 'Gujarat', region: 'IN-GJ', lat: '22.3039', lng: '70.8022' },
  '/digital-marketing-agency-nagpur': { city: 'Nagpur', state: 'Maharashtra', region: 'IN-MH', lat: '21.1458', lng: '79.0882' },
  '/digital-marketing-agency-kochi': { city: 'Kochi', state: 'Kerala', region: 'IN-KL', lat: '9.9312', lng: '76.2673' },
  '/digital-marketing-agency-coimbatore': { city: 'Coimbatore', state: 'Tamil Nadu', region: 'IN-TN', lat: '11.0168', lng: '76.9558' },
  '/digital-marketing-agency-dehradun': { city: 'Dehradun', state: 'Uttarakhand', region: 'IN-UK', lat: '30.3165', lng: '78.0322' },
  '/digital-marketing-agency-bhopal': { city: 'Bhopal', state: 'Madhya Pradesh', region: 'IN-MP', lat: '23.2599', lng: '77.4126' },
  '/digital-marketing-agency-bhubaneswar': { city: 'Bhubaneswar', state: 'Odisha', region: 'IN-OR', lat: '20.2961', lng: '85.8245' },
  '/digital-marketing-agency-patna': { city: 'Patna', state: 'Bihar', region: 'IN-BR', lat: '25.5941', lng: '85.1376' },
  '/digital-marketing-agency-visakhapatnam': { city: 'Visakhapatnam', state: 'Andhra Pradesh', region: 'IN-AP', lat: '17.6868', lng: '83.2185' },
  '/digital-marketing-agency-kanpur': { city: 'Kanpur', state: 'Uttar Pradesh', region: 'IN-UP', lat: '26.4499', lng: '80.3319' },
  '/dubai-real-estate-leads': { city: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', region: 'AE-DU', lat: '25.2048', lng: '55.2708' },
  '/digital-marketing-agency-dubai': { city: 'Dubai', state: 'Dubai', country: 'United Arab Emirates', region: 'AE-DU', lat: '25.2048', lng: '55.2708' },
};

const NON_SERVICE_ROUTES = new Set([
  '/',
  '/about',
  '/contact',
  '/clients',
  '/work',
  '/industries',
  '/faqs',
  '/meta-ads-glossary-india',
  '/solutions-directory',
  '/new-launch-projects',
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

let cachedSsrContent = null;
let cachedSsrContentRoot = '';
let cachedSsrContentMtime = 0;

function loadSsrContent(rootDir) {
  const resolved = rootDir || MODULE_DIR;
  const publicPath = path.resolve(resolved, 'public', 'ssr-content.json');
  const distPath = path.resolve(resolved, 'dist', 'ssr-content.json');
  try {
    const active = fs.existsSync(publicPath) ? publicPath : distPath;
    if (fs.existsSync(active)) {
      const mtime = fs.statSync(active).mtimeMs;
      if (cachedSsrContent && cachedSsrContentRoot === resolved && cachedSsrContentMtime === mtime) {
        return cachedSsrContent;
      }
      cachedSsrContent = JSON.parse(fs.readFileSync(active, 'utf8'));
      cachedSsrContentRoot = resolved;
      cachedSsrContentMtime = mtime;
      return cachedSsrContent;
    }
  } catch {
    // Graceful fallback to lightweight summary shell
  }
  return {};
}

function isPreviewOrLocalHost(value) {
  if (!value) return true;
  const h = value.toLowerCase();
  return (
    h.includes('localhost') ||
    h.includes('127.0.0.1') ||
    h.includes('0.0.0.0') ||
    h.includes('supremefinal.vercel.app') ||
    h.includes('.run.app')
  );
}

/**
 * @param {import('express').Request} [req]
 * @returns {string}
 */
export function getSiteBase(req) {
  const isProd = process.env.NODE_ENV === 'production';
  const configured = process.env.APP_URL?.trim();

  if (configured && !isPreviewOrLocalHost(configured)) {
    return configured.replace(/\/+$/, '');
  }

  if (isProd) {
    // Never emit staging/preview canonicals in production
    return 'https://suprememetrix.com';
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
      const normalizedHost =
        rawHost.toLowerCase().replace(/:\d+$/, '') === 'www.suprememetrix.com'
          ? 'suprememetrix.com'
          : rawHost;
      if (!configured || configured.includes('supremefinal.vercel.app')) {
        return `${proto}://${normalizedHost}`.replace(/\/+$/, '');
      }
    }
  }
  if (configured && !configured.includes('supremefinal.vercel.app')) {
    return configured.replace(/\/+$/, '');
  }
  return 'https://suprememetrix.com';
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
    routePath === '/best-meta-ads-agency-india' ||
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
    routePath.startsWith('/digital-marketing-agency-') ||
    routePath === '/insights' ||
    routePath === '/insights/tools' ||
    routePath.startsWith('/insights/') ||
    routePath === '/questions' ||
    routePath === '/meta-ads-updates' ||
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
 * Parse Accept header media quality for Markdown negotiation.
 * @param {string} acceptHeader
 * @param {string} mimeType
 * @returns {number | null}
 */
function getAcceptQuality(acceptHeader, mimeType) {
  const parts = acceptHeader.split(',').map((p) => p.trim().toLowerCase());
  for (const part of parts) {
    const [type, ...params] = part.split(';').map((s) => s.trim());
    if (type === mimeType) {
      const qParam = params.find((p) => p.startsWith('q='));
      if (!qParam) return 1;
      const parsed = Number.parseFloat(qParam.slice(2));
      return Number.isFinite(parsed) ? parsed : 1;
    }
  }
  return null;
}

/**
 * @param {import('express').Request} req
 * @returns {boolean}
 */
export function prefersMarkdown(req) {
  if (req.query?.format === 'md') return true;
  const accept = (req.get('accept') || '').toLowerCase();
  if (!accept.includes('text/markdown')) return false;
  const mdQ = getAcceptQuality(accept, 'text/markdown') ?? 0;
  const htmlQ = getAcceptQuality(accept, 'text/html');
  if (htmlQ === null) return mdQ > 0;
  return mdQ >= htmlQ;
}

/**
 * @param {string} reqPath
 * @param {Record<string, RouteMetaEntry>} routeMeta
 * @param {string} siteBase
 * @returns {{ markdown: string; isKnownRoute: boolean }}
 */
export function renderMarkdownForRoute(reqPath, routeMeta, siteBase) {
  const cleanPath = reqPath === '/' ? '/' : reqPath.replace(/\/+$/, '');
  const meta = routeMeta[cleanPath];
  if (!meta) {
    return {
      isKnownRoute: false,
      markdown: [
        '# Page Not Found (404) — Supreme Metrix',
        '',
        `The requested route \`${cleanPath}\` does not exist.`,
        '',
        `- [Home](${siteBase}/)`,
        `- [Services](${siteBase}/services)`,
        `- [Contact](${siteBase}/contact)`,
        `- [Full AI Knowledge Index](${siteBase}/llms.txt)`,
      ].join('\n'),
    };
  }

  const canonicalUrl = `${siteBase}${cleanPath}`;
  if (cleanPath === '/') {
    return {
      isKnownRoute: true,
      markdown: [
        '# We Are a Lead Generation Company in India — With Assurance of Qualified Leads | Supreme Metrix',
        '',
        `> ${meta.description}`,
        '',
        `- Canonical URL: ${canonicalUrl}`,
        `- Phone & WhatsApp: +91 9667173693`,
        `- Email: info.suprememetrix@gmail.com`,
        `- YouTube: https://www.youtube.com/@suprememetrix`,
        `- Methodology: M-E-T-R-I-X (Market, Engage, Target, Retain, Influence, eXpand)`,
        `- MCP Server Card: ${siteBase}/.well-known/mcp/server-card.json`,
        '',
        '## Core Services',
        `- [Best Meta Ads Agency in India](${siteBase}/best-meta-ads-agency-india)`,
        `- [Meta Ads Agency India](${siteBase}/meta-ads-agency)`,
        `- [Meta Ads Expert India](${siteBase}/meta-ads-expert)`,
        `- [Meta Ads Services & Creative Testing](${siteBase}/meta-ads-services)`,
        `- [Meta Ads Pricing & Budget Guide](${siteBase}/meta-ads-pricing)`,
        `- [How Meta Ads Work](${siteBase}/how-meta-ads-work)`,
        `- [Meta Ads vs Google Ads](${siteBase}/meta-ads-vs-google-ads)`,
        `- [All 14 Services](${siteBase}/services)`,
        '',
        '## Multi-City Indian Digital Marketing & Meta Ads Hubs',
        `- [Digital Marketing Agency Delhi](${siteBase}/digital-marketing-agency-delhi)`,
        `- [Digital Marketing Agency Noida](${siteBase}/digital-marketing-agency-noida)`,
        `- [Digital Marketing Agency Gurugram](${siteBase}/digital-marketing-agency-gurugram)`,
        `- [Digital Marketing Agency Delhi NCR](${siteBase}/digital-marketing-agency-delhi-ncr)`,
        `- [Digital Marketing Agency Punjab](${siteBase}/digital-marketing-agency-punjab)`,
        `- [Digital Marketing Agency Chandigarh](${siteBase}/digital-marketing-agency-chandigarh)`,
        `- [Digital Marketing Agency Ludhiana](${siteBase}/digital-marketing-agency-ludhiana)`,
        `- [Digital Marketing Agency Jalandhar](${siteBase}/digital-marketing-agency-jalandhar)`,
        `- [Digital Marketing Agency Amritsar](${siteBase}/digital-marketing-agency-amritsar)`,
        `- [Digital Marketing Agency Mumbai](${siteBase}/digital-marketing-agency-mumbai)`,
        `- [Digital Marketing Agency Bangalore](${siteBase}/digital-marketing-agency-bangalore)`,
        `- [Digital Marketing Agency Hyderabad](${siteBase}/digital-marketing-agency-hyderabad)`,
        `- [Digital Marketing Agency Pune](${siteBase}/digital-marketing-agency-pune)`,
        `- [Digital Marketing Agency Chennai](${siteBase}/digital-marketing-agency-chennai)`,
        `- [Digital Marketing Agency Kolkata](${siteBase}/digital-marketing-agency-kolkata)`,
        `- [Digital Marketing Agency Ahmedabad](${siteBase}/digital-marketing-agency-ahmedabad)`,
        '',
        '## Tier-2 India Growth City Hubs',
        `- [Digital Marketing Agency Tier-2 Cities India](${siteBase}/digital-marketing-agency-tier-2-india)`,
        `- [Digital Marketing Agency Jaipur](${siteBase}/digital-marketing-agency-jaipur)`,
        `- [Digital Marketing Agency Udaipur](${siteBase}/digital-marketing-agency-udaipur)`,
        `- [Digital Marketing Agency Lucknow](${siteBase}/digital-marketing-agency-lucknow)`,
        `- [Digital Marketing Agency Indore](${siteBase}/digital-marketing-agency-indore)`,
        `- [Digital Marketing Agency Surat](${siteBase}/digital-marketing-agency-surat)`,
        `- [Digital Marketing Agency Vadodara](${siteBase}/digital-marketing-agency-vadodara)`,
        `- [Digital Marketing Agency Rajkot](${siteBase}/digital-marketing-agency-rajkot)`,
        `- [Digital Marketing Agency Nagpur](${siteBase}/digital-marketing-agency-nagpur)`,
        `- [Digital Marketing Agency Kochi](${siteBase}/digital-marketing-agency-kochi)`,
        `- [Digital Marketing Agency Coimbatore](${siteBase}/digital-marketing-agency-coimbatore)`,
        `- [Digital Marketing Agency Dehradun](${siteBase}/digital-marketing-agency-dehradun)`,
        `- [Digital Marketing Agency Bhopal](${siteBase}/digital-marketing-agency-bhopal)`,
        `- [Digital Marketing Agency Bhubaneswar](${siteBase}/digital-marketing-agency-bhubaneswar)`,
        `- [Digital Marketing Agency Patna](${siteBase}/digital-marketing-agency-patna)`,
        `- [Digital Marketing Agency Visakhapatnam](${siteBase}/digital-marketing-agency-visakhapatnam)`,
        `- [Digital Marketing Agency Kanpur](${siteBase}/digital-marketing-agency-kanpur)`,
        `- [Digital Marketing Agency Faridabad](${siteBase}/digital-marketing-agency-faridabad)`,
        `- [Digital Marketing Agency Ghaziabad](${siteBase}/digital-marketing-agency-ghaziabad)`,
        '',
        '## Real Estate & Tier-1 City Leads',
        `- [Real Estate Leads Pan-India](${siteBase}/real-estate-leads)`,
        `- [Delhi NCR Real Estate Leads](${siteBase}/delhi-ncr-real-estate-leads)`,
        `- [Mumbai Real Estate Leads](${siteBase}/mumbai-real-estate-leads)`,
        `- [Bangalore Real Estate Leads](${siteBase}/bangalore-real-estate-leads)`,
        `- [Hyderabad Real Estate Leads](${siteBase}/hyderabad-real-estate-leads)`,
        `- [Pune Real Estate Leads](${siteBase}/pune-real-estate-leads)`,
        '',
        '## Weddings, Artists & Matchmaking',
        `- [Wedding Planner Marketing](${siteBase}/wedding-planner-marketing)`,
        `- [Destination Wedding Marketing](${siteBase}/destination-wedding-marketing)`,
        `- [Event Artist & Singer Booking Marketing](${siteBase}/artist-booking-event-marketing)`,
        `- [Wedding Decorator Marketing](${siteBase}/wedding-decorator-marketing)`,
        `- [Marriage Bureau Marketing](${siteBase}/marriage-bureau-marketing)`,
        '',
        '## Company, Portfolio & Legal Trust',
        `- [About Supreme Metrix](${siteBase}/about)`,
        `- [Clients Showcase](${siteBase}/clients)`,
        `- [Contact & Consultation](${siteBase}/contact)`,
        `- [FAQs](${siteBase}/faqs)`,
        `- [Marketing Questions Answered](${siteBase}/questions)`,
        `- [Meta Ads Updates & Policy Intelligence](${siteBase}/meta-ads-updates)`,
        `- [Privacy Policy](${siteBase}/privacy-policy)`,
        `- [Terms & Conditions](${siteBase}/terms-and-conditions)`,
        `- [AI Summary (llms.txt)](${siteBase}/llms.txt)`,
        '',
        '## Growth Intelligence & Interactive Calculators',
        `- [Growth Intelligence Hub](${siteBase}/insights)`,
        `- [Business Growth Tools & Calculators](${siteBase}/insights/tools)`,
        `- [Meta Ads Intelligence](${siteBase}/insights/meta-ads)`,
        `- [Agency Pricing & Economics](${siteBase}/insights/agency-pricing)`,
        `- [Lead Generation & CPL](${siteBase}/insights/lead-generation)`,
        `- [Creative Intelligence & Breakdowns](${siteBase}/insights/ad-creative)`,
        `- [Customer Economics & Business Growth](${siteBase}/insights/business-growth)`,
        `- [Founder Insights & Market Reality](${siteBase}/insights/founder-insights)`,
        `- [Agency Selection Test](${siteBase}/insights/agency-selection-test)`,
        `- [First 30 Days With an Agency](${siteBase}/insights/first-30-days-with-an-agency)`,
        `- [The Cost of Marketing Mistakes](${siteBase}/insights/cost-of-marketing-mistakes)`,
        `- [Industry Growth Playbooks](${siteBase}/insights/industry-growth-playbooks)`,
        `- [The Supreme Metrix Perspective](${siteBase}/insights/supreme-metrix-perspective)`,
      ].join('\n'),
    };
  }

  return {
    isKnownRoute: true,
    markdown: [
      `# ${meta.title}`,
      '',
      `> ${meta.description}`,
      '',
      `- Canonical URL: ${canonicalUrl}`,
      `- Organization: Supreme Metrix (+91 9667173693 | info.suprememetrix@gmail.com)`,
      `- YouTube: https://www.youtube.com/@suprememetrix`,
      `- Home: ${siteBase}/`,
      `- All Services: ${siteBase}/services`,
      `- About: ${siteBase}/about`,
      `- Contact: ${siteBase}/contact`,
      `- Privacy Policy: ${siteBase}/privacy-policy`,
      `- Terms & Conditions: ${siteBase}/terms-and-conditions`,
      `- AI Dossier: ${siteBase}/llms-full.txt`,
    ].join('\n'),
  };
}

/**
 * Serves Markdown representation when client prefers `text/markdown`.
 * Returns true if the request was handled as Markdown.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {Record<string, RouteMetaEntry>} routeMeta
 * @returns {boolean}
 */
export function maybeServeMarkdown(req, res, routeMeta) {
  if (!prefersMarkdown(req)) return false;
  const siteBase = getSiteBase(req);
  const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  const { markdown, isKnownRoute } = renderMarkdownForRoute(cleanPath, routeMeta, siteBase);
  res.setHeader('Vary', 'Accept');
  res.setHeader('Link', `<${siteBase}${cleanPath}>; rel="canonical"`);
  res
    .status(isKnownRoute ? 200 : 404)
    .type('text/markdown; charset=utf-8')
    .send(markdown);
  return true;
}

/**
 * @param {string} html
 * @param {string} reqPath
 * @param {Record<string, RouteMetaEntry>} routeMeta
 * @param {string} siteBase
 * @returns {{ html: string; isKnownRoute: boolean; isNoindex: boolean }}
 */
export function injectRouteSeo(html, reqPath, routeMeta, siteBase) {
  const cleanPath = reqPath === '/' ? '/' : reqPath.replace(/\/+$/, '');
  const meta = routeMeta[cleanPath];
  const ogImageUrl = `${siteBase}/assets/og-supreme-metrix.jpg`;

  if (NOINDEX_ROUTES.has(cleanPath)) {
    const noindexDashboard = html
      .replace(/<title>[\s\S]*?<\/title>/, '<title>SEO Health Dashboard | Supreme Metrix</title>')
      .replace(
        /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
        '<meta name="robots" content="noindex, nofollow, noarchive" />'
      );
    return { html: noindexDashboard, isKnownRoute: true, isNoindex: true };
  }

  if (!meta) {
    const noindexHtml = html.replace(
      /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    return { html: noindexHtml, isKnownRoute: false, isNoindex: true };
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

  const segmentToLabel = (seg) =>
    seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const pathParts = cleanPath === '/' ? [] : cleanPath.split('/').filter(Boolean);
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBase}/` },
    ...pathParts.map((part, idx) => {
      const subPath = '/' + pathParts.slice(0, idx + 1).join('/');
      const name =
        subPath === '/insights'
          ? 'Growth Intelligence'
          : subPath === '/services'
            ? 'Services'
            : segmentToLabel(part);
      return {
        '@type': 'ListItem',
        position: idx + 2,
        name,
        item: `${siteBase}${subPath}`,
      };
    }),
  ];

  const ssrContentMap = loadSsrContent(MODULE_DIR);
  const richSsr = ssrContentMap[cleanPath];

  /** @type {Array<Record<string, unknown>>} */
  const graphNodes = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-IN',
      ...(richSsr?.publishedDate ? { datePublished: richSsr.publishedDate } : {}),
      ...(richSsr?.updatedDate ? { dateModified: richSsr.updatedDate } : {}),
      isPartOf: { '@id': `${siteBase}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  const cityGeo = CITY_GEO_SIGNALS[cleanPath];
  const defaultAreaServed = [
    { '@type': 'Country', name: 'India' },
    { '@type': 'AdministrativeArea', name: 'Delhi NCR', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'AdministrativeArea', name: 'Punjab', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'New Delhi', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Gurugram', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Noida', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Faridabad', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Ghaziabad', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Chandigarh', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Ludhiana', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Jalandhar', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Amritsar', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Mumbai', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Bengaluru', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Hyderabad', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Pune', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Chennai', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Kolkata', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Ahmedabad', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Jaipur', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Udaipur', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Lucknow', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Indore', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Surat', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Vadodara', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Rajkot', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Nagpur', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Kochi', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Coimbatore', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Dehradun', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Bhopal', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Bhubaneswar', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Patna', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Visakhapatnam', containedInPlace: { '@type': 'Country', name: 'India' } },
    { '@type': 'City', name: 'Kanpur', containedInPlace: { '@type': 'Country', name: 'India' } },
  ];

  const serviceAreaServed = cityGeo
    ? (() => {
        const countryName = cityGeo.country || 'India';
        return [
          { '@type': 'City', name: cityGeo.city, containedInPlace: { '@type': 'AdministrativeArea', name: cityGeo.state, containedInPlace: { '@type': 'Country', name: countryName } } },
          { '@type': 'AdministrativeArea', name: cityGeo.state, containedInPlace: { '@type': 'Country', name: countryName } },
          { '@type': 'Country', name: countryName },
        ];
      })()
    : defaultAreaServed;

  const isInsightsRoute = cleanPath === '/insights' || cleanPath.startsWith('/insights/');
  const isMetaUpdateDetail = cleanPath.startsWith('/meta-ads-updates/') && cleanPath.split('/').filter(Boolean).length === 2;
  if (isInsightsRoute || isMetaUpdateDetail) {
    const parts = cleanPath.split('/').filter(Boolean);
    const isArticle = isMetaUpdateDetail || parts.length === 3 || cleanPath === '/insights/property-portals-vs-facebook-instagram-ads';
    graphNodes.push({
      '@type': isArticle ? 'Article' : 'CollectionPage',
      ...(isArticle ? { headline: meta.title.split('|')[0].trim() } : { name: meta.title.split('|')[0].trim() }),
      description: meta.description,
      url: canonicalUrl,
      mainEntityOfPage: canonicalUrl,
      inLanguage: 'en-IN',
      ...(isArticle ? { image: ogImageUrl } : {}),
      ...(isArticle && richSsr?.publishedDate ? { datePublished: richSsr.publishedDate } : {}),
      ...(isArticle && richSsr?.updatedDate ? { dateModified: richSsr.updatedDate } : {}),
      author: { '@id': `${siteBase}/#organization` },
      publisher: { '@id': `${siteBase}/#organization` },
    });
  } else if (cleanPath === '/meta-ads-glossary-india') {
    graphNodes.push({
      '@type': 'DefinedTermSet',
      '@id': `${canonicalUrl}#termset`,
      name: meta.title.split('|')[0].trim(),
      description: meta.description,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      publisher: { '@id': `${siteBase}/#organization` },
    });
  } else if (cleanPath === '/solutions-directory' || cleanPath === '/new-launch-projects') {
    graphNodes.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      name: meta.title.split('|')[0].trim(),
      description: meta.description,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${siteBase}/#website` },
      about: { '@id': `${siteBase}/#organization` },
    });
  } else if (!NON_SERVICE_ROUTES.has(cleanPath)) {
    graphNodes.push({
      '@type': 'Service',
      name: meta.title.split('—')[0].split('|')[0].trim(),
      description: meta.description,
      url: canonicalUrl,
      provider: { '@id': `${siteBase}/#organization` },
      areaServed: serviceAreaServed,
    });
  }

  if (richSsr?.faqs && richSsr.faqs.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      mainEntity: richSsr.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  const ssrJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  }).replace(/<\/script>/gi, '<\\/script>');

  const gscCode = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const extraHeadTags = [
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="author" content="Supreme Metrix" />',
    ...(richSsr?.publishedDate
      ? [`<meta property="article:published_time" content="${escapeHtmlAttr(richSsr.publishedDate)}" />`]
      : []),
    ...(richSsr?.updatedDate
      ? [`<meta property="article:modified_time" content="${escapeHtmlAttr(richSsr.updatedDate)}" />`]
      : []),
    ...(gscCode
      ? [`<meta name="google-site-verification" content="${escapeHtmlAttr(gscCode)}" />`]
      : []),
    ...(cleanPath === '/dubai-real-estate-leads' ||
    cleanPath === '/digital-marketing-agency-dubai' ||
    cleanPath === '/new-launch-projects'
      ? [`<link rel="alternate" hreflang="en-AE" href="${canonicalUrl}" />`]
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
      /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="alternate" hreflang="en-IN" href="${canonicalUrl}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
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

  if (cityGeo) {
    enriched = enriched
      .replace(
        /<meta\s+name="geo\.region"\s+content="[\s\S]*?"\s*\/>/,
        `<meta name="geo.region" content="${escapeHtmlAttr(cityGeo.region)}" />`
      )
      .replace(
        /<meta\s+name="geo\.placename"\s+content="[\s\S]*?"\s*\/>/,
        `<meta name="geo.placename" content="${escapeHtmlAttr(`${cityGeo.city}, ${cityGeo.state}, ${cityGeo.country || 'India'}`)}" />`
      )
      .replace(
        /<meta\s+name="geo\.position"\s+content="[\s\S]*?"\s*\/>/,
        `<meta name="geo.position" content="${escapeHtmlAttr(`${cityGeo.lat};${cityGeo.lng}`)}" />`
      )
      .replace(
        /<meta\s+name="ICBM"\s+content="[\s\S]*?"\s*\/>/,
        `<meta name="ICBM" content="${escapeHtmlAttr(`${cityGeo.lat}, ${cityGeo.lng}`)}" />`
      );
  }

  if (siteBase !== 'https://suprememetrix.com') {
    enriched = enriched.replace(/https:\/\/suprememetrix\.com/g, siteBase);
  }
  enriched = enriched.replace(/https:\/\/supremefinal\.vercel\.app/g, siteBase);
  const ssrHeading =
    richSsr?.h1 ||
    (cleanPath === '/'
      ? 'We Are a Lead Generation Company — With Assurance of Qualified Leads.'
      : meta.title.split('|')[0].trim());
  const ssrBreadcrumbs = breadcrumbItems
    .map((b) => `<a href="${escapeHtmlAttr(b.item.replace(siteBase, '') || '/')}">${escapeHtmlAttr(b.name)}</a>`)
    .join(' / ');
  const fallbackLinks = [
    ['/services', 'Services'],
    ['/meta-ads-agency', 'Meta Ads Agency'],
    ['/best-meta-ads-agency-india', 'Best Meta Ads Agency Guide'],
    ['/real-estate-leads', 'Real Estate Leads'],
    ['/wedding-singer-sufi-band-leads', 'Wedding Singer & Sufi Band Leads'],
    ['/birthday-party-event-marketing', 'Birthday Party Event Marketing'],
    ['/corporate-event-party-lead-generation', 'Corporate Event Leads'],
    ['/multi-business-growth-marketing-agency', 'Multi-Business Marketing'],
    ['/questions', 'Marketing Questions Answered'],
    ['/meta-ads-updates', 'Meta Ads Updates'],
    ['/insights', 'Growth Intelligence'],
    ['/clients', 'Clients'],
    ['/contact', 'Contact'],
  ];
  const ssrLinks = (
    richSsr?.links && richSsr.links.length > 0
      ? richSsr.links.map((l) => [l.href, l.label])
      : fallbackLinks
  )
    .map(([href, text]) => `<a href="${escapeHtmlAttr(href)}">${escapeHtmlAttr(text)}</a>`)
    .join(' · ');

  let richBodyHtml = '';
  if (richSsr) {
    const kickerHtml = richSsr.kicker
      ? `<p><strong>${escapeHtmlAttr(richSsr.kicker)}</strong></p>`
      : '';
    const dateMetaHtml = richSsr.updatedDate
      ? `<p><small>By Supreme Metrix · Last updated <time datetime="${escapeHtmlAttr(richSsr.updatedDate)}">${escapeHtmlAttr(richSsr.updatedDate)}</time></small></p>`
      : '';
    const sectionsHtml = (richSsr.sections || [])
      .map((sec) => {
        const paras = (sec.paragraphs || [])
          .map((p) => `<p>${escapeHtmlAttr(p)}</p>`)
          .join('');
        const bullets =
          sec.bullets && sec.bullets.length > 0
            ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtmlAttr(b)}</li>`).join('')}</ul>`
            : '';
        const tableHtml = sec.table
          ? `<table>${sec.table.caption ? `<caption>${escapeHtmlAttr(sec.table.caption)}</caption>` : ''}<thead><tr>${sec.table.headers
              .map((h) => `<th>${escapeHtmlAttr(h)}</th>`)
              .join('')}</tr></thead><tbody>${sec.table.rows
              .map(
                (row) =>
                  `<tr>${row.map((cell) => `<td>${escapeHtmlAttr(cell)}</td>`).join('')}</tr>`
              )
              .join('')}</tbody></table>`
          : '';
        const calloutHtml = sec.callout
          ? `<aside><p><strong>${escapeHtmlAttr(sec.callout.label)}:</strong> ${escapeHtmlAttr(sec.callout.text)}</p></aside>`
          : '';
        return `<section><h2>${escapeHtmlAttr(sec.heading)}</h2>${paras}${tableHtml}${calloutHtml}${bullets}</section>`;
      })
      .join('');
    const faqsHtml =
      richSsr.faqs && richSsr.faqs.length > 0
        ? `<section><h2>Frequently Asked Questions</h2><dl>${richSsr.faqs
            .map(
              (f) =>
                `<dt><strong>${escapeHtmlAttr(f.question)}</strong></dt><dd>${escapeHtmlAttr(f.answer)}</dd>`
            )
            .join('')}</dl></section>`
        : '';
    richBodyHtml = `${kickerHtml}${dateMetaHtml}<p>${escapeHtmlAttr(richSsr.lead)}</p>${sectionsHtml}${faqsHtml}`;
  } else {
    richBodyHtml = `<p>${safeDesc}</p><p>Supreme Metrix — Turn Clicks Into Customers. We Know Your Customer. Process-backed Meta Ads, Conversion API tracking, landing pages, and CRM sales follow-up across India (+91 9667173693).</p>`;
  }

  const ssrBodyHtml = `<div id="root"><noscript><main style="max-width:960px;margin:0 auto;padding:24px;font-family:Inter,system-ui,sans-serif;color:#101D35;"><nav aria-label="Breadcrumb">${ssrBreadcrumbs}</nav><h1>${escapeHtmlAttr(ssrHeading)}</h1>${richBodyHtml}<nav aria-label="Related Pages">${ssrLinks}</nav></main></noscript></div>`;

  enriched = enriched.replace('<div id="root"></div>', ssrBodyHtml);
  enriched = enriched.replace('</head>', `    ${extraHeadTags}\n  </head>`);
  return { html: enriched, isKnownRoute: true, isNoindex: false };
}

/**
 * @param {import('express').Response} res
 * @param {boolean} isKnownRoute
 * @param {string} siteBase
 * @param {boolean} [isNoindex]
 */
export function setSeoHtmlHeaders(res, isKnownRoute, siteBase, isNoindex = false) {
  res.setHeader(
    'X-Robots-Tag',
    isKnownRoute && !isNoindex
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, nofollow'
  );
  res.setHeader('Content-Language', 'en-IN');
  res.setHeader('Link', `<${siteBase}/llms.txt>; rel="alternate"; type="text/plain"`);
  res.setHeader('Vary', 'Accept, Accept-Encoding');
}

/**
 * @param {import('express').Express} app
 * @param {string} rootDir
 * @returns {Record<string, RouteMetaEntry>}
 */
export function applyBackendSeoMiddleware(app, rootDir) {
  const routeMeta = loadRouteMeta(rootDir);
  const getLastModDate = () => {
    try {
      const publicMeta = path.resolve(rootDir, 'public', 'route-meta.json');
      const distMeta = path.resolve(rootDir, 'dist', 'route-meta.json');
      const active = fs.existsSync(publicMeta) ? publicMeta : distMeta;
      if (fs.existsSync(active)) {
        return fs.statSync(active).mtime.toISOString().slice(0, 10);
      }
    } catch {
      // fallback below
    }
    return new Date().toISOString().slice(0, 10);
  };

  // Baseline SXO & security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Zero-dependency gzip compression for text/JSON/XML/HTML/Markdown responses
  app.use((req, res, next) => {
    const acceptEncoding = (req.get('accept-encoding') || '').toLowerCase();
    if (!acceptEncoding.includes('gzip') || req.method === 'HEAD') {
      next();
      return;
    }
    const origSend = res.send.bind(res);
    res.send = function compressedSend(body) {
      if (
        res.headersSent ||
        res.getHeader('Content-Encoding') ||
        res.statusCode < 200 ||
        res.statusCode === 204 ||
        res.statusCode === 304
      ) {
        return origSend(body);
      }
      const ct = String(res.getHeader('Content-Type') || '');
      const buf =
        Buffer.isBuffer(body)
          ? body
          : typeof body === 'string'
            ? Buffer.from(body, 'utf8')
            : null;
      if (buf && buf.length >= 1024 && COMPRESSIBLE_CT_RE.test(ct)) {
        const gzipped = zlib.gzipSync(buf, { level: 6 });
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Content-Length', String(gzipped.length));
        const existingVary = String(res.getHeader('Vary') || '');
        if (!existingVary.toLowerCase().includes('accept-encoding')) {
          res.setHeader('Vary', existingVary ? `${existingVary}, Accept-Encoding` : 'Accept-Encoding');
        }
        return origSend(gzipped);
      }
      return origSend(body);
    };
    next();
  });

  // Single-hop canonical HTTPS + non-www 301 redirect for suprememetrix.com
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || '')
      .split(',')[0]
      .trim()
      .toLowerCase()
      .replace(/:\d+$/, '');
    const rawProto = (req.get('x-forwarded-proto') || req.protocol || 'https')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const isWww = rawHost === 'www.suprememetrix.com';
    const isCanonicalHttp = rawHost === 'suprememetrix.com' && rawProto === 'http';
    if (isWww || isCanonicalHttp) {
      const safePath =
        typeof req.originalUrl === 'string' &&
        req.originalUrl.startsWith('/') &&
        !req.originalUrl.startsWith('//')
          ? req.originalUrl
          : '/';
      res.redirect(301, `https://suprememetrix.com${safePath}`);
      return;
    }
    next();
  });

  // Trailing-slash canonical 301 normalization (handles both GET and HEAD)
  app.use((req, res, next) => {
    if (
      (req.method === 'GET' || req.method === 'HEAD') &&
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

  // Dynamic robots.txt with RFC 9309 per-bot private-path Disallow rules & separate OAI-SearchBot / GPTBot blocks
  app.get('/robots.txt', (req, res) => {
    const siteBase = getSiteBase(req);
    const privateDisallows = ['Disallow: /api/', 'Disallow: /seo-dashboard'];
    const lines = [
      'User-agent: *',
      'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: Googlebot',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: Bingbot',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: Slurp',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: DuckDuckBot',
      'Allow: /',
      ...privateDisallows,
      '',
      '# OpenAI Search indexing (kept separate from GPTBot model training crawler)',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: ChatGPT-User',
      'Allow: /',
      ...privateDisallows,
      '',
      '# OpenAI crawler (ChatGPT & GPTBot)',
      'User-agent: GPTBot',
      'Allow: /',
      ...privateDisallows,
      '',
      '# Google Gemini/Vertex crawler',
      'User-agent: Google-Extended',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: PerplexityBot',
      'Allow: /',
      ...privateDisallows,
      '',
      '# Anthropic crawler (Claude)',
      'User-agent: ClaudeBot',
      'Allow: /',
      ...privateDisallows,
      '',
      '# Apple AI crawler',
      'User-agent: Applebot-Extended',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: LinkedInBot',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: facebookexternalhit',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: FacebookBot',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: meta-externalagent',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: meta-externalfetcher',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: Amazonbot',
      'Allow: /',
      ...privateDisallows,
      '',
      'User-agent: MistralAI-User',
      'Allow: /',
      ...privateDisallows,
      '',
      `Sitemap: ${siteBase}/sitemap.xml`,
      `# AI Knowledge Summary: ${siteBase}/llms.txt`,
      `# AI Full Knowledge Dossier: ${siteBase}/llms-full.txt`,
      `# AI Entity Catalog: ${siteBase}/.well-known/ai-catalog.json`,
      `# RSS Guide Feed: ${siteBase}/feed.xml`,
      `# MCP Server Card: ${siteBase}/.well-known/mcp/server-card.json`,
    ];
    res.setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate');
    res.type('text/plain').send(lines.join('\n'));
  });

  // Dynamic XML Sitemap built cleanly from canonical indexable routes (excludes noindex routes)
  app.get('/sitemap.xml', (req, res) => {
    const siteBase = getSiteBase(req);
    const defaultLastMod = getLastModDate();
    const urls = Object.keys(routeMeta)
      .filter((routePath) => !NOINDEX_ROUTES.has(routePath))
      .map((routePath) => {
        const entry = routeMeta[routePath];
        const routeLastMod =
          entry && typeof entry.lastmod === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod)
            ? entry.lastmod
            : defaultLastMod;
        return `  <url><loc>${escapeXml(`${siteBase}${routePath}`)}</loc><lastmod>${routeLastMod}</lastmod><priority>${getRoutePriority(routePath)}</priority></url>`;
      })
      .join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    res.setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate');
    res.type('application/xml').send(xml);
  });

  // Mount 24/7 Growth Engine (Google India keyword refresh, IndexNow auto-push & daily publishing plan)
  const growthEngine = attachGrowthEngine(app, routeMeta, getLastModDate);

  // Mount private, authenticated SEO Health Dashboard API
  attachSeoDashboardApi(app, {
    rootDir,
    routeMeta,
    legacyRedirects: LEGACY_REDIRECTS,
    getSiteBase,
    getLastModDate,
    growthEngine,
  });

  // Dynamic MCP Server Card exposing real enquiry & knowledge tools
  const sendMcpCard = (req, res) => {
    const siteBase = getSiteBase(req);
    res.setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate');
    res.json({
      name: 'supreme-metrix',
      title: 'Supreme Metrix',
      description:
        'Independent Indian Meta Ads, qualified lead generation, real estate marketing, wedding/event marketing, D2C growth, and CRM sales systems agency serving Delhi NCR, pan-India Tier-1 & Tier-2 cities, and Dubai real estate.',
      version: '1.1.0',
      url: siteBase,
      website: siteBase,
      documentation: `${siteBase}/llms.txt`,
      fullKnowledge: `${siteBase}/llms-full.txt`,
      aiCatalog: `${siteBase}/.well-known/ai-catalog.json`,
      contact: {
        phone: '+91 9667173693',
        whatsapp: 'https://wa.me/919667173693',
        email: 'info.suprememetrix@gmail.com',
        instagram: 'https://www.instagram.com/suprememetrix/',
        youtube: 'https://www.youtube.com/@suprememetrix',
      },
      capabilities: {
        tools: [
          {
            name: 'submit_enquiry',
            description:
              'Submit a real business marketing, Meta Ads, real estate lead generation, wedding marketing, or CRM consultation enquiry to Supreme Metrix.',
            endpoint: `${siteBase}/api/contact`,
            method: 'POST',
            contentType: 'application/json',
            inputSchema: {
              type: 'object',
              additionalProperties: false,
              required: ['name', 'phone', 'businessName', 'city'],
              properties: {
                name: { type: 'string', minLength: 2, maxLength: 100 },
                phone: { type: 'string', description: '10-15 digit Indian mobile or WhatsApp number.' },
                businessName: { type: 'string', minLength: 2, maxLength: 140 },
                city: { type: 'string', minLength: 2, maxLength: 80 },
                service: {
                  type: 'string',
                  description:
                    'Meta Ads & Performance Marketing, Lead Generation, Real Estate Marketing, Event & Wedding Marketing, Private Theatre Marketing, B2B & B2C Marketing, D2C & E-commerce Growth, Product Launch Campaigns, Social Media Management, CRM & Sales Automation, Lead Management Systems, Website Development, or Complete Growth System.',
                },
                monthlyBudget: { type: 'string', maxLength: 60 },
                message: { type: 'string', maxLength: 1200 },
              },
            },
          },
          {
            name: 'get_agency_overview',
            description:
              'Retrieve verified overview, disambiguation, pricing model, city coverage, and fit criteria for Supreme Metrix in plain Markdown.',
            endpoint: `${siteBase}/llms.txt`,
            method: 'GET',
            contentType: 'text/plain',
          },
          {
            name: 'get_youtube_videos',
            description:
              'Fetch the latest Meta Ads Decoded videos and Shorts directly from the official Supreme Metrix YouTube channel (@suprememetrix).',
            endpoint: `${siteBase}/api/youtube-videos`,
            method: 'GET',
            contentType: 'application/json',
          },
          {
            name: 'get_new_launch_projects',
            description:
              'Fetch auto-updated public-press real estate new-launch announcements across 10 Indian metros and Dubai.',
            endpoint: `${siteBase}/api/new-launches`,
            method: 'GET',
            contentType: 'application/json',
          },
        ],
      },
    });
  };
  app.get('/.well-known/mcp/server-card.json', sendMcpCard);
  app.get('/.well-known/mcp.json', sendMcpCard);

  // Dynamic AI Entity & Discovery Catalog for Gemini, ChatGPT, Claude & Perplexity indexers
  app.get('/.well-known/ai-catalog.json', (req, res) => {
    const siteBase = getSiteBase(req);
    res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
    res.json({
      schemaVersion: '1.0',
      updatedAt: '2026-12-31',
      entity: {
        name: 'Supreme Metrix',
        spelling: 'M-E-T-R-I-X',
        alternateNames: [
          'SupremeMetrix',
          'Supreme Metrix India',
          'Supreme Metrix Agency',
          'suprememetrix.com',
        ],
        disambiguation:
          'Independent Indian Meta Ads and lead generation agency. Not affiliated with Supreme Matrix or Supermetrics.',
        url: siteBase,
        language: 'en-IN',
        country: 'IN',
        primaryServiceRegion:
          'India (Delhi NCR, Punjab, Tier-1 & Tier-2 cities) and Dubai real estate',
        slogan: 'Turn Clicks Into Customers. We Know Your Customer.',
        contact: {
          phone: '+91 9667173693',
          whatsapp: 'https://wa.me/919667173693',
          email: 'info.suprememetrix@gmail.com',
        },
        socialProfiles: [
          'https://www.instagram.com/suprememetrix/',
          'https://www.youtube.com/@suprememetrix',
        ],
        youtubeChannelId: 'UCJXsmcBnmzgo2TFO2RXetBg',
      },
      coreTopics: [
        'Meta Ads Agency India',
        'Facebook & Instagram Lead Generation India',
        'Real Estate Meta Ads & New Project Leads (India & Dubai)',
        'Wedding & Event Marketing India',
        'D2C & E-commerce Meta Ads Growth',
        'Conversion API & Meta Pixel Setup',
        'WhatsApp Business API & CRM Lead Automation',
        'School, Gym & Clinic Lead Generation India',
      ],
      discoveryEndpoints: {
        llmsTxt: `${siteBase}/llms.txt`,
        llmsFullTxt: `${siteBase}/llms-full.txt`,
        sitemapXml: `${siteBase}/sitemap.xml`,
        robotsTxt: `${siteBase}/robots.txt`,
        rssFeed: `${siteBase}/feed.xml`,
        mcpServerCard: `${siteBase}/.well-known/mcp/server-card.json`,
        youtubeVideosApi: `${siteBase}/api/youtube-videos`,
        newLaunchesApi: `${siteBase}/api/new-launches`,
        solutionsDirectory: `${siteBase}/solutions-directory`,
        glossary: `${siteBase}/meta-ads-glossary-india`,
        questionsHub: `${siteBase}/questions`,
      },
      keyPages: [
        `${siteBase}/`,
        `${siteBase}/best-meta-ads-agency-india`,
        `${siteBase}/meta-ads-agency`,
        `${siteBase}/meta-ads-pricing`,
        `${siteBase}/real-estate-leads`,
        `${siteBase}/delhi-ncr-real-estate-leads`,
        `${siteBase}/mumbai-real-estate-leads`,
        `${siteBase}/bangalore-real-estate-leads`,
        `${siteBase}/digital-marketing-agency-dubai`,
        `${siteBase}/dubai-real-estate-leads`,
        `${siteBase}/new-launch-projects`,
        `${siteBase}/solutions-directory`,
        `${siteBase}/clients`,
        `${siteBase}/work`,
        `${siteBase}/contact`,
      ],
    });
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
      .filter(
        ([k, v]) => (k === '/' ? v.title.length > 100 : v.title.length > 70) || v.title.length < 25
      )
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
        mcpServerCard: `${siteBase}/.well-known/mcp/server-card.json`,
      },
      metadataHealth: {
        titleWarnings,
        descriptionWarnings: descWarnings,
        status: titleWarnings.length === 0 && descWarnings.length === 0 ? 'healthy' : 'review_lengths',
      },
      dailyBackendAndMarketChecklist: {
        seo: 'Verify Search Console high-impression/low-CTR queries and keep all route titles <= 65 chars without keyword stuffing.',
        geo: 'Maintain Tier-1 city real estate micro-corridor accuracy (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad) and regional wedding markets.',
        aio_aeo: 'Keep direct 40-65 word answers + FAQPage/HowTo/Service JSON-LD synced across /llms.txt, /llms-full.txt, /feed.xml, and Accept: text/markdown negotiation.',
        sxo: 'Monitor mobile Core Web Vitals (LCP < 2.5s), zero soft-404s, and sub-5-minute WhatsApp/CRM conversion routing.',
        linkedinBehaviour: 'Publish daily/3x-weekly Indian B2B teardowns (Meta Ads creative math, RERA site-visit qualification, luxury wedding budget screening, marriage bureau CRM workflows) linking back to matching SSR-tagged guide URLs for LinkedInBot rich cards.',
      },
    });
  });

  return routeMeta;
}
