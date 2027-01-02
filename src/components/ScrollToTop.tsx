import { enableScrolling, resetScroll, revealOnScroll } from '@/lib/scroll'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(enableScrolling, [])
  useEffect(revealOnScroll, [pathname])
  useEffect(() => {
    resetScroll()
    if (hash) {
      const id = hash === '#quote' && matchMedia('(max-width:850px)').matches ? 'enquiry' : hash.slice(1)
      const target = document.getElementById(id)
      if (target instanceof HTMLDetailsElement) {
        target.open = true
        target.querySelector('input')?.focus({ preventScroll: true })
      }
      target?.scrollIntoView()
    }
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}
