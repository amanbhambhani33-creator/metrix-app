import { useEffect } from 'react';
import { SITE_URL } from '../data/siteData';

interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
  publishedTime?: string;
  modifiedTime?: string;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function PageSEO({
  title,
  description,
  path,
  schema,
  publishedTime,
  modifiedTime,
}: PageSEOProps) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const runtimeOrigin =
      typeof window !== 'undefined' &&
      !['localhost', '127.0.0.1'].includes(window.location.hostname)
        ? window.location.origin
        : SITE_URL;
    const canonicalUrl = `${runtimeOrigin}${cleanPath}`;
    const defaultOgImage = `${runtimeOrigin}/assets/og-supreme-metrix.jpg`;

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', defaultOgImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', title);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', defaultOgImage);

    if (publishedTime) {
      upsertMeta('meta[property="article:published_time"]', 'property', 'article:published_time', publishedTime);
    } else {
      document.head.querySelector('meta[property="article:published_time"]')?.remove();
    }
    if (modifiedTime) {
      upsertMeta('meta[property="article:modified_time"]', 'property', 'article:modified_time', modifiedTime);
    } else {
      document.head.querySelector('meta[property="article:modified_time"]')?.remove();
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    for (const hreflang of ['en-IN', 'x-default'] as const) {
      let alt = document.head.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${hreflang}"]`
      );
      if (!alt) {
        alt = document.createElement('link');
        alt.setAttribute('rel', 'alternate');
        alt.setAttribute('hreflang', hreflang);
        document.head.appendChild(alt);
      }
      alt.setAttribute('href', canonicalUrl);
    }

    const dynamicSchemaId = 'page-structured-data';
    const existingScript = document.getElementById(dynamicSchemaId);
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = dynamicSchemaId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, path, schema, publishedTime, modifiedTime]);

  return null;
}
