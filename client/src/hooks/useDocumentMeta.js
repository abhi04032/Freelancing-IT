import { useEffect } from 'react';

const upsertMeta = (selector, attrName, attrValue, content) => {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export function useDocumentMeta({ title, description, noIndex = false }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Independent IT Career Support`
      : 'Independent IT Career Support';

    document.title = fullTitle;
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta(
        'meta[property="og:description"]',
        'property',
        'og:description',
        description
      );
    }

    if (typeof window !== 'undefined') {
      const canonicalHref = `${window.location.origin}${window.location.pathname}`;
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (noIndex) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [title, description, noIndex]);
}
