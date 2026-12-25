export const origin = 'https://lorvixsolutions.in'
export const provider = { '@id': origin }
export const markets = ['US', 'GB', 'EU', 'AE', 'AU', 'NZ', 'IN']
const email = 'support@lorvixsolutions.in'
const telephone = '+91 98849 48383'
export const organization = {
  '@type': 'Organization',
  ...provider,
  name: 'Lorvix Solutions',
  url: origin,
  logo: { '@type': 'ImageObject', url: origin, contentUrl: origin + '/icon-512.png' },
  image: origin + '/icon-512.png',
  description:
    'Custom website design, Shopify e-commerce, B2B product catalogues, and ERP software development studio serving businesses in the US, UK, EU, UAE, Australia, and India.',
  email,
  telephone,
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  areaServed: markets,
  contactPoint: [
    { '@type': 'ContactPoint', telephone, email, contactType: 'sales', availableLanguage: ['English'] },
  ],
}
export const professionalService = {
  ...organization,
  '@type': 'ProfessionalService',
  '@id': origin + '/#professional-service',
  parentOrganization: provider,
  logo: origin + '/icon-512.png',
  image: origin + '/client-work.jpg',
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
    '@type': 'ItemList',
    name: 'Website and software services',
    itemListElement: services.map(({ name, text }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: { '@type': 'Service', name, description: text, provider, areaServed: markets },
    })),
  }
}
