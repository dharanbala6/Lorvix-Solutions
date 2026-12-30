import { useEffect } from 'react'
import articles from 'virtual:insights'
import { projects, studyPath } from './projects'
export const services = new Map([
  ['small-business-website-development', 'First business website'],
  ['shopify-development', 'Shopify store'],
  ['business-website-development', 'Business website'],
  ['manufacturing-website-design', 'Industrial website'],
  ['custom-erp-development', 'Custom ERP systems'],
  ['website-design-agency', 'Website redesign'],
  ['web-development', 'Custom software'],
])

export function enquiryTarget(pathname: string) {
  if (pathname === '/contact') return '#project-form'
  if (pathname === '/') return '#enquiry'
  const study = projects.find(p => studyPath(p.domain.split('.')[0]) === pathname)
  if (study) return similar(study.domain)
  const guide = articleAt(pathname)
  if (guide) return '/contact?article=' + guide.slug + (guide.services.length === 1 ? '&service=' + guide.services[0] : '') + '#project-form'
  const slug = pathname.slice(1)
  return services.has(slug) ? '/contact?service=' + slug + '#project-form' : '/contact#project-form'
}

type Action =
  | 'checklist_copy' | 'service_cta_click' | 'guide_to_service_click'
  | 'article_view' | 'article_engaged' | 'article_scroll_75' | 'article_completed' | 'article_share'
  | 'related_article_click' | 'article_service_click' | 'article_quote_click' | 'article_whatsapp_click'
  | 'rss_feed_click' | 'google_favorites_click'
  | 'quote_request' | 'form_submit_success' | 'phone_click' | 'email_click' | 'whatsapp_click'
  | 'portfolio_view' | 'portfolio_site_click' | 'case_study_view'
  | 'service_view' | 'quote_cta_click' | 'form_start' | 'form_error' | 'generate_lead' | 'contact_link_click'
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

export const articleAt = (path:string) => articles.find(a=>'/insights/'+a.slug===path)
export function contextLabel(search:string) {
  const params = new URLSearchParams(search)
  const project = projects.find(p=>p.domain.split('.')[0]===params.get('project'))
  const guide = articles.find(a=>a.slug===params.get('article'))
  return [services.get(params.get('service') || ''),project && 'Similar to '+project.name,guide?.title].filter(Boolean).join(' · ')
}
export function similar(domain:string) {
  const id = domain.split('.')[0]
  return '/contact?project='+id+'&service='+(id==='pixelframes'?'shopify-development':'manufacturing-website-design')+'#project-form'
}
const messages: Record<string,string> = {
  '/': "I'm interested in getting a website for my business. Could we discuss the requirements?",
  '/business-website-development': "I’d like to discuss a business website and how customers can enquire.",
  '/custom-erp-development': "Could we discuss our inventory and ERP workflows?",
  '/manufacturing-website-design': "I'm interested in a professional website for our industrial business. Could you share more details?",
  '/shopify-development': "I'm planning to build or improve my Shopify store. Could we discuss the project?",
  '/website-design-agency': "I'm considering redesigning our existing website. Could you help us evaluate it?",
  '/web-development': "we're looking for a custom software solution for our business. Could we discuss our requirements?",
  '/small-business-website-development': "I'm looking to create my first business website. Could you explain the process and pricing?",
}
export function chat(path:string, context='') {
  const guide = articleAt(path)
  const study = projects.find(p=>studyPath(p.domain.split('.')[0])===path)
  if(study) context = 'Similar to '+study.name
  const text = guide ? 'I read “'+guide.title+'” and would like to discuss my project.' :
    context ? 'Could we discuss my project? '+context : messages[path] || 'Could we discuss a project for my business?'
  return 'https://wa.me/919884948383?text='+encodeURIComponent('Hi Lorvix, '+text)
}

const channelEvents = { phone: 'phone_click', email: 'email_click', whatsapp: 'whatsapp_click' } as const

export function measure(send: Sink) {
  sink = (action, channel) => {
    send(action, channel)
    if (action === 'contact_link_click' && channel && channel !== 'calendar') send(channelEvents[channel], channel)
    if (action === 'generate_lead') send('form_submit_success')
  }
  const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer?.unobserve(entry.target)
      track('case_study_view')
    }
  }, { threshold: 0.25 })
  document.querySelectorAll('[data-study]').forEach(el => observer?.observe(el))
  const body = document.getElementById('article-body')
  let elapsed = 0, reached = false, completed = false
  function progress() {
    if (!body || document.hidden) return
    const rect = body.getBoundingClientRect()
    const visible = (innerHeight - rect.top) / rect.height
    if (!reached && visible >= .75) { reached=true; track('article_scroll_75') }
    if (!completed && visible >= 1) { completed=true; track('article_completed') }
  }
  const timer = body && window.setInterval(()=>{
    if (!document.hidden && ++elapsed === 30) { track('article_engaged'); window.clearInterval(timer!) }
  },1000)
  if (body) {
    track('article_view')
    window.addEventListener('scroll',progress,{passive:true})
    progress()
  }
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
    if(link.origin===location.origin && (link.pathname==='/contact' && services.has(location.pathname.slice(1)) || link.matches('.service-row a'))) track('service_cta_click')
    if(link.pathname==='/rss.xml') track('rss_feed_click')
    if(link.hostname==='www.google.com' && link.pathname==='/preferences/favorites') track('google_favorites_click')
    if(body){
      if(link.hostname==='wa.me') track('article_whatsapp_click')
      if(link.origin===location.origin){
        if(link.pathname==='/contact') track('article_quote_click')
        if(services.has(link.pathname.slice(1))) { track('article_service_click'); track('guide_to_service_click') }
        if(articleAt(link.pathname) && link.pathname!==location.pathname) track('related_article_click')
      }
    }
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
    if(timer) window.clearInterval(timer)
    window.removeEventListener('scroll',progress)
    observer?.disconnect()
    sink = undefined
    document.removeEventListener('input', start)
    document.removeEventListener('invalid', invalid, true)
    document.removeEventListener('click', click)
  }
}

export function useChatContext(url:string) {
  useEffect(()=>{
    const link=document.querySelector<HTMLAnchorElement>('.mobile-enquiry a[href^="https://wa.me/"]')
    if (link) link.href=url
  },[url])
}
