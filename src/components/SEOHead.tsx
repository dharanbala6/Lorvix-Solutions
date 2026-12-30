import { Helmet } from 'react-helmet'
import { organization, professionalService, website, provider } from '@/lib/structuredData'

interface SEOHeadProps {
  title: string
  description: string
  canonical: string
  keywords?: string
  schema?: Record<string, unknown> | Record<string, unknown>[]
  noIndex?: boolean
  ogImage?: string
  ogImageAlt?: string
}

export default function SEOHead({
  title,
  description,
  canonical,
  schema,
  noIndex = false,
  ogImage = 'https://lorvixsolutions.in/client-work.jpg',
  ogImageAlt = 'Lorvix Solutions websites for Nanotech PVD and Pixel Frames',
}: SEOHeadProps) {
  const nodes = schema ? [schema].flat() : []
  const pageNode = nodes.find(n=>['CollectionPage','ProfilePage','ContactPage'].includes(String(n['@type'])))
  const graph = [
    organization,
    professionalService,
    website,
    {
      '@type': 'WebPage',
      ...pageNode,
      '@id': canonical + '#page',
      url: canonical,
      name: title,
      description,
      publisher: provider,
      isPartOf: { '@id': website['@id'] },
      inLanguage: 'en',
    },
    ...nodes.filter(node => node !== pageNode && node['@type'] !== 'FAQPage'),
  ]
  const faq = nodes.find(node => node['@type'] === 'FAQPage')
  const serialize = (data: object) =>
    JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')
  const json = serialize({ '@graph': graph })
  const faqJson = faq && serialize({
    ...faq,
    '@id': canonical + '#faq',
    url: canonical + '#faq',
    isPartOf: { '@id': canonical + '#page' },
  })
  return (
    <Helmet defer={false}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content={nodes.some(n => n["@type"] === "BlogPosting") ? "article" : "website"} />
      <meta property="og:site_name" content="Lorvix Solutions" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
      {!noIndex && <script type="application/ld+json">{json}</script>}
      {!noIndex && faqJson && <script type="application/ld+json">{faqJson}</script>}
    </Helmet>
  )
}
