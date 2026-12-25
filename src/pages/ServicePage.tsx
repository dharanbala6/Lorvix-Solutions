import SEOHead from '@/components/SEOHead'
import FAQ from '@/components/FAQ'
import { faqSchema, markets, origin, provider } from '@/lib/structuredData'
import { businessFaq, designFaq } from '@/lib/faq'

const guides = {
  'shopify-development': {
    title: 'Shopify Store Setup & Migration | Lorvix Solutions',
    description: 'Plan your Shopify store, theme, collections, migration, payments and shipping. See what affects setup costs and request a custom estimate.',
    heading: 'Shopify store setup and migration',
    intro: 'Launching a clothing store or moving an existing shop? We organise products into collections, build size and colour choices into the theme and test the path from product page to checkout.',
    client: 'Pixel Frames',
    domain: 'pixelframes.co.in',
    preview: 'pixelframes',
    caption: 'An example of our e-commerce work. Pixel Frames groups prints and frames by format. A clothing shop can use the same approach for fit, fabric and occasion.',
    cta: 'Get a store setup estimate',
    scope: 'Send a product count, a sample spreadsheet, photos, brand files and shipping regions. We agree on templates, migration and integrations before quoting. Shopify subscriptions, paid apps, licences and transaction fees are separate from development.',
    topics: [
      ['Collections and variants', 'A shirt in three colours and four sizes can have twelve stock records. We map each SKU to an image, price and available quantity before importing the catalogue.'],
      ['Moving an existing store', 'We inventory products, collections and old links, agree which data to migrate and test a sample import. We map changed URLs to their closest replacement.'],
      ['Checkout and handover', 'You choose providers and own the accounts. We configure agreed payment and delivery options, check a test order and show your team how to edit a product and fulfil an order.'],
    ],
    faq: [
      {
        q: 'How much does it cost to set up a Shopify store?',
        a: 'We quote after reviewing the number of products and variants, your theme, the quality of the catalogue data and any systems that need connecting. A store using an existing theme and prepared product files needs different work from a migration with custom templates and stock synchronisation.',
      },
      {
        q: 'Can I keep my domain when moving to Shopify?',
        a: 'You can generally keep your domain if you control its settings. We review the current domain records, identify email settings that must stay in place and map old product links to their new destinations. Your team checks the store before approving the switch.',
      },
    ],
  },
  'website-design-agency': {
    cta: 'Request a redesign quote',
    scope: 'Send your current domain and key pages. We list URLs to keep, map redirects for changed paths and review layouts with you before launch. Page templates and content migration affect the quote. Hosting, licences and new copy are separate unless included. You own the custom files at handover.',
    title: 'Website Design & Redesign Studio | Lorvix Solutions',
    description:
      'Explore custom website design and redesign for growing businesses. See how Lorvix planned the Pixel Frames store and request a design quote.',
    heading: 'Website design and redesign for growing brands',
    intro:
      'A customer looking for a frame might know the occasion before they know the print size. We design navigation, product pages and forms around the decisions your customers actually make.',
    client: 'Pixel Frames',
    domain: 'pixelframes.co.in',
    preview: 'pixelframes',
    caption:
      'The Pixel Frames storefront groups photo frames, albums and wall prints by format so shoppers can compare options on a phone or desktop.',
    topics: [
      [
        'New business websites',
        'Show us the questions you answer on a first call. We use them to plan your service pages, navigation and contact options.',
      ],
      [
        'Website redesigns',
        'We review existing content, page addresses and mobile layouts, then agree on what to keep and what to change.',
      ],
      [
        'Shopify storefronts',
        'We organise collections, product variants, delivery information and payment options around the way customers shop.',
      ],
    ],
    faq: designFaq,
  },
  'business-website-development': {
    cta: 'Request a catalogue website quote',
    scope: 'Send one sample specification sheet and a typical enquiry. We agree on filters, compare a sample product page with your data and test the quote request before rollout. Product families, document preparation and integrations affect cost. Data cleanup and CRM licences require separate agreement.',
    title: 'B2B & Manufacturing Website Development | Lorvix',
    description:
      'Explore manufacturing websites, product catalogues and quote forms. See the Nanotech PVD project and discuss your B2B website with Lorvix.',
    heading: 'B2B websites for manufacturers and suppliers',
    intro:
      'A technical buyer may start with an application, a material or a part number. We build product catalogues and service pages that give them a way to find specifications and ask for a quote.',
    client: 'Nanotech PVD',
    domain: 'nanotechpvd.in',
    preview: 'nanotechpvd',
    caption:
      'Lorvix organised industrial coatings by application for Nanotech PVD. Buyers can explore coatings for cutting tools, dies and moulds before contacting the team.',
    topics: [
      [
        'Technical catalogues',
        'Group products by family or application. Add the dimensions, material options and technical documents buyers need to compare parts.',
      ],
      [
        'Quote requests',
        'Carry a selected product into the enquiry form so buyers can add quantity and specification details without typing the part number again.',
      ],
      [
        'Sales and production systems',
        'Where your systems support it, connect enquiries to your CRM and exchange product or stock data with your ERP.',
      ],
    ],
    faq: businessFaq,
  },
  'web-development': {
    cta: 'Discuss a software project',
    scope: 'Show us one workflow and the systems involved. We agree on access rules, test a working version with your team and quote based on roles, integrations and data migration. Third-party licences and ongoing hosting are separate unless specified.',
    title: 'Custom Web Development & ERP Systems | Lorvix Solutions',
    description:
      'Plan custom software, customer portals and ERP integrations with Lorvix Solutions. Explore workflow examples and discuss your requirements.',
    heading: 'Custom web development and ERP systems',
    intro:
      'If your team copies orders from emails into spreadsheets, start by showing us one order. We’ll map who needs it, what they change and which systems should share the information.',
    client: 'Spectrum Cutting Tools',
    domain: 'spectrumcuttingtools.com',
    preview: 'spectrumcuttingtools',
    caption:
      'For Spectrum Cutting Tools, Lorvix separated standard products from custom tooling services so buyers can find a product family or discuss a specification.',
    topics: [
      [
        'Customer portals',
        'Give customers access to their orders, documents and account details. Define what each user can view or change.',
      ],
      [
        'ERP solutions',
        'Connect purchasing, sales, stock movements and invoicing. We plan the information each team needs at every stage of an order.',
      ],
      [
        'Integrations and automation',
        'We check the APIs and import options available in your current tools before proposing a connection or a custom application.',
      ],
    ],
    faq: [
      {
        q: 'Can you connect our website to software we already use?',
        a: 'We can connect systems that offer compatible APIs, webhooks or import tools. Send us the names of the platforms you use and describe which information should move between them. We’ll check the available options before recommending a connection or a custom application.',
      },
      {
        q: 'How do we decide which features to build first?',
        a: 'Choose one task that takes too long or causes repeated errors. We’ll map the steps, identify who needs access and agree on what a working version must do. Your team can then test that workflow before deciding which features to add next.',
      },
    ],
  },
}

type ServiceSlug = keyof typeof guides
const related: Record<ServiceSlug, ServiceSlug[]> = {
  'business-website-development': ['web-development', 'website-design-agency'],
  'shopify-development': ['website-design-agency', 'web-development'],
  'website-design-agency': ['business-website-development', 'shopify-development'],
  'web-development': ['shopify-development', 'business-website-development'],
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const guide = guides[slug]
  const url = origin + '/' + slug
  const service = {
    '@type': 'Service',
    url,
    name: guide.heading,
    description: guide.description,
    provider,
    areaServed: markets,
  }
  return (
    <main>
      <SEOHead
        title={guide.title}
        description={guide.description}
        canonical={url}
        schema={[service, faqSchema(guide.faq), {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
            { '@type': 'ListItem', position: 2, name: guide.heading, item: url },
          ],
        }]}
      />
      <section className="wrap split guide-intro">
        <div>
          <nav aria-label="Breadcrumb" className="mb-4"><a className="text-link" href="/">Home</a> / {guide.heading}</nav>
          <h1>{guide.heading}</h1>
          <p>{guide.intro}</p>
          <a className="action" href={`/contact?service=${slug}#project-form`}>
            {guide.cta}
          </a>
        </div>
        <figure>
          <img
            src={'/' + guide.preview + '.webp'}
            width="1440"
            height="900"
            fetchPriority="high"
            alt={guide.client + ' website designed by Lorvix Solutions'}
          />
          <figcaption>
            {guide.caption}{' '}
            <a
              className="text-link"
              href={'https://' + guide.domain}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {guide.client}
            </a>
          </figcaption>
        </figure>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>What we build</h2>
          {guide.topics.map(([name, text]) => (
            <article className="service-row" key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap questions guide-questions">
        <h2>What affects your quote?</h2>
        <p className="max-w-3xl mb-6">{guide.scope}</p>
        <a className="text-link inline-block mb-12" href={'/contact?service=' + slug + '#project-form'}>{guide.cta}</a>
        <h2>Frequently asked questions</h2>
        <FAQ items={guide.faq} />
        <nav aria-label="Related services" className="mt-12 border-t pt-8">
          <h2>Related services</h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {related[slug].map(path => (
              <li key={path}>
                <a className="text-link" href={'/' + path}>{guides[path].heading}</a>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </main>
  )
}
