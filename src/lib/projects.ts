export const projects = [
  {
    name: 'Nanotech PVD',
    domain: 'nanotechpvd.in',
    sector: 'Industrial PVD coating manufacturer',
    problem:
      'A tooling buyer needs to know which coating suits a particular drill, die or mould before requesting a price.',
    build: 'We organised coatings by application and paired the technical pages with a quote request.',
    outcome: 'Buyers can narrow down a coating and take a specific requirement to the engineering team.',
  },
  {
    name: 'Spectrum Cutting Tools',
    domain: 'spectrumcuttingtools.com',
    sector: 'B2B · Precision tooling',
    problem:
      'Procurement teams need to distinguish standard cutting tools from jobs that require custom machining.',
    build:
      'We separated the product range from manufacturing services and added direct quote and call options.',
    outcome:
      'An OEM buyer can find the relevant tool family and contact the manufacturer about a specification.',
  },
  {
    name: 'Dhanalakshmi Enterprises',
    domain: 'dhanalakshmienterprises.netlify.app',
    sector: 'Industrial engineering · PVD coating and tool regrinding',
    problem: 'A machine shop may need to restore a worn cutting edge, specify a coating or request both services for the same tool.',
    build: 'We separated tool regrinding, PVD coating and tool manufacturing, with coating options such as TiN and AlCrN alongside the applications.',
    outcome: 'Buyers can compare the services, identify their tool category and request a quotation or start a WhatsApp conversation.',
  },
  {
    name: 'Pixel Frames',
    domain: 'pixelframes.co.in',
    sector: 'E-commerce · Custom printing',
    problem:
      'A shopper with a favourite photo has to choose between acrylic prints, framed prints and albums.',
    build: 'We built a visual storefront with product categories, best sellers and individual product pages.',
    outcome: 'Customers can compare formats and shop for a print directly from their phone.',
  },
]

export const studySlugs: Record<string,string> = {
  nanotechpvd:'nanotech-pvd', spectrumcuttingtools:'spectrum-cutting-tools',
  dhanalakshmienterprises:'dhanalakshmi-enterprises', pixelframes:'pixel-frames',
}
export const studyPath = (id:string) => '/case-studies/'+studySlugs[id]
