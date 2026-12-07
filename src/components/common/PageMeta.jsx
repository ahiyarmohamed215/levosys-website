import { useEffect } from 'react';
import { siteContent } from '../../data/siteContent';

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el && content) {
    el.setAttribute('content', content);
  }
}

export function PageMeta({ title, description, isHome = false }) {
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
  }, [title, description, isHome]);

  return null;
}
