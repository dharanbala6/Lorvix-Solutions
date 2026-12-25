import { useLocation } from 'react-router-dom'

export default function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/' ? '' : '/'
  const target = pathname === '/contact' ? '#project-form' : home + '#quote'
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <a href={home || '#top'} className="wordmark">
          <img src="/logo.png" alt="" width="36" height="44" />
          Lorvix Solutions
        </a>
        <nav aria-label="Main navigation" className="hidden md:flex gap-8">
          <a href={home + '#work'}>Work</a>
          <a href={home + '#services'}>Services</a>
          <a href={home + '#process'}>Process</a>
        </nav>
        <a className="action" href={target}>
          Send an enquiry
        </a>
      </div>
    </header>
  )
}
