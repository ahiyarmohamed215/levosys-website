import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteContent } from '../../data/siteContent';

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el && content) {
    el.setAttribute('content', content);
  }
}

export function PageMeta({ title, description, isHome = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = isHome
      ? siteContent.seo.defaultTitle
      : `${title} | ${siteContent.seo.siteTitleSuffix}`;
    const metaDesc = description || siteContent.seo.defaultDescription;

    document.title = fullTitle;
    setMetaContent('meta[name="description"]', metaDesc);
    setMetaContent('meta[property="og:title"]', fullTitle);
    setMetaContent('meta[property="og:description"]', metaDesc);
    setMetaContent('meta[name="twitter:title"]', fullTitle);
    setMetaContent('meta[name="twitter:description"]', metaDesc);

    if (siteContent.contact.domainVerified && siteContent.contact.domain) {
      const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
      const canonicalUrl = `https://${siteContent.contact.domain}${normalizedPath}`;
      setMetaContent('meta[property="og:url"]', canonicalUrl);
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute('href', canonicalUrl);
      }
    }
  }, [title, description, isHome, pathname]);

  return null;
}
