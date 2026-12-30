import { studyPath, studySlugs } from '@/lib/projects'
import { useEffect, useState } from 'react'
import { articleAt, measure, serviceSlug, track } from '@/lib/measurement'
import { useLocation } from 'react-router-dom'

const casePaths=Object.keys(studySlugs).map(studyPath)

type Choice = 'accepted' | 'declined'
type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] }
declare global {
  interface Window {
    clarity?: Clarity
  }
}

const key = 'lorvix-analytics-v1'
const project = import.meta.env.VITE_CLARITY_PROJECT_ID?.trim() || 'zyh75xdzx1'
let gaReady = false
const landingKey = 'lorvix-landing'

function landingPage(page: string) {
  // Only allow known route labels. Never store query strings or visitor identifiers.
  const allowed = (path: string) => casePaths.includes(path) || Boolean(articleAt(path)) || ['/', '/authors/lorvix-solutions', '/case-studies', '/insights', '/contact', '/privacy-policy'].includes(path) ||
    Boolean(serviceSlug(path, ''))
  try {
    const stored = sessionStorage.getItem(landingKey)
    if (stored && allowed(stored)) return stored
    if (allowed(page)) sessionStorage.setItem(landingKey, page)
  } catch { /* Optional storage. */ }
  return page
}

function enableClarity() {
  if (window.clarity) return
  const queue: Clarity = (...args) => (queue.q ??= []).push(args)
  window.clarity = queue
  queue('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(project)
  document.head.appendChild(script)
}

export default function AnalyticsConsent() {
  const { pathname, search } = useLocation()
  const [choice, setChoice] = useState<Choice>()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(key)
    } catch {
      /* Storage may be disabled. */
    }
    if (saved === 'accepted' || saved === 'declined') setChoice(saved)
    else setOpen(true)
  }, [])

  useEffect(() => {
    if (choice !== 'accepted') return
    enableClarity()
    const service = serviceSlug(pathname, search)
    const page = service && pathname !== '/contact' ? '/' + service :
      casePaths.includes(pathname) || articleAt(pathname) || ['/', '/authors/lorvix-solutions', '/contact', '/privacy-policy', '/insights', '/case-studies'].includes(pathname) ? pathname : '/404'
    const attribution: Record<string,string> = {}
    try {
      const params = new URLSearchParams(search)
      const values: Record<string,string[]> = {
        campaign_source:['google','bing','instagram','facebook','meta','linkedin'],
        campaign_medium:['cpc','paid_social','organic','social','email','referral'],
        campaign_name:['industrial','shopify','redesign','software','first-site','website'],
      }
      for(const [key, options] of Object.entries(values)){
        const value = params.get('utm_'+(key==='campaign_name'?'campaign':key.slice(9)))?.toLowerCase()
        const id = 'lorvix-'+key
        if(value && options.includes(value)) sessionStorage.setItem(id,value)
        const stored = sessionStorage.getItem(id)
        if(stored && options.includes(stored)) attribution[key] = stored
      }
      if(articleAt(page)) sessionStorage.setItem('lorvix-guide',page)
      const source = articleAt(sessionStorage.getItem('lorvix-guide') || '')
      if(source) attribution.source_article = source.slug
    } catch { /* Optional storage. */ }
    const landing_page = landingPage(page)
    const page_location = location.origin + page
    const page_referrer = document.referrer ? new URL(document.referrer).origin : ''
    let stop: (() => void) | undefined
    let cancelled = false
    import('react-ga4').then(({ default: ga }) => {
      if (cancelled) return
      if (!gaReady) {
        ga.initialize('G-4K8GZHM1P9', { gtagOptions: { send_page_view: false, page_location, page_referrer } })
        gaReady = true
      }
      ga.event('page_view', { ...attribution, page_location, page_referrer })
      stop = measure((action, channel) => {
        ga.event(action, { ...attribution, page_location, page_referrer, landing_page, service: service || 'general', ...(channel && { channel }) })
      })
      if (service && pathname !== '/contact') track('service_view')
    })
    return () => {
      stop?.()
      cancelled = true
    }
  }, [choice, pathname, search])

  function decide(value: Choice) {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* Current visit only. */
    }
    setOpen(false)
    setChoice(value)
    if (choice === 'accepted' && value === 'declined') {
      try { for(const name of [landingKey,'lorvix-guide','lorvix-campaign_source','lorvix-campaign_name','lorvix-campaign_medium']) sessionStorage.removeItem(name) } catch { /* Optional storage. */ }
      window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
      for (const cookie of document.cookie.split('; ')) {
        const name = cookie.split('=')[0]
        if (/^(_ga($|_)|_clck$|_clsk$)/.test(name)) {
          for (const domain of ['', '; domain=lorvixsolutions.in']) {
            document.cookie = name + '=; max-age=0; path=/' + domain
          }
        }
      }
      window.location.reload()
    }
  }

  return (
    <>
      <div className="privacy-settings" id="analytics-settings">
        <button type="button" onClick={() => setOpen(true)} aria-expanded={open}>
          Analytics settings
        </button>
      </div>
      {open && (
        <aside className="analytics-choice" aria-label="Optional analytics">
          <p>
            Allow Google Analytics and Microsoft Clarity session recordings? Enquiry forms are masked.{' '}
            <a href="/privacy-policy">Privacy policy</a>
          </p>
          <div>
            <button type="button" onClick={() => decide('declined')}>
              Decline
            </button>
            <button type="button" onClick={() => decide('accepted')}>
              Allow analytics
            </button>
          </div>
        </aside>
      )}
    </>
  )
}
