export const services = new Map([
  ['shopify-development', 'Shopify store'],
  ['business-website-development', 'Industrial website'],
  ['website-design-agency', 'Website design or redesign'],
  ['web-development', 'Custom software'],
])

type Action = 'service_view' | 'quote_cta_click' | 'form_start' | 'form_error' | 'generate_lead' | 'contact_link_click'
type Channel = 'phone' | 'email' | 'whatsapp' | 'calendar'
type Sink = (action: Action, channel?: Channel) => void
let sink: Sink | undefined
export function track(action: Action, channel?: Channel) {
  // Analytics must never change the outcome of an enquiry.
  try { sink?.(action, channel) } catch { /* Optional measurement. */ }
}

export function serviceSlug(path: string, search: string) {
  const slug = path === '/contact' ? new URLSearchParams(search).get('service') : path.slice(1)
  return slug && services.has(slug) ? slug : ''
}

export function measure(send: Sink) {
  sink = send
  const started = new WeakSet<HTMLFormElement>()
  function start(event: Event) {
    const form = event.target instanceof Element && event.target.closest('form')
    if (form && !started.has(form)) {
      started.add(form)
      track('form_start')
    }
  }
  function click(event: Event) {
    const link = event.target instanceof Element && event.target.closest('a')
    if (!link) return
    if (link.protocol === 'tel:') track('contact_link_click', 'phone')
    else if (link.protocol === 'mailto:') track('contact_link_click', 'email')
    else if (link.hostname === 'wa.me') track('contact_link_click', 'whatsapp')
    else if (link.hostname === 'calendly.com') track('contact_link_click', 'calendar')
    else if (link.origin === location.origin && (link.pathname === '/contact' ||
      ['#quote', '#enquiry', '#project-form'].includes(link.hash))) track('quote_cta_click')
  }
  function invalid(event: Event) {
    if (event.target instanceof Element && event.target.closest('form')?.querySelector(':invalid:not(fieldset)') === event.target)
      track('form_error')
  }
  document.addEventListener('input', start)
  document.addEventListener('invalid', invalid, true)
  document.addEventListener('click', click)
  return () => {
    sink = undefined
    document.removeEventListener('input', start)
    document.removeEventListener('invalid', invalid, true)
    document.removeEventListener('click', click)
  }
}
