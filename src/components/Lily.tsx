import { useEffect, useRef, useState } from 'react'

const widget = '6b337a3fa594d7443f2e5115/1kb0hb334'
const embed = 'https://embed.tawk.to/' + widget
const greeting = "Hi, I'm Lily 👋\nWhat are you looking to build or improve?"

type Tawk = {
  onBeforeLoad?: () => void
  onLoad?: () => void
  onStatusChange?: (status: string) => void
  onChatMaximized?: () => void
  onChatMinimized?: () => void
  onChatHidden?: () => void
  onChatMessageAgent?: () => void
  onChatMessageSystem?: (message: unknown) => void
  getStatus?: () => string
  isChatMaximized?: () => boolean
  isChatOngoing?: () => boolean
  maximize?: () => void
  hideWidget?: () => void
  showWidget?: () => void
}
declare global {
  interface Window { Tawk_API?: Tawk; Tawk_LoadStart?: Date }
}

function session(key: string, value?: string) {
  try {
    if (value !== undefined) sessionStorage.setItem('lorvix-lily-' + key, value)
    return sessionStorage.getItem('lorvix-lily-' + key)
  } catch { return null }
}

export default function Lily() {
  const [online, setOnline] = useState(false)
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const [unread, setUnread] = useState(0)
  const [welcome, setWelcome] = useState('')
  const dock = useRef<HTMLDivElement>(null)
  const avatar = useRef<HTMLAnchorElement>(null)
  const launch = useRef<() => void>()
  const dismissed = useRef(false)

  function dismiss() {
    dismissed.current = true
    session('greeted', '1')
    setWelcome('')
  }

  useEffect(() => {
    const panel = document.querySelector('.analytics-choice')
    const resize = new ResizeObserver(([entry]) => {
      dock.current?.style.setProperty('--choice-height', entry.target.clientHeight + 'px')
    })
    if (panel) resize.observe(panel)
    const observer = new MutationObserver(() => {
      resize.disconnect()
      const choice = document.querySelector('.analytics-choice')
      if (choice) resize.observe(choice)
    })
    if (dock.current?.parentElement) observer.observe(dock.current.parentElement, { childList:true })
    return () => { observer.disconnect(); resize.disconnect() }
  }, [])

  useEffect(() => {
    const api: Tawk = window.Tawk_API ||= {}
    let ready = false
    let active = false
    let waiting = false
    let seen = session('greeted') === '1'
    let messages = Number(session('unread')) || 0
    let opening: number
    setUnread(messages)
    function count(n: number) {
      messages = n
      setUnread(n)
      session('unread', String(n))
    }
    function offer(text: string) {
      if (seen || dismissed.current || active || waiting || messages || api.isChatOngoing?.() ||
          document.hidden || document.querySelector('form:focus-within, .mobile-menu[open], dialog[open]')) return
      seen = true
      session('greeted', '1')
      setWelcome(text)
    }
    const greet = window.setTimeout(() => offer(greeting), 10000)
    function restore() {
      if (!active) return
      active = false
      setOpen(false)
      requestAnimationFrame(() => avatar.current?.focus({preventScroll:true}))
    }
    function fail() {
      clearTimeout(timeout)
      clearTimeout(opening)
      waiting = false
      setBusy(false)
      setOnline(false)
      setFailed(true)
      setWelcome('')
      clearTimeout(greet)
      api.hideWidget?.()
      restore()
    }
    const timeout = window.setTimeout(fail, 15000)
    function maximize() {
      if (active || waiting) return
      waiting = true
      setBusy(true)
      dismiss()
      if (!ready) return
      opening = window.setTimeout(fail, 5000)
      try {
        api.showWidget?.()
        api.maximize?.()
      } catch { fail() }
    }
    launch.current = maximize
    function maximized() {
      clearTimeout(opening)
      clearTimeout(timeout)
      active = true
      waiting = false
      setOpen(true)
      setBusy(false)
      count(0)
      dismiss()
    }
    function update(status: string) { setOnline(status === 'online') }
    function loaded() {
      clearTimeout(timeout)
      ready = true
      setFailed(false)
      update(api.getStatus?.() || '')
      if (api.isChatMaximized?.() && api.isChatOngoing?.()) {
        maximized()
        return
      }
      api.hideWidget?.()
      if (waiting) {
        waiting = false
        maximize()
      }
    }
    // Install handlers before adding the embed so the native launcher never paints first.
    const callbacks: Tawk = {
      onBeforeLoad: () => { if (!api.isChatMaximized?.()) api.hideWidget?.() },
      onLoad: loaded,
      onStatusChange: update,
      onChatMaximized: maximized,
      onChatMinimized: () => { api.hideWidget?.(); restore() },
      onChatHidden: restore,
      onChatMessageAgent: () => {
        dismiss()
        if (!active) count(messages + 1)
      },
      onChatMessageSystem: message => {
        if (typeof message === 'string' && message.trim()) offer(message)
      },
    }
    Object.assign(api, callbacks)
    const existing = document.querySelector<HTMLScriptElement>('script[src="' + embed + '"]')
    const script = existing || document.createElement('script')
    script.addEventListener('error', fail)
    if (!existing) {
      window.Tawk_LoadStart = new Date()
      script.async = true
      script.crossOrigin = 'anonymous'
      script.src = embed
      document.head.appendChild(script)
    } else if (api.getStatus) loaded()
    return () => {
      clearTimeout(timeout)
      clearTimeout(opening)
      clearTimeout(greet)
      script.removeEventListener('error', fail)
      for (const key of Object.keys(callbacks) as (keyof Tawk)[]) {
        if (api[key] === callbacks[key]) delete api[key]
      }
      launch.current = undefined
    }
  }, [])

  const label = failed ? 'Open Lily in a new tab' : busy ? 'Connecting to Lily' : 'Chat with Lily'
  const activate = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (failed || event.ctrlKey || event.metaKey || !launch.current) return
    event.preventDefault()
    launch.current()
  }
  return (
    <>
      <div ref={dock} className="lily-dock" hidden={open} data-clarity-mask="true">
        {welcome && !failed && (
          <aside className="lily-welcome" aria-label="Welcome from Lily">
            <a href="/contact" onClick={activate}>{welcome}</a>
            <button type="button" aria-label="Dismiss greeting" onClick={dismiss}>×</button>
          </aside>
        )}
        <a ref={avatar} data-live-chat="" className="lily-avatar" aria-busy={busy}
          href={failed ? 'https://tawk.to/chat/' + widget : '/contact'}
          target={failed ? '_blank' : undefined} rel="noopener noreferrer"
          onClick={activate} aria-label={label + (online ? ', online' : '') + (unread ? ', ' + unread + ' unread' : '')}>
          <img src="/lily.svg" width="60" height="60" alt="" decoding="async" />
          {online && !failed && <span className="lily-online" aria-hidden="true" />}
          {unread > 0 && <span className="lily-count" aria-live="polite">{unread}</span>}
        </a>
      </div>
      <div className="text-center text-sm pb-4 underline">
        <a href="/contact" onClick={activate}>{failed ? 'Chat unavailable — contact us' : 'Open live chat'}</a>
      </div>
    </>
  )
}
