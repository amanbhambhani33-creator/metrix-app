declare global {
  interface Window {
    dataLayer?: Array<unknown>;
    gtag?: (...args: unknown[]) => void;
    fbq?: {
      (...args: unknown[]): void;
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[][];
      push?: (...args: unknown[]) => void;
      loaded?: boolean;
      version?: string;
    };
    _fbq?: Window['fbq'];
  }
}

export interface AttributionContext {
  landing_page_path: string;
  source_page_path: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  gclid: string;
}

const ATTRIBUTION_STORAGE_KEY = 'sm_attribution_v1';
const TRACKED_QUERY_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
] as const;

let trackingInitialized = false;

function ensureMetaPixelStub(): void {
  if (typeof window === 'undefined' || typeof window.fbq === 'function') return;
  const stub = function fbqStub(...args: unknown[]) {
    if (stub.callMethod) {
      stub.callMethod(...args);
    } else {
      stub.queue?.push(args);
    }
  } as NonNullable<Window['fbq']>;
  stub.push = stub;
  stub.loaded = true;
  stub.version = '2.0';
  stub.queue = [];
  window.fbq = stub;
  if (!window._fbq) window._fbq = stub;
}

export function initTrackingScripts(): void {
  if (trackingInitialized || typeof window === 'undefined') return;
  trackingInitialized = true;

  const gtmId = import.meta.env.VITE_GTM_ID?.trim();
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();

  if (gtmId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  } else if (gaId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // Standard gtag signature pushes the Arguments object into dataLayer
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    window.gtag('config', gaId, { send_page_view: true });
  }

  if (pixelId) {
    // Queue init/PageView before async fbevents.js loads so cold-start events are never dropped
    ensureMetaPixelStub();
    window.fbq?.('init', pixelId);
    window.fbq?.('track', 'PageView');
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
}

export function captureAttributionContext(): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const existing: Partial<AttributionContext> = raw ? JSON.parse(raw) : {};
    const params = new URLSearchParams(window.location.search);

    const updated: AttributionContext = {
      landing_page_path: existing.landing_page_path || window.location.pathname,
      source_page_path: window.location.pathname,
      utm_source: params.get('utm_source')?.trim().slice(0, 100) || existing.utm_source || '',
      utm_medium: params.get('utm_medium')?.trim().slice(0, 100) || existing.utm_medium || '',
      utm_campaign: params.get('utm_campaign')?.trim().slice(0, 140) || existing.utm_campaign || '',
      utm_content: params.get('utm_content')?.trim().slice(0, 140) || existing.utm_content || '',
      utm_term: params.get('utm_term')?.trim().slice(0, 140) || existing.utm_term || '',
      fbclid: params.get('fbclid')?.trim().slice(0, 200) || existing.fbclid || '',
      gclid: params.get('gclid')?.trim().slice(0, 200) || existing.gclid || '',
    };

    // Only overwrite tracked keys cleanly when sessionStorage is writable
    if (
      !existing.landing_page_path ||
      TRACKED_QUERY_KEYS.some((k) => Boolean(params.get(k)))
    ) {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(updated));
    }
  } catch {
    // Ignore storage unavailability (private browsing / restricted iframes)
  }
}

export function getAttributionContext(): AttributionContext {
  const fallback: AttributionContext = {
    landing_page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    source_page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_content: '',
    utm_term: '',
    fbclid: '',
    gclid: '',
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AttributionContext>;
    return {
      ...fallback,
      ...parsed,
      source_page_path: window.location.pathname,
    };
  } catch {
    return fallback;
  }
}

export function generateEventId(prefix = 'sm'): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackPageView(pagePath: string, pageTitle?: string): void {
  if (typeof window === 'undefined') return;
  const contentGroup =
    pagePath === '/'
      ? 'Home'
      : pagePath.startsWith('/services')
      ? 'Service'
      : pagePath.startsWith('/digital-marketing-agency-')
      ? 'City'
      : pagePath.startsWith('/insights')
      ? 'Insight'
      : pagePath.startsWith('/meta-ads-updates')
      ? 'MetaUpdates'
      : pagePath === '/questions' || pagePath === '/faqs'
      ? 'Questions'
      : 'Vertical';

  trackEvent('spa_page_view', {
    page_path: pagePath,
    page_title: pageTitle || document.title,
    content_group: contentGroup,
  });
}

/**
 * Distinct funnel events:
 * - form_submit: User passed validation and submitted the enquiry form (attempt)
 * - generate_lead: Server confirmed HTTP 201 enquiry receipt (verified enquiry)
 * - consultation_request: High-intent CTA click aimed at booking a consultation
 * - whatsapp_click / phone_click: Direct contact channel click
 * - cta_click: Key commercial CTA interaction
 * - qualified_lead: NEVER fired on client button clicks; emit only from CRM/offline conversion sync.
 */
export function trackFormSubmit(service: string, city: string, eventId: string): void {
  const attribution = getAttributionContext();
  trackEvent('form_submit', {
    form_id: 'contact_enquiry_form',
    service_category: service,
    city,
    source_page_path: attribution.source_page_path,
    event_id: eventId,
  });
}

export function trackConsultationRequest(context: string, serviceOrPage: string): void {
  trackEvent('consultation_request', {
    location_context: context,
    service_category: serviceOrPage,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  });
}

export function trackCtaClick(ctaLabel: string, destinationPath: string, context: string): void {
  trackEvent('cta_click', {
    cta_label: ctaLabel.slice(0, 80),
    destination_path: destinationPath,
    location_context: context,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  });
}

export function trackLeadSubmission(
  service: string,
  city: string,
  options?: { monthlyBudget?: string; eventId?: string; sourcePagePath?: string }
): void {
  const attribution = getAttributionContext();
  const eventId = options?.eventId || generateEventId('lead');

  trackEvent('generate_lead', {
    lead_source: 'contact_form',
    service_category: service,
    city,
    monthly_budget_band: options?.monthlyBudget || 'unspecified',
    source_page_path: options?.sourcePagePath || attribution.source_page_path,
    landing_page_path: attribution.landing_page_path,
    event_id: eventId,
  });

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(
      'track',
      'Lead',
      { content_name: service, city },
      { eventID: eventId }
    );
  }
}

export function trackWhatsAppClick(context: string): void {
  trackEvent('whatsapp_click', {
    contact_channel: 'whatsapp',
    location_context: context,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  });

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: `WhatsApp: ${context}` });
  }
}

export function trackPhoneClick(context: string): void {
  trackEvent('phone_click', {
    contact_channel: 'phone',
    location_context: context,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  });

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: `Phone: ${context}` });
  }
}

export function trackInstagramClick(context: string): void {
  trackEvent('instagram_click', {
    platform: 'instagram',
    location_context: context,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
  });
}

export function trackSearchSelect(searchTerm: string, selectedPath: string, resultGroup: string): void {
  trackEvent('search_select', {
    search_term: searchTerm.slice(0, 80),
    selected_path: selectedPath,
    result_group: resultGroup,
  });
}
