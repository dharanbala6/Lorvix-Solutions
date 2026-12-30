import { approvedPricing, approvedTestimonials } from '@/lib/approvedContent'
import { chat, similar, useChatContext } from '@/lib/measurement'
import { track } from '@/lib/measurement'
import FAQ from '@/components/FAQ'
import { homeFaq } from '@/lib/faq'
import { faqSchema, serviceList, provider } from '@/lib/structuredData'
import { useFieldErrors } from '@/hooks/useFieldErrors'
import { useRef, useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Check, MessageCircle, CalendarDays } from 'lucide-react'
import SEOHead from '@/components/SEOHead'
import './Home.css'

import { projects, studyPath } from '@/lib/projects'

const services = [
  {name:'Manufacturing and industrial websites',href:'/manufacturing-website-design',text:'Show engineers the materials, tolerances and machine capacity you handle. Give purchasing teams a clear route to request a quotation.'},
  {name:'Custom ERP systems',href:'/custom-erp-development',text:'Connect purchasing, stock, orders and invoices around the way your team handles exceptions.'},
  {name:'Business websites',href:'/business-website-development',text:'Explain your services with project examples and give buyers an easy way to contact the right person.'},
  {name:'Custom web applications',href:'/web-development',text:'Build distributor portals, approval tools and integrations for work that falls between existing systems.'},
  {name:'Shopify websites and online stores',href:'/shopify-development',text:'Organise products and variants, set up shipping and payments, or move an existing store.'},
  {name:'Website redesign',href:'/website-design-agency',text:'Improve a dated site on phones while keeping important pages, product links and enquiry routes working.'},
  {name:'First business websites',href:'/small-business-website-development',text:'Plan a small site around one service, a credible example and a way for customers to get in touch.'},
]
const commitments = [
  { title: 'Direct access to developers', detail: 'Discuss a change with the people building your site.' },
  { title: 'Working previews', detail: 'Try key pages on your phone and give feedback at agreed review stages.' },
  { title: 'Clear handover', detail: 'We list the custom files you’ll own and any third-party licences you’ll need.' },
  { title: 'Support after launch', detail: 'Lifetime bug fixes are free. We quote separately for maintenance and new features.' },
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
  serviceList(services),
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
    if (new FormData(event.currentTarget).get('leave_empty')) return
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
    track('quote_request')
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
      <input hidden name="leave_empty" tabIndex={-1} autoComplete="off" aria-label="Leave empty" />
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
              placeholder="Email address"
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
              placeholder="Service or website URL"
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
              placeholder="Tell us briefly what you need. A few sentences are enough."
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
        We’ll email you about scope and next steps. There’s no obligation.{' '}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
          Privacy policy
        </a>
      </p>
      <a href={chat(services.find(item => item.name === fields.project)?.href || '/')} className="chat" >
        <MessageCircle size={18} aria-hidden />
        Chat on WhatsApp (+91 98849 48383)
      </a>
    </form>
  )
}

function Why() {
  return (<section className="wrap why industrial-why">
              <h2>Why Lorvix?</h2>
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
            </section>)
}

function Work() {
  const [active, select] = useState(0)
  const project = projects[active]
  function browser(item: typeof project, thumbnail = false) {
    const image = '/' + item.domain.split('.')[0]
    return (
      <span className="browser">
        <span aria-hidden="true" title={item.name}>
          <i />
          {item.name}
        </span>
        <img
          loading="lazy"
          width="1440"
          height="900"
          src={image + '.webp'}
          srcSet={image + '-720.webp 720w, ' + image + '.webp 1440w'}
          sizes={thumbnail ? '(max-width: 1023px) 44vw, 300px' : '(max-width: 850px) 89vw, 620px'}
          alt={item.name + ' desktop website — ' + item.sector}
        />
      </span>
    )
  }
  return (
    <section id="work" className="band">
      <div className="wrap">
        <h2>Selected client projects</h2>
        <p className="work-intro">
          Explore our work for <a target="_blank" rel="noopener noreferrer" href="https://nanotechpvd.in/">Nanotech PVD</a>,{' '}
          <a target="_blank" rel="noopener noreferrer" href="https://spectrumcuttingtools.com/">Spectrum Cutting Tools</a> and{' '}
          <a target="_blank" rel="noopener noreferrer" href="https://dhanalakshmienterprises.netlify.app/">Dhanalakshmi Enterprises</a>, or see
          how <a target="_blank" rel="noopener noreferrer" href="https://pixelframes.co.in/">Pixel Frames</a> organises its online shop.
        </p>
        <a className="text-link inline-block mb-6" href="/case-studies">Read the four project case studies</a>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {projects.map((item, i) => (
            <button
              key={item.name}
              className="sample"
              aria-pressed={i === active}
              aria-controls="study"
              onClick={() => {
                if (i !== active) track('case_study_view')
                select(i)
                track('portfolio_view')
              }}
            >
              {browser(item, true)}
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
              {['The Problem', 'What Lorvix Built', 'What visitors can do'].map((key, i) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{[project.problem, project.build, project.outcome][i]}</dd>
                </div>
              ))}
            </dl>
            <a
              className="text-link"
              onClick={() => track('portfolio_site_click')}
              href={'https://' + project.domain + '/'}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {project.name}
            </a>
            <div className="flex flex-wrap gap-5 mt-5">
              <a className="text-link" href={studyPath(project.domain.split('.')[0])}>Read case study</a>
              <a className="text-link" href={similar(project.domain)}>Request a similar project</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export default function Home() {
  const quote = useQuote()
  const selected = services.find(item => item.name === quote.fields.project)?.href || '/'
  useChatContext(chat(selected))
  return (
    <>
      <SEOHead
        title="Manufacturing & Industrial Website Development | Lorvix"
        schema={homeSchema}
        canonical="https://lorvixsolutions.in/"
        description="Industrial website design for manufacturers and engineering suppliers. Explore custom ERP systems and RFQ workflows from Lorvix."
        ogImage="https://lorvixsolutions.in/client-work.jpg"
        ogImageAlt="Lorvix Solutions websites for Nanotech PVD and Pixel Frames"
      />
      <main>
        <section className="wrap split intro">
          <div>
            <h1>Website design for manufacturers and industrial suppliers</h1>
            <p>We build <a className="text-link" href="/manufacturing-website-design">industrial websites</a> that help buyers check your capabilities and request a quote. Our <a className="text-link" href="/custom-erp-development">ERP systems</a> connect orders, production, stock and invoicing.</p>
            <div className="actions flex flex-wrap items-center">
              <a className="action desktop-quote" href="#quote">Discuss Your Project</a>
              <a className="action mobile-quote" href="#enquiry">Discuss Your Project</a>
              <a href="#work" className="text-link">Explore Our Work</a>
            </div>

            <aside className="hero-evidence" aria-label="Industrial project examples">
              <strong>Industrial work by Lorvix</strong>
              <a href="/case-studies/nanotech-pvd">Nanotech PVD · Find a coating by application →</a>
              <a href="/case-studies/spectrum-cutting-tools">Spectrum Cutting Tools · Browse cutting tool families →</a>
            </aside>
          </div>
          <QuoteForm id="quote" quote={quote} />
        </section>
        <Work />
        <Why />
        <section id="services" className="wrap block-space">
          <h2>What we build</h2>
          <p className="service-options">
            Start with one product family, a complete industrial website or a software workflow. We quote each option
            individually based on content, features and integrations.
          </p>
          {services.map((service) => (
            <article key={service.name} className="service-row">
              <h3>{service.href ? <a href={service.href}>{service.name}</a> : service.name}</h3>
              <p>{service.text} <a className="text-link" href={service.href}>Explore {service.name.toLowerCase()} →</a></p>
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
          {approvedPricing.map(row => <p key={row.service}>{row.service} — {row.guidance}</p>)}
          <p className="my-6"><a className="text-link" href="/insights/business-website-development-cost">Compare project costs and recurring fees</a></p>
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
              We’re a website and software studio based in Chennai, Tamil Nadu, India. We work remotely with business owners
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
          <p className="mt-8"><a className="text-link" href="/insights/website-quote-checklist">What to prepare for a website quote</a></p>
        {approvedTestimonials.length > 0 && <section className="block-space"><h2>Client feedback</h2>
          {approvedTestimonials.map(t => <blockquote key={t.attribution}>{t.quote} <cite>{t.attribution}</cite></blockquote>)}</section>}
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
                We work remotely from India. Share your time zone and two convenient times to talk,
                or send your requirements by email if you prefer written feedback.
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
                  href={'https://wa.me/919884948383?text=I%27d%20like%20to%20schedule%20a%20discovery%20call.'}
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
