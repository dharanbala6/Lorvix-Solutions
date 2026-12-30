import FAQ from '@/components/FAQ'
import { chat, contextLabel, track, useChatContext } from '@/lib/measurement'
import ScopeBuilder from '@/components/ScopeBuilder'
import { contactFaq } from '@/lib/faq'
import { faqSchema, provider } from '@/lib/structuredData'
import { useFieldErrors } from '@/hooks/useFieldErrors'
import { useEffect, useRef, useState } from 'react'
import SEOHead from '@/components/SEOHead'
import emailjs from '@emailjs/browser'
const Contact = () => {
  const pending = useRef(false)
  const [status, setStatus] = useState<'idle' | 'sent' | 'error' | 'invalid' | 'draft'>('idle')
  const { validation, errors } = useFieldErrors()
  const error = (name: string) =>
    errors[name] && (
      <span className="field-error" role="alert" id={'contact-' + name + '-error'}>
        {errors[name]}
      </span>
    )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    requirements: '',
  })

  const [service, setService] = useState('')
  useChatContext(chat('/contact', service))
  useEffect(() => {
    setService(contextLabel(location.search))
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStatus('idle')
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (pending.current) return
    if (new FormData(e.target as HTMLFormElement).get('leave_empty')) return
    if (!formData.contactPerson.trim() || !formData.requirements.trim()) {
      track('form_error')
      setStatus('invalid')
      return
    }
    const draft = document.querySelector<HTMLInputElement>('.scope-builder input[data-prompt]')
    if (draft && [...document.querySelectorAll<HTMLInputElement>('.scope-builder input')].some(i => i.value.trim())) {
      draft.closest('details')!.open = true
      draft.focus()
      setStatus('draft')
      return
    }
    setStatus('idle')
    setIsSubmitting(true)

    pending.current = true
    track('quote_request')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          businessName: formData.businessName.trim() || 'Not specified',
          contactPerson: formData.contactPerson,
          email: formData.email,
          phone: formData.phone,
          requirements: [service, formData.requirements.trim()].filter(Boolean).join('\n'),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )

      track('generate_lead')
      setStatus('sent')
      setFormData({
        businessName: '',
        contactPerson: '',
        email: '',
        phone: '',
        requirements: '',
      })
    } catch {
      track('form_error')
      setStatus('error')
    } finally {
      pending.current = false
      setIsSubmitting(false)
    }
  }

  const contactSchema = {
    '@type': 'ContactPage',
    name: 'Contact Lorvix Solutions',
    description:
      'Request a proposal for a global website, MVP, B2B portal, manufacturing website, or custom web software project. Share your scope and timeline for practical guidance.',
    url: 'https://lorvixsolutions.in/contact',
    mainEntity: provider,
  }

  return (
    <main className="wrap split intro contact-page">
      <SEOHead
        title="Request a Website or Software Quote | Lorvix Solutions"
        description="Request a quote from Lorvix Solutions for a business website, Shopify store, B2B portal, ERP integration or custom application."
        canonical="https://lorvixsolutions.in/contact"
        keywords="request web development proposal, global web development quote, B2B portal development proposal, MVP development quote, manufacturing website quote"
        schema={[contactSchema, faqSchema(contactFaq)]}
      />
      <div id="booking">
        <nav aria-label="Breadcrumb"><a className="text-link" href="/">Home</a> / Contact</nav>
        <h1>Tell us about your project</h1>
        <p>
          Tell us what a customer or colleague needs to do. For a new website, a short description
          of your business is enough. A developer will follow up by email to clarify scope and costs.
        </p>
        <a className="action" href={chat("/contact", service)}>
          Chat on WhatsApp
        </a>
        <address>
          <span>Based in Chennai, Tamil Nadu, India · Working remotely worldwide</span>
          <a href="mailto:support@lorvixsolutions.in">support@lorvixsolutions.in</a>
          <a href="tel:+919884948383">+91 98849 48383</a>
        </address>
      </div>
      <form
        id="project-form"
        className="quote"
        data-clarity-mask="true"
        method="post"
        onSubmit={handleSubmit}
      >
        <h2>Request a project quote</h2>
        <p className="mb-4">We’ll email you about the next steps. There’s no obligation. Please leave out confidential drawings and customer records. We can agree on a secure way to share them.</p>
        {service && <p className="mb-4">{service} <button type="button" className="text-link" onClick={() => setService('')}>Remove</button></p>}
        <input hidden name="leave_empty" tabIndex={-1} autoComplete="off" aria-label="Leave empty" />
        <fieldset disabled={isSubmitting}>
          <ScopeBuilder onBuild={brief => {
            setFormData(data => ({ ...data, requirements: [data.requirements.trim(), brief].filter(Boolean).join('\n') }))
            setStatus('idle')
            document.getElementById('requirements')?.focus()
          }} remaining={2000 - formData.requirements.length - 1} />
          <div className="contact-field">
            <label htmlFor="businessName">Business name (optional)</label>
            <input
              id="businessName"
              name="businessName"
              {...validation('businessName', 'contact')}
              value={formData.businessName}
              onChange={handleInputChange}
              placeholder="Your business name"
            />
            {error('businessName')}
          </div>

          <div className="contact-field">
            <label htmlFor="contactPerson">Your name *</label>
            <input
              id="contactPerson"
              name="contactPerson"
              {...validation('contactPerson', 'contact')}
              value={formData.contactPerson}
              onChange={handleInputChange}
              pattern=".*\S.*"
              placeholder="Your full name"
              required
            />
            {error('contactPerson')}
          </div>

          <div className="contact-field">
            <label htmlFor="email">Email address *</label>
            <input
              id="email"
              name="email"
              {...validation('email', 'contact')}
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="you@company.com"
              required
              pattern=".+@.+\..+"
              autoComplete="email"
            />
            {error('email')}
          </div>

          <div className="contact-field">
            <label htmlFor="phone">Phone number (optional)</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Include your country code"
              autoComplete="tel"
              maxLength={32}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="requirements">Requirements *</label>
            <textarea
              id="requirements"
              name="requirements"
              {...validation('requirements', 'contact')}
              value={formData.requirements}
              onChange={handleInputChange}
              placeholder="Tell us briefly what you need. A few sentences are enough."
              maxLength={2000}
              rows={5}
              required
            />
            {error('requirements')}
          </div>

          <button className="action" type="submit">
            {isSubmitting ? 'Sending…' : 'Send enquiry'}
          </button>
        </fieldset>
        {status === 'sent' && <p role="status">Thanks for your enquiry. We’ll reply by email.</p>}
        {status === 'draft' && <p role="alert">Add your brief to the project details or clear the brief fields before sending.</p>}
        {status === 'invalid' && <p role="alert">Please complete the required fields.</p>}
        {status === 'error' && (
          <p role="alert">We couldn’t send your message. Try again or <a className="text-link" href={chat('/contact',service)}>contact us on WhatsApp</a>.</p>
        )}
        <p className="form-privacy">
          We use your details to reply.{' '}
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
            Privacy policy
          </a>
        </p>
      </form>
      <section className="questions col-span-full w-full">
        <h2>What happens after you enquire?</h2>
        <ol className="list-decimal pl-6 my-6">
          <li>A developer reviews the task, product range or website you describe.</li>
          <li>We clarify any missing details, such as which systems need to connect or who approves changes.</li>
          <li>We prepare a proposal with deliverables, exclusions and pricing for your review.</li>
        </ol>
        <h2>Before you send a request</h2>
        <FAQ items={contactFaq} />
      </section>
    </main>
  )
}

export default Contact
