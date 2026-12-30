import { useEffect, useState } from 'react'

import { MessageCircle, X } from 'lucide-react'

const widget = '6b337a3fa594d7443f2e5115/1kb0hb334'
const embed = 'https://embed.tawk.to/' + widget
type Tawk = {
  onLoad?: () => void
  maximize?: () => void
  hideWidget?: () => void
  showWidget?: () => void
  isChatHidden?: () => boolean
}
declare global {
  interface Window { Tawk_API?: Tawk; Tawk_LoadStart?: Date }
}

// Tawk owns the launcher, position, profile, availability, unread count and triggers.
export default function Lily() {
  const [dismissed, setDismissed] = useState(false)
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // Move only the site's controls. Tawk sets its own geometry, including left/right placement.
  useEffect(() => {
    if (!loaded) return
    const bar = document.querySelector<HTMLElement>('.mobile-enquiry')
    if (!bar) return
    const api = window.Tawk_API
    let suppressed = false
    let frame = 0
    const measure = () => {
      frame = 0
      const busy = !!document.querySelector('form:focus-within, .mobile-menu[open], dialog[open]')
      if (busy && !suppressed && !api?.isChatHidden?.()) {
        suppressed = true
        api?.hideWidget?.()
      } else if (!busy && suppressed) {
        suppressed = false
        api?.showWidget?.()
      }
      const area = bar.getBoundingClientRect()
      let left = 0, right = 0
      for (const iframe of document.querySelectorAll<HTMLIFrameElement>('iframe')) {
        if (!/tawk/i.test(iframe.src + iframe.title + iframe.name + iframe.id) && !iframe.closest('[class*="tawk"], [id*="tawk"]')) continue
        const rect = iframe.getBoundingClientRect()
        if (!area.width || !rect.width || rect.top >= area.bottom || rect.bottom <= area.top ||
            rect.width > area.width / 2 || getComputedStyle(iframe).visibility === 'hidden') continue
        if (rect.left < area.width / 2) left = Math.max(left, rect.right)
        else right = Math.max(right, area.right - rect.left)
      }
      bar.style.paddingLeft = left ? left + 4 + 'px' : ''
      bar.style.paddingRight = right ? right + 4 + 'px' : ''
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
    const resize = new ResizeObserver(schedule)
    const watchFrames = () => {
      document.querySelectorAll('iframe').forEach(iframe => resize.observe(iframe))
      schedule()
    }
    const observer = new MutationObserver(watchFrames)
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
    watchFrames()
    window.addEventListener('resize',schedule)
    document.addEventListener('focusin',schedule)
    document.addEventListener('focusout',schedule)
    return () => {
      resize.disconnect()
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize',schedule)
      document.removeEventListener('focusin',schedule)
      document.removeEventListener('focusout',schedule)
      bar.style.paddingLeft = bar.style.paddingRight = ''
      if (suppressed) api?.showWidget?.()
    }
  }, [loaded])

  useEffect(() => {
    const api: Tawk = window.Tawk_API ||= {}
    const fail = () => { clearTimeout(timeout); setFailed(true) }
    const timeout = window.setTimeout(fail, 15000)
    const ready = () => {
      clearTimeout(timeout)
      setLoaded(true)
      setFailed(false)
    }
    const previous = api.onLoad
    api.onLoad = () => { previous?.(); ready() }
    const existing = document.querySelector<HTMLScriptElement>('script[src="' + embed + '"]')
    const script = existing || document.createElement('script')
    script.addEventListener('error', fail)
    if (!existing) {
      window.Tawk_LoadStart = new Date()
      script.async = true
      script.crossOrigin = 'anonymous'
      script.src = embed
      document.head.appendChild(script)
    } else if (api.maximize) ready()

    return () => {
      clearTimeout(timeout)
      script.removeEventListener('error', fail)
      api.onLoad = previous
    }
  }, [])

  return (
    <div className="text-center text-sm pb-4 underline">
      {failed && !dismissed && (
        <aside className="chat-recovery" aria-label="Chat alternatives">
          <MessageCircle size={20} color="#0052ff" aria-hidden />
          <div>
            <a href={'https://tawk.to/chat/' + widget} target="_blank" rel="noopener noreferrer">Chat with Lily ↗</a>
            <a href="/contact">Contact us</a>
          </div>
          <button aria-label="Dismiss chat options" type="button" onClick={() => setDismissed(true)}><X size={16} /></button>
        </aside>
      )}
      <a data-live-chat="" href="/contact" onClick={event => {
        if (!failed && window.Tawk_API?.maximize && !event.ctrlKey && !event.metaKey) {
          event.preventDefault()
          window.Tawk_API.maximize()
        }
      }}>{failed ? 'Chat unavailable — contact us' : 'Open live chat'}</a>
    </div>
  )
}
