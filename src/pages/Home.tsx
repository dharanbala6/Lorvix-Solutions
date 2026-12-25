import { track } from '@/lib/measurement'
import FAQ from '@/components/FAQ'
import { homeFaq } from '@/lib/faq'
import { faqSchema, serviceCatalog, provider } from '@/lib/structuredData'
import { useFieldErrors } from '@/hooks/useFieldErrors'
import { useRef, useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Check, MessageCircle, CalendarDays } from 'lucide-react'
import SEOHead from '@/components/SEOHead'
import './Home.css'

const projects = [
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
    name: 'Pixel Frames',
    domain: 'pixelframes.co.in',
    sector: 'E-commerce · Custom printing',
    problem:
      'A shopper with a favourite photo has to choose between acrylic prints, framed prints and albums.',
    build: 'We built a visual storefront with product categories, best sellers and individual product pages.',
    outcome: 'Customers can compare formats and shop for a print directly from their phone.',
  },
  {
    name: 'Spectrum Cutting Tools',
    domain: 'spectrumcuttingtools.com',
    sector: 'B2B · Precision tooling',
    problem:
      'Procurement teams need to distinguish standard cutting tools from jobs that require custom machining.',
    build:
      'We separated the product catalogue from manufacturing services and added direct quote and call options.',
    outcome:
      'An OEM buyer can find the relevant tool family and contact the manufacturer about a specification.',
  },
  {
    name: 'Pavithra Travels',
    domain: 'pavithratravels.com',
    sector: 'Travel planning',
    problem: 'Travellers need enough detail to pick a package before they speak to a planner.',
    build: 'We connected mobile-friendly tour listings to a dedicated trip enquiry form.',
    outcome: 'Travellers can go from browsing destinations to asking the team about their trip in one visit.',
  },
]

const services = [
  {
    name: 'Website design and development',
    href: '/website-design-agency',
    text: 'Launch a new business website, redesign an existing one or get help with maintenance, mobile layouts and enquiry forms.',
  },
  {
    name: 'Shopify websites and online stores',
    href: '/shopify-development',
    text: 'Set up a Shopify store, move your products from another platform or customise your theme, shipping options and payment setup.',
  },
  {
    name: 'Custom software development',
    href: '/web-development',
    text: 'Give customers a portal to track orders, or build an internal tool for bookings, approvals and reports.',
  },
  {
    name: 'ERP solutions',
    text: 'Bring purchasing, stock, sales and invoicing into one system so your team can follow an order from purchase to payment.',
  },
  {
    name: 'B2B websites and product catalogues',
    href: '/business-website-development',
    text: 'Organise products by application, publish technical specifications and let buyers request a quote for a specific part.',
  },
  {
    name: 'Integrations and automation',
    text: 'Connect your store, CRM and accounting software so staff can stop copying order details from one system to another.',
  },
]
const commitments = [
  {
    title: '24/7 live development link',
    detail: 'Follow progress in real time from any device, wherever you are.',
  },
  {
    title: 'Designs refined until you love them',
    detail:
      'We refine the layout, colours and details until you love the design, with no extra revision fees.',
  },
  {
    title: 'Lifetime free bug-fix support',
    detail: 'You can contact us directly for bug fixes at no extra cost, even years after launch.',
  },
  {
    title: '100% ownership of custom code and assets',
    detail: 'At handover, you get the source files and designs so you can work with any developer.',
  },
]

const steps = [
  [
    'Tell us about your business',
    'Walk us through a task that takes too long, a customer request you struggle to handle or an idea you want to build.',
  ],
  [
    'Review a project proposal',
    'We outline the features, integrations and costs for your project. You can adjust the scope before work begins.',
  ],
  [
    'Test a working version',
    'Try a real task, like placing an order or approving a purchase. We review your feedback and test the changes before launch.',
  ],
]
const homeSchema = [
  faqSchema(homeFaq),
  serviceCatalog(services),
  {
    '@type': 'ItemList',
    name: 'Lorvix Solutions client websites',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: { '@type': 'WebSite', name: project.name, url: 'https://' + project.domain, creator: provider },
    })),
  },
]
const whatsapp = 'https://wa.me/919884948383'
const calendar = import.meta.env.VITE_CALENDLY_LINK?.trim()
const empty = { name: '', email: '', project: '', message: '' }

function useQuote() {
  const [fields, setFields] = useState(empty)
  const pending = useRef(false)
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'error'>('ready')
  function update(key: keyof typeof empty, value: string) {
    setFields((current) => ({ ...current, [key]: value }))
    if (status !== 'sending') setStatus('ready')
  }
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    if (!fields.message.trim()) {
      track('form_error')
      const message = event.currentTarget.querySelector('textarea')!
      message.setCustomValidity('Please describe your project.')
      message.reportValidity()
      message.setCustomValidity('')
      return
    }
    setStatus('sending')
    pending.current = true
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          businessName: 'Not specified',
          contactPerson: fields.name.trim(),
          email: fields.email.trim(),
          phone: 'Reply by email',
          requirements: `Project enquiry\nProject: ${fields.project.trim() || 'Not specified'}\nMessage: ${fields.message.trim()}`,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setFields(empty)
      track('generate_lead')
      setStatus('sent')
    } catch {
      track('form_error')
      setStatus('error')
    } finally {
      pending.current = false
    }
  }
  return { fields, status, update, send }
}

function QuoteForm({ id, quote }: { id: string; quote: ReturnType<typeof useQuote> }) {
  const { fields, status, update, send } = quote
  const { validation, errors } = useFieldErrors()
  const error = (key: string) =>
    errors[key] && (
      <span className="field-error" role="alert" id={id + '-' + key + '-error'}>
        {errors[key]}
      </span>
    )
  return (
    <form
      data-clarity-mask="true"
      className="quote"
      id={id}
      aria-labelledby={id + '-title'}
      method="post"
      onSubmit={send}
    >
      <h2 id={id + '-title'}>Request a project quote</h2>
      {status === 'sent' ? (
        <div role="status" className="my-8">
          <h3>Thanks for your enquiry.</h3>
          <p>We’ll reply by email to discuss your project.</p>
          <button type="button" className="underline mt-4" onClick={() => update('name', '')}>
            Send another enquiry
          </button>
        </div>
      ) : (
        <fieldset disabled={status === 'sending'}>
          <label>
            Name
            <input
              name="name"
              {...validation('name', id)}
              autoComplete="name"
              required
              pattern=".*\S.*"
              maxLength={100}
              placeholder="Full name"
              value={fields.name}
              onChange={(e) => update('name', e.target.value)}
            />
            {error('name')}
          </label>
          <label>
            Email
            <input
              name="email"
              {...validation('email', id)}
              type="email"
              autoComplete="email"
              required
              pattern=".+@.+\..+"
              maxLength={254}
              placeholder="Work email"
              value={fields.email}
              onChange={(e) => update('email', e.target.value)}
            />
            {error('email')}
          </label>
          <label>
            Service or website (optional)
            <input
              name="project"
              list={id + '-types'}
              maxLength={400}
              placeholder="Select a service or type a URL"
              value={fields.project}
              onChange={(e) => update('project', e.target.value)}
            />
          </label>
          <datalist id={id + '-types'}>
            {services.map((p) => (
              <option key={p.name} value={p.name} />
            ))}
          </datalist>
          <label>
            Project details
            <textarea
              name="message"
              {...validation('message', id)}
              rows={2}
              required
              maxLength={2000}
              placeholder="What would you like to build, fix or automate?"
              value={fields.message}
              onChange={(e) => update('message', e.target.value)}
            />
            {error('message')}
          </label>
          <button className="action" type="submit">
            {status === 'sending' ? 'Sending enquiry…' : 'Send enquiry'}
          </button>
          {status === 'error' && (
            <p role="alert" className="text-red-800">
              Your request couldn’t be sent. Try again or contact us on WhatsApp.
            </p>
          )}
        </fieldset>
      )}
      <p className="form-privacy">
        We use your details to reply.{' '}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
          Privacy policy
        </a>
      </p>
      <a href={whatsapp} className="chat">
        <MessageCircle size={18} aria-hidden />
        Chat on WhatsApp (+91 98849 48383)
      </a>
    </form>
  )
}

function Work() {
  const [active, select] = useState(0)
  const project = projects[active]
  function browser(item: typeof project) {
    return (
      <span className="browser">
        <span aria-hidden="true">
          <i />
          {item.domain}
        </span>
        <img
          loading="lazy"
          width="1440"
          height="900"
          src={'/' + item.domain.split('.')[0] + '.webp'}
          alt={item.name + ' desktop website — ' + item.sector}
        />
      </span>
    )
  }
  return (
    <section id="work" className="band">
      <div className="wrap">
        <h2>Selected client work</h2>
        <p className="work-intro">
          Lorvix Solutions built the industrial coatings website for Nanotech PVD, the B2B catalogue for
          Spectrum Cutting Tools, the Pixel Frames online store and the Pavithra Travels booking enquiry site.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {projects.map((item, i) => (
            <button
              key={item.domain}
              className="sample"
              aria-pressed={i === active}
              aria-controls="study"
              onClick={() => select(i)}
            >
              {browser(item)}
              {item.name}
            </button>
          ))}
        </div>
        <article id="study" aria-live="polite" className="split">
          <div className="devices">
            {browser(project)}
            <img
              className="phone"
              loading="lazy"
              width="585"
              height="1200"
              src={'/' + project.domain.split('.')[0] + '-phone.webp'}
              alt={project.name + ' mobile website — ' + project.sector}
            />
          </div>
          <div>
            <h3>{project.name}</h3>
            <p>{project.sector}</p>
            <dl>
              {['The Problem', 'What Lorvix Built', 'Business Outcome'].map((key, i) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{[project.problem, project.build, project.outcome][i]}</dd>
                </div>
              ))}
            </dl>
            <a
              className="text-link"
              href={'https://' + project.domain}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Live Site
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default function Home() {
  const quote = useQuote()
  return (
    <>
      <SEOHead
        title="Custom Website Design & Software | Lorvix Solutions"
        schema={homeSchema}
        canonical="https://lorvixsolutions.in/"
        description="Explore B2B websites, Shopify stores, ERP and custom software by Lorvix Solutions. See live client projects and request a personalised quote."
        ogImage="https://lorvixsolutions.in/client-work.jpg"
        ogImageAlt="Lorvix Solutions websites for Nanotech PVD and Pixel Frames"
      />
      <main>
        <section className="wrap split intro">
          <div>
            <h1>Custom Website Design &amp; Development Studio for Growing Brands</h1>
            <p>
              We build business websites, Shopify stores and custom ERP software. Tell us what you want to
              sell, simplify or automate.
            </p>
            <div className="actions flex flex-wrap items-center">
              <a
                href="#quote"
                className="action"
                onClick={() =>
                  document.querySelector<HTMLInputElement>('#quote input')?.focus({ preventScroll: true })
                }
              >
                Get a quote
              </a>
              <a href="#work" className="text-link">
                View client work
              </a>
            </div>
            <section className="why" aria-labelledby="why-title">
              <h2 id="why-title">Why Lorvix?</h2>
              <ul>
                {commitments.map(({ title, detail }) => (
                  <li key={title}>
                    <Check size={18} aria-hidden />
                    <span>
                      <strong>{title}.</strong> {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <QuoteForm id="quote" quote={quote} />
        </section>
        <Work />
        <section id="services" className="wrap block-space">
          <h2>What we build</h2>
          <p className="service-options">
            Choose a landing page, a full business website or a custom software project. We quote each option
            individually based on content, features and integrations.
          </p>
          {services.map((service) => (
            <article key={service.name} className="service-row">
              <h3>{service.href ? <a href={service.href}>{service.name}</a> : service.name}</h3>
              <p>{service.text}</p>
              <a
                href="#enquiry"
                className="text-link"
                aria-label={'Enquire about ' + service.name}
                onClick={() => {
                  if (!quote.fields.project || services.some((item) => item.name === quote.fields.project)) {
                    quote.update('project', service.name)
                  }
                }}
              >
                Enquire
              </a>
            </article>
          ))}
          <p className="other-project">
            Need something else?{' '}
            <a className="text-link" href="#enquiry">
              Tell us about the problem
            </a>{' '}
            and we’ll help you find a way to solve it.
          </p>
        </section>
        <section id="process" className="wrap block-space">
          <div id="about" className="mb-10 max-w-3xl">
            <h2>About Lorvix Solutions</h2>
            <p>
              We’re a website and software studio based in India. We work remotely with business owners
              and operations teams. Review the build through a live link, share feedback in your time zone
              and discuss handover with us at <a className="text-link" href="mailto:support@lorvixsolutions.in">support@lorvixsolutions.in</a>.
            </p>
          </div>
          <h2>How we work</h2>
          <ol className="grid md:grid-cols-3 gap-8">
            {steps.map(([title, body], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <div className="questions">
            <h2>Frequently asked questions</h2>
            <FAQ items={homeFaq} />
          </div>
        </section>
        <section className="band">
          <div className="wrap split">
            <div id="booking">
              <h2>Book a discovery call</h2>
              <p>
                We work remotely across the US, UK, EU, UAE, India, Australia and New Zealand. Share your time
                zone and a convenient time to talk.
              </p>
              {calendar ? (
                <iframe
                  loading="lazy"
                  title="Book a discovery call with Lorvix Solutions"
                  src={calendar}
                  width="100%"
                  height="640"
                />
              ) : (
                <a
                  className="action"
                  href={whatsapp + '?text=I%27d%20like%20to%20schedule%20a%20discovery%20call.'}
                >
                  <CalendarDays size={19} />
                  Arrange a call on WhatsApp
                </a>
              )}
              <address>
                <a href="tel:+919884948383">+91 98849 48383</a>
                <a href="mailto:support@lorvixsolutions.in">support@lorvixsolutions.in</a>
              </address>
            </div>
            <QuoteForm id="enquiry" quote={quote} />
          </div>
        </section>
      </main>
    </>
  )
}
