import { useEffect } from 'react';

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
}

const SITE_ORIGIN = 'https://renatuscentre.com';

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useDocumentMeta({ title, description, canonicalPath = '/' }: DocumentMetaOptions): void {
  useEffect(() => {
    const fullTitle = title.includes('Renatus Cancer Centre')
      ? title
      : `${title} | Renatus Cancer Centre`;
    document.title = fullTitle;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', `${SITE_ORIGIN}${canonicalPath}`);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_ORIGIN}${canonicalPath}`);
  }, [title, description, canonicalPath]);
}
