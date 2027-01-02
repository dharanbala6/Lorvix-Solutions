export const origin = 'https://lorvixsolutions.in'
export const provider = { '@id': origin }
export const markets = ['US', 'GB', 'EU', 'AE', 'AU', 'NZ', 'IN', 'CA', 'IE', 'SG', 'MT', 'QA', 'SA', 'OM', 'BH', 'KW', 'EE', 'SI', 'CH', 'SE']
const email = 'support@lorvixsolutions.in'
const telephone = '+91 98849 48383'
export const organization = {
  '@type': 'Organization',
  ...provider,
  name: 'Lorvix Solutions',
  url: origin,
  logo: { '@type': 'ImageObject', url: origin + '/icon-512.png', contentUrl: origin + '/icon-512.png' },
  image: origin + '/icon-512.png',
  description:
    'Lorvix Solutions is a B2B web development and custom ERP studio in Chennai, India, building websites, web applications and Shopify stores for businesses worldwide.',
  email,
  telephone,
  address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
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
    'Manufacturing website design', 'ERP systems', 'Web Design',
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

export function serviceList(services: { name: string; text: string }[]) {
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
