export const origin = 'https://lorvixsolutions.in'
export const provider = { '@id': origin + '/#organization' }
export const markets = ['US', 'GB', 'AU', 'EU', 'IN', 'AE', 'NZ']
export const organization = {
  ...provider,
  '@type': ['Organization', 'ProfessionalService'],
  name: 'Lorvix Solutions',
  url: origin + '/',
  logo: origin + '/icon-512.png',
  image: origin + '/client-work.jpg',
  description:
    'Lorvix Solutions is an India-based studio building websites, Shopify stores, custom software and ERP systems for international businesses.',
  email: 'support@lorvixsolutions.in',
  telephone: '+91 98849 48383',
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  areaServed: markets,
  priceRange: 'Custom quote based on project scope',
  knowsAbout: [
    'Web Design',
    'Frontend Development',
    'B2B Websites',
    'E-Commerce Development',
    'Shopify',
    'Custom Software',
    'ERP Solutions',
  ],
}
export const website = {
  '@type': 'WebSite',
  '@id': origin + '/#website',
  url: origin + '/',
  name: 'Lorvix Solutions',
  publisher: provider,
  inLanguage: 'en',
}

export type Question = { q: string; a: string }

export function faqSchema(items: Question[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

export function serviceCatalog(services: { name: string; text: string }[]) {
  return {
    '@type': 'OfferCatalog',
    name: 'Website and software services',
    itemListElement: services.map(({ name, text }) => ({
      '@type': 'Offer',
      name,
      seller: provider,
      url: origin + '/#enquiry',
      itemOffered: {
        '@type': 'Service',
        name,
        serviceType: name,
        description: text,
        provider,
        areaServed: markets,
      },
    })),
  }
}
