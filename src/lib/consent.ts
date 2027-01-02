import { articleAt, measure, serviceSlug, track } from './measurement'
import { studyPath, studySlugs } from './projects'

export type Choice = 'accepted' | 'declined' | 'limited'
export const key = 'lorvix-analytics-v1'
const id = 'G-4K8GZHM1P9'
const project = import.meta.env.VITE_CLARITY_PROJECT_ID?.trim() || 'zyh75xdzx1'
const disabled = 'ga-disable-G-4K8GZHM1P9'
type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] }
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: Clarity
    'ga-disable-G-4K8GZHM1P9'?: boolean
  }
}

export function savedChoice() {
  try {
    const value = localStorage.getItem(key)
    if (value === 'accepted' || value === 'declined' || value === 'limited') return value
  } catch { /* The current document can still honour a choice. */ }
}

export function policy() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  const blocked = nav.globalPrivacyControl === true || nav.doNotTrack === '1' || window[disabled] === true
  // Only the trusted document response can authorise a vendor. No geolocation
  // service, URL parameter, locale or persistent region marker.
  const page = performance.getEntriesByType?.('navigation')?.[0] as PerformanceNavigationTiming
  const permits = (name: string) => !blocked && page?.serverTiming?.some(t => t.name === name)
  return {
    blocked,
    google: !!permits('lorvix-ga4-limited'),
    // This specific project returned track:false and passed the denied-storage probe.
    // A project override must be verified separately before allowing limited mode.
    clarity: !!permits('lorvix-clarity-limited') && project === 'zyh75xdzx1',
  }
}

const denied = {
  ad_storage: 'denied', analytics_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
}
let initialized = false, googleLoaded = false, clarityLoaded = false
let state: Choice | undefined
let lastPage = ''
let params: Record<string,string> = {}

function signal(allowed: boolean, initial = false) {
  const storage = allowed ? 'granted' : 'denied'
  window.gtag('consent', initial ? 'default' : 'update', { ...denied, analytics_storage: storage })
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: storage })
}

function load(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

const fields: Record<string, string[]> = {
  campaign_source: ['google','bing','instagram','facebook','meta','linkedin'],
  campaign_medium: ['cpc','paid_social','organic','social','email','referral'],
  campaign_name: ['industrial','shopify','redesign','software','first-site','website'],
}
const known = new Set([...Object.keys(studySlugs).map(studyPath), '/', '/authors/lorvix-solutions',
  '/case-studies','/insights','/contact','/privacy-policy'])
function pageName(path: string) {
  return known.has(path) || articleAt(path) || serviceSlug(path, '') ? path : '/404'
}

function attribution(page: string, search: string, full: boolean) {
  const values: Record<string,string> = {}
  const query = new URLSearchParams(search)
  for (const [name, options] of Object.entries(fields)) {
    const value = query.get('utm_' + (name === 'campaign_name' ? 'campaign' : name.slice(9)))?.toLowerCase()
    if (value && options.includes(value)) values[name] = value
  }
  if (!full) return values
  try {
    for (const [name, options] of Object.entries(fields)) {
      const k = 'lorvix-' + name
      if (values[name]) sessionStorage.setItem(k, values[name])
      const stored = sessionStorage.getItem(k)
      if (options.includes(stored)) values[name] = stored
    }
    if (articleAt(page)) sessionStorage.setItem('lorvix-guide', page)
    const guide = articleAt(sessionStorage.getItem('lorvix-guide') || '')
    if (guide) values.source_article = guide.slug
    const first = sessionStorage.getItem('lorvix-landing')
    if (!first || pageName(first) === '/404') sessionStorage.setItem('lorvix-landing', page)
    values.landing_page = sessionStorage.getItem('lorvix-landing') || page
  } catch { /* Storage is optional. */ }
  return values
}

function clearAnalytics() {
  try {
    for (const name of ['landing','guide',...Object.keys(fields)]) sessionStorage.removeItem('lorvix-' + name)
    sessionStorage.removeItem('_cltk')
  } catch { /* Storage may be blocked. */ }
  let cookies = ''
  try { cookies = document.cookie } catch { return }
  for (const pair of cookies.split('; ')) {
    const name = pair.split('=')[0]
    if (/^(_ga($|_)|_clck$|_clsk$)/.test(name)) {
      for (const suffix of ['', '; domain=lorvixsolutions.in']) document.cookie = name + '=; max-age=0; path=/' + suffix
    }
  }
}

export function configure(choice: Choice | undefined, path: string, search: string) {
  const rules = policy()
  if (!initialized) {
    window.dataLayer ??= []
    // gtag.js expects the arguments object, not an event tuple.
    // eslint-disable-next-line prefer-rest-params
    window.gtag ??= function () { window.dataLayer.push(arguments) }
    const queue: Clarity = (...args) => (queue.q ??= []).push(args)
    window.clarity ??= queue
    signal(false, true)
    window.gtag('set', 'ads_data_redaction', true)
    initialized = true
  }
  const next = rules.blocked ? 'declined' : choice
  const full = next === 'accepted'
  const previous = state
  if (next !== state) {
    state = next
    signal(full)
    if (!full) clearAnalytics()
  }
  const off = next === 'declined'
  if ((previous === 'accepted' && !full) || (off && (googleLoaded || clarityLoaded))) {
    // Reload only on revocation to unload third-party code and stop its listeners.
    window[disabled] = true
    window.location.reload()
    return false
  }
  if (off) return false
  if (!clarityLoaded && (full || rules.clarity)) {
    clarityLoaded = true
    load('https://www.clarity.ms/tag/' + encodeURIComponent(project))
  }
  if (!full && !rules.google) return false
  const page = pageName(path)
  const page_location = location.origin + page
  const page_referrer = document.referrer ? new URL(document.referrer).origin : ''
  if (lastPage === path + search && previous === next && googleLoaded) return true
  params = { ...attribution(page, search, full), page_location, page_referrer }
  if (!googleLoaded) {
    googleLoaded = true
    window.gtag('js', new Date())
    window.gtag('config', id, { send_page_view: false, page_location, page_referrer,
      allow_google_signals: false, allow_ad_personalization_signals: false })
    load('https://www.googletagmanager.com/gtag/js?id=' + id)
  }
  // Bootstrap and hydration both call configure. Bind the React event listeners
  // on mount, while sending a page view only once per navigation.
  if (lastPage === path + search) return true
  lastPage = path + search
  window.gtag('event', 'page_view', params)
  return true
}

export function listen(path: string, search: string) {
  const service = serviceSlug(path, search)
  const stop = measure((action, channel) => {
    if (state !== 'declined') window.gtag('event', action, {
      ...params, service: service || 'general', ...(channel && { channel }),
    })
  })
  if (service && path !== '/contact') track('service_view')
  return stop
}
