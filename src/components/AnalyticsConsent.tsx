import { useEffect, useState } from 'react'
import { measure, serviceSlug, track } from '@/lib/measurement'
import { useLocation } from 'react-router-dom'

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
      ['/', '/contact', '/privacy-policy'].includes(pathname) ? pathname : '/404'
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
      ga.event('page_view', { page_location, page_referrer })
      stop = measure((action, channel) => {
        ga.event(action, { page_location, page_referrer, service: service || 'general', ...(channel && { channel }) })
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
