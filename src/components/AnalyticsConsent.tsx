import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { configure, key, listen, policy, savedChoice, type Choice } from '@/lib/consent'

export default function AnalyticsConsent() {
  const { pathname, search } = useLocation()
  const [currentChoice, setCurrentChoice] = useState<Choice>()
  const [open, setOpen] = useState(false)
  const [rules, setRules] = useState<ReturnType<typeof policy>>()

  const apply = useRef<(choice: Choice | undefined) => void>()
  useEffect(() => {
    let stop: (() => void) | undefined
    apply.current = choice => {
      setCurrentChoice(choice)
      if (configure(choice, pathname, search) && !stop) {
        stop = listen(pathname, search)
      }
    }
    function sync() {
      const current = policy()
      const saved = savedChoice()
      setRules(current)
      setOpen(!saved && !current.blocked)
      apply.current(saved)
    }
    function change(event: StorageEvent) {
      if (event.key === key || !event.key) sync()
    }
    function restore(event: PageTransitionEvent) { if (event.persisted) sync() }
    sync()
    window.addEventListener('storage', change)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('storage', change)
      window.removeEventListener('pageshow', restore)
      stop?.()
    }
  }, [pathname, search])

  function decide(value: Choice) {
    try { localStorage.setItem(key, value) } catch { /* Current page only. */ }
    apply.current(value)
    setOpen(false)
  }

  const limited = rules?.google || rules?.clarity
  return (
    <>
      <div className="privacy-settings" id="analytics-settings">
        <button type="button" onClick={() => setOpen(true)} aria-expanded={open}>Analytics settings</button>
      </div>
      {open && (
        <aside className="analytics-choice" aria-label="Optional analytics">
          <p>
            {rules?.blocked ? 'Your browser privacy signal has turned analytics off.' : <>
              {currentChoice === 'accepted' ? 'Analytics is on. Decline to stop it. ' :
                currentChoice === 'declined' ? 'Analytics is off. ' :
                rules?.clarity ? 'Cookieless measurement can include single-page playback. Decline stops it. ' :
                limited ? 'We measure visits without analytics cookies. Decline stops this. ' :
                'Analytics stays off until you allow it. '}
              Allow Google Analytics and Microsoft Clarity cookies, heatmaps and session recordings? Forms are masked in Clarity.
            </>}{' '}
            <a href="/privacy-policy">Privacy policy</a>
          </p>
          <div>
            {rules?.blocked ? <button type="button" onClick={() => setOpen(false)}>Close</button> : <>
              <button type="button" onClick={() => decide('declined')}>Decline</button>
              {limited && <button type="button" onClick={() => decide('limited')}>Cookieless only</button>}
              <button type="button" onClick={() => decide('accepted')}>Allow analytics</button>
            </>}
          </div>
        </aside>
      )}
    </>
  )
}
