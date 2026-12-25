import { useFieldErrors } from '@/hooks/useFieldErrors'
import { useState } from 'react'
import SEOHead from '@/components/SEOHead'
import emailjs from '@emailjs/browser'
const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'sent' | 'error' | 'invalid'>('idle')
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
    if (isSubmitting) return
    if (
      ![formData.businessName, formData.contactPerson, formData.requirements].every((value) => value.trim())
    ) {
      setStatus('invalid')
      return
    }
    setStatus('idle')
    setIsSubmitting(true)

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          businessName: formData.businessName,
          contactPerson: formData.contactPerson,
          email: formData.email,
          phone: formData.phone,
          requirements: formData.requirements,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )

      setStatus('sent')
      setFormData({
        businessName: '',
        contactPerson: '',
        email: '',
        phone: '',
        requirements: '',
      })
    } catch {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Lorvix Solutions',
    description:
      'Request a proposal for a global website, MVP, B2B portal, manufacturing website, or custom web software project. Share your scope and timeline for practical guidance.',
    url: 'https://lorvixsolutions.in/contact',
    mainEntity: {
      '@id': 'https://lorvixsolutions.in/#organization',
    },
  }

  return (
    <main className="wrap split intro contact-page">
      <SEOHead
        title="Request a Website or Software Quote | Lorvix Solutions"
        description="Request a quote from Lorvix Solutions for a business website, Shopify store, B2B portal, ERP integration or custom application."
        canonical="https://lorvixsolutions.in/contact"
        keywords="request web development proposal, global web development quote, B2B portal development proposal, MVP development quote, manufacturing website quote"
        schema={contactSchema}
      />
      <div id="booking">
        <h1>Tell us about your project</h1>
        <p>
          Share the task you want to simplify, the website you need or the tools you want to connect. We’ll
          follow up by email to discuss your requirements.
        </p>
        <a className="action" href="https://wa.me/919884948383">
          Chat on WhatsApp
        </a>
        <address>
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
        <fieldset disabled={isSubmitting}>
          <div className="contact-field">
            <label htmlFor="businessName">Business Name *</label>
            <input
              id="businessName"
              name="businessName"
              {...validation('businessName', 'contact')}
              value={formData.businessName}
              onChange={handleInputChange}
              placeholder="Your business name"
              required
            />
            {error('businessName')}
          </div>

          <div className="contact-field">
            <label htmlFor="contactPerson">Contact Person *</label>
            <input
              id="contactPerson"
              name="contactPerson"
              {...validation('contactPerson', 'contact')}
              value={formData.contactPerson}
              onChange={handleInputChange}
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
              placeholder="What would you like to build, fix or automate?"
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
        {status === 'invalid' && <p role="alert">Please complete the required fields.</p>}
        {status === 'error' && (
          <p role="alert">We couldn’t send your message. Try again or email support@lorvixsolutions.in.</p>
        )}
        <p className="form-privacy">
          We use your details to reply.{' '}
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
            Privacy policy
          </a>
        </p>
      </form>
    </main>
  )
}

export default Contact
