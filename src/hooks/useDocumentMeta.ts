import { useEffect } from 'react';
import { ENV } from '@/config/environment';
import { useLanguage } from '@/hooks/useLanguage';
import type { LanguageCode } from '@/types';

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
  noindex?: boolean;
  localizedMeta?: Partial<Record<LanguageCode, { title: string; description: string }>>;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_OG_IMAGE_PATH = '/logo/renatus-logo-original.jpg';
const OG_LOCALE_MAP: Record<LanguageCode, string> = {
  en: 'en_IN',
  mr: 'mr_IN',
  hi: 'hi_IN',
};

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${ENV.siteUrl}${normalized}`;
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, extraAttrs?: Record<string, string>): void {
  const selectorParts = [`link[rel="${rel}"]`];
  if (extraAttrs?.hreflang) {
    selectorParts.push(`[hreflang="${extraAttrs.hreflang}"]`);
  }
  const selector = selectorParts.join('');
  let link = document.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (extraAttrs) {
      for (const [k, v] of Object.entries(extraAttrs)) {
        link.setAttribute(k, v);
      }
    }
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath = '/',
  image = DEFAULT_OG_IMAGE_PATH,
  noindex = false,
  localizedMeta,
  structuredData,
}: DocumentMetaOptions): void {
  const { language } = useLanguage();

  useEffect(() => {
    const activeLocalized = localizedMeta?.[language];
    const resolvedTitle = activeLocalized?.title ?? title;
    const resolvedDescription = activeLocalized?.description ?? description;

    const fullTitle =
      resolvedTitle.includes('Renatus Cancer Centre') || resolvedTitle.includes('रेनाटस')
        ? resolvedTitle
        : `${resolvedTitle} | Renatus Cancer Centre`;

    const canonicalUrl = toAbsoluteUrl(canonicalPath);
    const absoluteImageUrl = toAbsoluteUrl(image);

    document.documentElement.lang = language;
    document.title = fullTitle;

    upsertMetaTag('name', 'description', resolvedDescription);
    upsertMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    upsertMetaTag('property', 'og:site_name', 'Renatus Cancer Centre');
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:locale', OG_LOCALE_MAP[language]);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', resolvedDescription);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', absoluteImageUrl);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', resolvedDescription);
    upsertMetaTag('name', 'twitter:image', absoluteImageUrl);

    upsertLinkTag('canonical', canonicalUrl);
    upsertLinkTag('alternate', canonicalUrl, { hreflang: 'x-default' });
    upsertLinkTag('alternate', canonicalUrl, { hreflang: 'en-IN' });
    upsertLinkTag('alternate', canonicalUrl, { hreflang: 'mr-IN' });
    upsertLinkTag('alternate', canonicalUrl, { hreflang: 'hi-IN' });

    const existingJsonLd = document.querySelectorAll('script[data-renatus-jsonld="true"]');
    existingJsonLd.forEach((node) => node.remove());

    if (structuredData) {
      const schemas = Array.isArray(structuredData) ? structuredData : [structuredData];
      for (const schema of schemas) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-renatus-jsonld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    }

    return () => {
      document.querySelectorAll('script[data-renatus-jsonld="true"]').forEach((node) => {
        node.remove();
      });
    };
  }, [title, description, canonicalPath, image, noindex, language, localizedMeta, structuredData]);
}
