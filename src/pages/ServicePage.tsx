import { studyPath } from '@/lib/projects'
import articles from 'virtual:insights'
import { chat } from '@/lib/measurement'
import SEOHead from '@/components/SEOHead'
import FAQ from '@/components/FAQ'
import { faqSchema, markets, origin, provider } from '@/lib/structuredData'
import { businessFaq, designFaq, erpFaq, manufacturingFaq, shopifyFaq, smallBusinessFaq, webFaq } from '@/lib/faq'

const guides = {
  'small-business-website-development': {
    title: 'Small Business Website Development | Lorvix Solutions',
    description: 'Launching your first business website? Plan your pages, domain, hosting and updates with a developer. Get a quote based on the work you need.',
    heading: 'Your first small business website',
    intro: 'Start with the question a customer asks before calling you. We turn your answers, photos and examples into a site that explains what you do, who you serve and how to get in touch.',
    client: 'Dhanalakshmi Enterprises',
    domain: 'dhanalakshmienterprises.netlify.app',
    preview: 'dhanalakshmienterprises',
    caption: 'Dhanalakshmi Enterprises shows how a specialist business can separate its services and give buyers a clear route to request a quotation.',
    cta: 'Get a first website quote',
    scope: 'Start with a description of your business and one customer task. We agree on pages, content, hosting and handover before estimating cost and timing. We review a working version with you and test the contact route together before launch.',
    topics: [
      ['Pages that answer questions', 'We outline a homepage, service information, evidence of your work and contact options. For a single service, those can live on one page.'],
      ['Domain and hosting setup', 'We help you select a domain and hosting plan in accounts you control. If you already use business email, we check the mail settings before connecting the site.'],
      ['Edits after launch', 'Tell us which prices, photos or opening hours change often. We can include an editor for those updates and show you how to use it.'],
    ],
    faq: smallBusinessFaq,
  },
  'shopify-development': {
    title: 'Shopify Development, Redesign & Migration | Lorvix',
    description: 'Plan your Shopify store, theme, collections, migration, payments and shipping. See what affects setup costs and request a custom estimate.',
    heading: 'Shopify store development and redesign',
    intro: 'Selling home decor, clothing or replacement parts? We organise your products, set up options such as finish, size or model, and test the path from product selection to checkout.',
    client: 'Pixel Frames',
    domain: 'pixelframes.co.in',
    preview: 'pixelframes',
    caption: 'An example of our e-commerce work. Pixel Frames groups prints and frames by format. A clothing shop can use the same approach for fit, fabric and occasion.',
    cta: 'Get a store setup estimate',
    scope: 'Send a product count, a sample spreadsheet, photos, brand files and shipping regions. We agree on templates, migration and integrations before quoting. Shopify subscriptions, paid apps, licences and transaction fees are separate from development.',
    topics: [
      ['Existing store improvements', 'We trace a mobile order from collection to checkout. If customers cannot choose the right size or see shipping options, we test a revised product template before applying it across the store.'],
      ['Collections and variants', 'A shirt in three colours and four sizes can have twelve stock records. We map each SKU to an image, price and available quantity before importing the products.'],
      ['Moving an existing store', 'We inventory products, collections and old links, agree which data to migrate and test a sample import. We map changed URLs to their closest replacement.'],
      ['Checkout and handover', 'You choose providers and own the accounts. We configure agreed payment and delivery options, check a test order and show your team how to edit a product and fulfil an order.'],
    ],
    faq: shopifyFaq,
  },
  'website-design-agency': {
    cta: 'Request a redesign quote',
    scope: 'Send your current domain and key pages. We list URLs to keep, map redirects for changed paths and review layouts with you before launch. Page templates and content migration affect the quote. Hosting, licences and new copy are separate unless included. We specify the custom files included at handover.',
    title: 'Website Redesign Services | Lorvix Solutions',
    description:
      'Redesign a slow or dated website while preserving valuable URLs, forms and content. Share your current site for a redesign quote.',
    heading: 'Website redesign for businesses with an existing site',
    intro:
      'If customers struggle to find a service or finish an enquiry on a phone, show us where they get stuck. We test the current site, identify what still works and agree which pages to repair or rebuild.',
    client: 'Pixel Frames',
    domain: 'pixelframes.co.in',
    preview: 'pixelframes',
    caption:
      'The Pixel Frames storefront groups photo frames, albums and wall prints by format so shoppers can compare options on a phone or desktop.',
    topics: [
      [
        'Mobile usability and speed',
        'We test a common customer task on a phone, check loading delays and simplify navigation, images and forms where they get in the way.',
      ],
      [
        'Website redesigns',
        'We review existing content, page addresses and mobile layouts, then agree on what to keep and what to change.',
      ],
      [
        'Launch checks',
        'We check redirects, email links and form delivery on the new version. We keep a backup and agree on a rollback plan before switching over.',
      ],
    ],
    faq: designFaq,
  },
  'business-website-development': {
    heading:'Business websites that explain your services',
    title:'Business Website Development Services | Lorvix',
    description:'Plan a professional B2B website with service pages, project examples, mobile enquiries and a content editor your team can maintain.',
    intro:'When a prospect hears about you from a supplier, what do they find? Give them a clear description of your services, a relevant example and a way to ask about their own job.',
    client:'Dhanalakshmi Enterprises',domain:'dhanalakshmienterprises.netlify.app',preview:'dhanalakshmienterprises',
    caption:'Dhanalakshmi Enterprises gives regrinding and coating separate routes so a customer can identify the right service.',
    cta:'Discuss a business website',
    scope:'We start with the questions buyers ask over the phone. Share your brochure, existing URL and one completed job. We agree on page layouts, who supplies copy and who will maintain the site. The estimate separates development from photography, hosting, domain renewal and ongoing support.',
    topics:[
      ['Service pages and proof','Describe who each service suits, what the customer supplies and what your team delivers. Pair each capability with a permitted project image or a worked example.'],
      ['Enquiries across time zones','Give visitors a short form, a phone number with country code and a WhatsApp option. Route each request to the right team and test delivery from a phone.'],
      ['Content management','Choose an editor if staff will publish projects regularly. For an occasional change, a managed update may be simpler. We can define approval roles and hand over publishing instructions.'],
    ],
    faq: businessFaq,
  },
  'custom-erp-development': {
    heading:'Custom ERP software for manufacturing and distribution',
    title:'Custom ERP Software Development for Manufacturers | Lorvix',
    description:'Connect sales, purchasing, inventory and invoicing. Compare ERP configuration with a custom build and plan migration, permissions and support.',
    intro:'When production changes an order, can purchasing, stores and finance see the same revision? We trace one order through your business before recommending configuration, integration or a custom ERP module.',
    client:'Lorvix Billing',domain:'billing.lorvixsolutions.in',preview:'',
    caption:'Lorvix Billing has a public sign-in. Customer records remain private.',
    cta:'Discuss your ERP workflow',
    scope:'We estimate by workflow, user roles, data quality, integrations and testing. Include training, parallel operation, support, hosting and future upgrades in your comparison. A small pilot can expose gaps before you move live records.',
    topics:[
      ['Customers and sales','Link each quotation to the customer, delivery site and accepted revision. Separate a salesperson’s right to draft a discount from a manager’s authority to approve it.'],
      ['Inventory and purchasing','Reserve stock against a confirmed order. Record partial deliveries against purchase lines and flag shortages before releasing a production job. Agree how returns affect available stock.'],
      ['Billing and reports','Trace a shipment to its invoice and payment reference. Give finance a reconciliation view and operations a dashboard of exceptions with links back to the underlying transactions.'],
      ['Migration and integration','Map customer codes, opening balances, units and historical references. Rehearse imports with a sanitised sample. Compare totals, review duplicates and test recovery if a warehouse sync stops.'],
    ],
    faq: erpFaq,
  },
  'manufacturing-website-design': {
    cta: 'Discuss your industrial website',
    scope: 'Send one sample specification sheet and a typical enquiry. We agree on filters, compare a sample product page with your data and test the quote request before rollout. Product families, document preparation and integrations affect cost. Data cleanup and CRM licences require separate agreement.',
    title: 'Manufacturing Website Design for Industrial Suppliers',
    description:
      'Show buyers your machinery, material specifications and product range. See three industrial websites and plan your RFQ form.',
    heading: 'Industrial website design for manufacturers and suppliers',
    intro:
      'Can your shop machine this alloy, hold this tolerance or coat this tool? We build manufacturing websites that help engineers check capabilities, compare specifications and request a quote.',
    client: 'Nanotech PVD',
    domain: 'nanotechpvd.in',
    preview: 'nanotechpvd',
    caption:
      'Lorvix organised industrial coatings by application for Nanotech PVD. Buyers can explore coatings for cutting tools, dies and moulds before contacting the team.',
    topics: [
      [
        'Machinery and capabilities',
        'For a CNC or fabrication shop, organise machines by process. Show working dimensions, supported materials, tolerances and example parts so an engineer can rule a process in or out.',
      ],
      [
        'ERP system integration',
        'Send quote requests to your ERP system with part numbers, quantities and delivery dates for your sales team to review.',
      ],
      [
        'Quote requests',
        'Carry a selected product into the enquiry form so buyers can add quantity and specification details without typing the part number again.',
      ],
      [
        'Drawings and document access',
        'A custom request for quotation (RFQ) can collect part revisions, quantities and drawings. We agree on file limits, access rights and retention before adding uploads or a customer portal for sensitive files.',
      ],
      [
        'Sales and production systems',
        'Where your systems support it, connect enquiries to your CRM and exchange product or stock data with your ERP.',
      ],
    ],
    faq: manufacturingFaq,
  },
  'web-development': {
    cta: 'Discuss a web application',
    scope: 'Describe one task a user should complete, from signing in to receiving confirmation. We estimate the screens, permissions, integrations and testing needed for that task. Your team can review a working prototype before agreeing on additional features.',
    title: 'Custom Web Application & Portal Development | Lorvix',
    description: 'Build a custom web application, customer portal or booking system with secure sign-in, dashboards and API integrations. Request a project quote.',
    heading: 'Custom web applications and customer portals',
    intro: 'Give clients a place to book appointments, share documents and approve work. We build browser-based applications that let customers check progress and give your team a clear view of requests awaiting a reply.',
    client:'',domain:'',preview:'',caption:'',
    topics: [
      [
        'Customer portals',
        'Give customers access to their orders, documents and account details. Define what each user can view or change.',
      ],
      [
        'Booking systems and dashboards',
        'Let clients choose a time, reschedule a visit and receive reminders. Give staff a dashboard showing availability, cancellations and requests that need attention.',
      ],
      [
        'Integrations and automation',
        'We check the APIs and import options available in your current tools before proposing a connection or a custom application.',
      ],
    ],
    faq: webFaq,
  },
}

type ServiceSlug = keyof typeof guides
const related: Record<ServiceSlug, ServiceSlug[]> = {
  'small-business-website-development': ['website-design-agency', 'shopify-development'],
  'manufacturing-website-design': ['custom-erp-development','business-website-development'],
  'business-website-development':['manufacturing-website-design','small-business-website-development'],
  'custom-erp-development':['manufacturing-website-design','web-development'],
  'shopify-development': ['website-design-agency', 'web-development'],
  'website-design-agency': ['small-business-website-development', 'shopify-development'],
  'web-development': ['custom-erp-development', 'business-website-development'],
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const guide = guides[slug]
  const url = origin + '/' + slug
  const service = {
    '@type': 'Service',
    '@id': url+'#service',
    mainEntityOfPage: {'@id':url+'#page'},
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
          <p className="mt-5"><a className="text-link" href={chat('/' + slug)}>Discuss on WhatsApp</a></p>
        </div>
          {slug === 'web-development' ? <aside className="rounded-2xl bg-slate-100 p-8">
          <h2>How a client approves a design</h2>
          <p>A designer uploads a proof. The client signs in, marks a change and reviews the next version. When they approve it, both teams can see which file was accepted, by whom and when.</p>
          <p className="mt-5">A project dashboard shows which proofs still need feedback so staff can follow up without searching through email threads.</p>
        </aside> : slug === 'custom-erp-development' ? <aside className="rounded-2xl bg-slate-100 p-8">
          <h2>From order to invoice</h2>
          <p>Imagine a customer changes the quantity after approval. Who can amend the order? Should stock be reserved again? We map those decisions with your team before writing the integration.</p>
          <p className="mt-5">Our own product, Lorvix Billing, has a <a className="text-link" href="https://billing.lorvixsolutions.in/" target="_blank" rel="noopener noreferrer">public sign-in page</a>. Account data stays private.</p>
        </aside> : <figure>
          <img
            src={'/' + guide.preview + '.webp'}
            srcSet={'/' + guide.preview + '-720.webp 720w, /' + guide.preview + '.webp 1440w'}
            sizes="(max-width: 850px) 89vw, (max-width: 1420px) 39vw, 555px"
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
        </figure>}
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
        {!['web-development','custom-erp-development'].includes(slug) && <p className="mb-10"><a className="text-link" href={studyPath(guide.preview)}>Read the {guide.client} case study</a></p>}
        <ServiceNotes slug={slug} />
        <h2>What affects your quote?</h2>
        <p className="max-w-3xl mb-6">{guide.scope}</p>
        <a className="text-link inline-block mb-12" href={'/contact?service=' + slug + '#project-form'}>{guide.cta}</a>
        <div className="mb-6">{articles.filter(a => a.services.includes(slug) && a.slug !== 'website-quote-checklist').map(a =>
          <p key={a.slug}><a className="text-link" href={'/insights/' + a.slug}>{a.title}</a></p>)}</div>
        {slug === 'shopify-development' && <p className="mb-6">For home decor, group finishes and dimensions. For spare parts, let shoppers check model compatibility before ordering.</p>}
        <p className="mb-8">Comparing proposals? <a className="text-link" href="/insights/website-quote-checklist">Use our website quote checklist</a>.</p>
        {slug === 'manufacturing-website-design' && (
          <aside className="max-w-3xl mb-12">
            <h2>From a worn tool to a quotation</h2>
            <p>For Dhanalakshmi Enterprises, we organised PVD coating, regrinding and tool manufacturing
              into separate services. A buyer can review coating options such as TiN and AlCrN, then use
              the quotation link to describe the tool and its application.</p>
            <a className="text-link" href="https://dhanalakshmienterprises.netlify.app/"
              target="_blank" rel="noopener noreferrer">Explore Dhanalakshmi Enterprises</a>
          </aside>
        )}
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

function ServiceNotes({slug}:{slug:ServiceSlug}) {
  const notes = {
    'manufacturing-website-design': <>
      <h2>Can a buyer qualify your workshop before calling?</h2>
      <p>Start with a real enquiry. For a machined stainless housing, the first question might be whether the part fits your equipment. The next might concern a critical bore, surface finish or inspection report. We turn those decisions into a page structure your sales team can review with engineering.</p>
      <h3>What to publish about a facility</h3>
      <p>Group CNC machining, fabrication, heat treatment or coating by process. Show the machine type, working envelope, suitable grades and inspection method. A machine specification alone cannot establish a tolerance for every geometry. We identify which limits are typical and which require drawing review.</p>
      <p>For each industry served, connect one approved example to the relevant facility. If a certification applies only to one site or process, give its scope and validity. Offer downloadable PDFs with revision dates. CAD downloads can be public for standard parts or restricted where design rights require approval.</p>
      <h3>Two routes to a quotation</h3>
      <p>A repeat buyer can start with a part-number search and filter by size or material. An engineer investigating a new application may begin with operating conditions. An optional RFQ form can carry the chosen operation, quantity, units, destination and drawing availability into the estimator’s inbox. We agree on confidential file handling before enabling uploads.</p>
      <p>For overseas teams, label metric and imperial units explicitly. Distinguish dispatch from arrival, identify the shipping country and include a written contact option for buyers outside your working hours.</p>
      <h3>How we check the site with your team</h3>
      <p>First we map a typical repeat order and a custom job. Next we build one capability page and a product family using approved content. Your engineer reviews limits and document versions. Your estimator submits both requests on a phone and checks the details received. After approval we apply the layout across the remaining range.</p>
      <p>Compare <a href="/case-studies/nanotech-pvd">Nanotech PVD’s application routes</a> with the <a href="/case-studies/spectrum-cutting-tools">Spectrum Cutting Tools product range</a>. For a starting list of buyer fields, use our <a href="/insights/manufacturing-website-guide#checklist">RFQ checklist</a>.</p>
    </>,
    'custom-erp-development': <>
      <h2>Configure, connect or commission?</h2>
      <p>Compare <a href="https://www.zoho.com/inventory/">Zoho Inventory</a>, <a href="https://www.odoo.com/app/inventory">Odoo Inventory</a> and <a href="https://www.sap.com/products/erp.html">SAP ERP options</a> using the same sample records. Verify each edition with the supplier. Ask for a demonstration of a split shipment, a credit and a revised order, including what each user can see.</p>
      <p>Configure a package if the standard workflow fits. Connect it to a specialist tool if only one operation differs. Consider a custom module when the same exception forces repeated manual work across departments. Measure reconciliation time, export completeness and the cost of maintaining each approach.</p>
      <p>Use the <a href="/insights/custom-erp-vs-ready-made-erp">ERP decision matrix</a> to compare staff training and ongoing responsibility. Ask a warehouse operator and a finance user to sign off on the same test order.</p>
    </>,
    'business-website-development': <>
      <h2>When should a business website connect to an ERP system?</h2>
      <p>If buyers simply need to contact your team, a website with a quote form may be enough. If staff copy every enquiry into an order system, we can connect the form to your ERP and send each request to sales for review.</p>
      <p>Explore <a href="/custom-erp-development">custom ERP systems</a> or <a href="/insights/custom-erp-vs-ready-made-erp">compare custom and ready-made ERP software</a> before deciding what to build.</p>
    </>,
    'web-development': <>
      <h2>When is a custom application justified?</h2>
      <p>Start with a standard tool if it handles routine approvals and exports. If clients need different review permissions for each project, prototype the approval process with a reviewer and a project manager. Test two accounts with different access and verify that neither can read the other’s records.</p>
      <p>Define dashboard metrics, expected peak loads, recovery tests and maintenance responsibilities. Agree on source code ownership, licences and deployment documentation. Ask about an NDA before sharing sensitive records.</p>
    </>,
    'website-design-agency': <>
      <h2>Redesign migration checklist</h2>
      <ol><li>Inventory old HTML pages, inbound links, downloads and active forms.</li><li>Keep useful addresses and map changed paths to equivalent pages.</li><li>Compare mobile loading, navigation and test enquiries before switching.</li><li>Check redirects, indexing and inbox delivery after launch. Investigate traffic changes by page and device.</li></ol>
      <p>Use the <a href="/insights/website-redesign-checklist">redesign assessment</a> to separate isolated repairs from structural changes. Search positions can fluctuate during a migration.</p>
    </>,
    'shopify-development': <>
      <h2>Test a migration before switching stores</h2>
      <p>We map collections, variants, image descriptions and old URLs to the new theme. Pick an item with several options, test a payment and a refund, and check shipping on a phone. Review titles, canonical URLs and redirect destinations before changing the domain.</p>
      <p>Agree on who reviews app updates and theme changes. Compare <a href="/insights/shopify-vs-custom-ecommerce">Shopify and custom checkout options</a> if your delivery or account rules need more flexibility.</p>
    </>,
    'small-business-website-development': <>
      <h2>What should your first visitor see?</h2>
      <p>Pick a job you would like to repeat. Show the problem, a photograph you have permission to use and what the customer should send when they enquire. We test that journey on a phone before adding more services.</p>
      <p>Use the <a href="/insights/how-long-to-build-a-website">sample launch schedule</a> to decide which approvals and content need an owner.</p>
    </>,
  }
  return <div className="service-notes">{notes[slug]}</div>
}
