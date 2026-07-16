import { useEffect } from 'react';

/**
 * SEOHead — Unified SEO / AEO / GEO / SXO / AIO component
 *
 * Handles:
 *  • Page title, meta description, canonical, Open Graph, Twitter Card
 *  • JSON-LD structured data (any schema type)
 *  • AI answer-engine friendly meta (speakable, citation hints)
 *  • Hreflang / locale signals
 */

interface SEOHeadProps {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: string;
  keywords?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
  locale?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
  };
}

export default function SEOHead({
  title,
  description,
  canonical,
  ogImage = 'https://lorvixsolutions.in/logo.png',
  ogImageAlt = 'Lorvix Solutions website design and web development agency',
  ogType = 'website',
  keywords,
  schema,
  noIndex = false,
  locale = 'en_US',
  article,
}: SEOHeadProps) {
  useEffect(() => {
    // ── Title ──
    document.title = title;

    // ── Helper: upsert <meta> ──
    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      const selector = `meta[${attr}="${key}"]`;
      let tag = document.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // ── Helper: upsert <link> ──
    const setLink = (rel: string, href: string, attrs?: Record<string, string>) => {
      const extra = attrs ? Object.entries(attrs).map(([k, v]) => `[${k}="${v}"]`).join('') : '';
      const selector = `link[rel="${rel}"]${extra}`;
      let tag = document.querySelector(selector) as HTMLLinkElement | null;
      if (!tag) {
        tag = document.createElement('link');
        tag.setAttribute('rel', rel);
        if (attrs) Object.entries(attrs).forEach(([k, v]) => tag!.setAttribute(k, v));
        document.head.appendChild(tag);
      }
      tag.setAttribute('href', href);
    };

    // ── Standard SEO ──
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    document.querySelector('meta[name="keywords"]')?.remove();

    // ── Canonical ──
    setLink('canonical', canonical);

    // ── Open Graph ──
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:image:alt', ogImageAlt);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:locale', locale);
    setMeta('property', 'og:locale:alternate', 'en_GB');
    setMeta('property', 'og:site_name', 'Lorvix Solutions');

    // ── Twitter Card ──
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', ogImage);
    setMeta('name', 'twitter:image:alt', ogImageAlt);

    // ── Article-specific OG tags ──
    if (article) {
      if (article.publishedTime) setMeta('property', 'article:published_time', article.publishedTime);
      if (article.modifiedTime) setMeta('property', 'article:modified_time', article.modifiedTime);
      if (article.author) setMeta('property', 'article:author', article.author);
    }

    // ── AEO / GEO / AIO: AI-friendly meta signals ──
    setMeta('name', 'author', 'Lorvix Solutions');
    setMeta('name', 'publisher', 'Lorvix Solutions');
    document.querySelector('meta[name="geo.region"]')?.remove();
    setMeta('name', 'geo.placename', 'Remote website design studio');
    document.querySelector('meta[name="geo.position"]')?.remove();
    document.querySelector('meta[name="ICBM"]')?.remove();

    // ── Hreflang ──
    setLink('alternate', canonical, { hreflang: 'en' });
    setLink('alternate', canonical, { hreflang: 'en-us' });
    setLink('alternate', canonical, { hreflang: 'en-gb' });
    setLink('alternate', canonical, { hreflang: 'en-ca' });
    setLink('alternate', canonical, { hreflang: 'en-au' });
    setLink('alternate', canonical, { hreflang: 'en-in' });
    setLink('alternate', canonical, { hreflang: 'x-default' });

    // ── JSON-LD structured data ──
    const primaryPages = [
      {
        position: 1,
        name: 'Home',
        url: 'https://lorvixsolutions.in/',
        description: 'Lorvix Solutions global web development agency homepage.',
      },
      {
        position: 2,
        name: 'Global Web Development Services',
        url: 'https://lorvixsolutions.in/web-development',
        description: 'International web development services, portfolio, process, and trust signals.',
      },
      {
        position: 3,
        name: 'Website Design Agency',
        url: 'https://lorvixsolutions.in/website-design-agency',
        description: 'Professional website design for startups, B2B teams, and manufacturing companies.',
      },
      {
        position: 4,
        name: 'Business Website Development',
        url: 'https://lorvixsolutions.in/business-website-development',
        description: 'Business website development for B2B companies, startups, and manufacturing teams.',
      },
      {
        position: 5,
        name: 'Lorvix Billing',
        url: 'https://lorvixsolutions.in/lorvix-billing',
        description: 'Billing and accounting web application by Lorvix Solutions.',
      },
      {
        position: 6,
        name: 'Contact Lorvix Solutions',
        url: 'https://lorvixsolutions.in/contact',
        description: 'Request a global web development proposal from Lorvix Solutions.',
      },
    ];

    const siteNavigationSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Lorvix Solutions Primary Site Navigation',
      itemListElement: primaryPages.map((page) => ({
        '@type': 'SiteNavigationElement',
        position: page.position,
        name: page.name,
        description: page.description,
        url: page.url,
      })),
    };

    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://lorvixsolutions.in/#website',
      name: 'Lorvix Solutions',
      alternateName: ['Lorvix', 'Lorvix Solutions Web Development'],
      url: 'https://lorvixsolutions.in/',
      inLanguage: 'en',
      publisher: { '@id': 'https://lorvixsolutions.in/#organization' },
      hasPart: primaryPages.map((page) => ({
        '@type': 'WebPage',
        name: page.name,
        description: page.description,
        url: page.url,
      })),
    };

    const siteNavigationSchemaId = 'site-navigation-schema';
    let siteNavigationScript = document.getElementById(siteNavigationSchemaId) as HTMLScriptElement | null;
    if (!siteNavigationScript) {
      siteNavigationScript = document.createElement('script');
      siteNavigationScript.type = 'application/ld+json';
      siteNavigationScript.id = siteNavigationSchemaId;
      document.head.appendChild(siteNavigationScript);
    }
    siteNavigationScript.text = JSON.stringify(siteNavigationSchema);

    const websiteSchemaId = 'website-schema';
    let websiteScript = document.getElementById(websiteSchemaId) as HTMLScriptElement | null;
    if (!websiteScript) {
      websiteScript = document.createElement('script');
      websiteScript.type = 'application/ld+json';
      websiteScript.id = websiteSchemaId;
      document.head.appendChild(websiteScript);
    }
    websiteScript.text = JSON.stringify(websiteSchema);

    const schemaId = 'seo-head-schema';
    document.getElementById(schemaId)?.remove();
    if (schema) {
      const scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.id = schemaId;
      scriptEl.text = JSON.stringify(Array.isArray(schema) ? schema : schema);
      document.head.appendChild(scriptEl);
    }

    return () => {
      document.getElementById(schemaId)?.remove();
    };
  }, [title, description, canonical, ogImage, ogImageAlt, ogType, keywords, schema, noIndex, locale, article]);

  return null;
}
