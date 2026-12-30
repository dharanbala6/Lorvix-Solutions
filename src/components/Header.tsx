import { serviceLinks } from '@/lib/navigation'
import { enquiryTarget } from '@/lib/measurement'
import { Menu } from 'lucide-react'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'

function ServiceMenu(){
  return <details className="service-menu" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false}}
    onKeyDown={e=>{if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}}>
    <summary>Services</summary>
    <div>{serviceLinks.map(([name,url])=><a href={url} key={url}>{name}</a>)}</div>
  </details>
}

export default function Header() {
  const { pathname } = useLocation()
  const menu = useRef<HTMLDetailsElement>(null)
  const home = pathname === '/' ? '' : '/'
  const target = enquiryTarget(pathname)
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <a href={home || '#top'} className="wordmark">
          <img src="/logo.png" srcSet="/logo-96.png 96w, /logo.png 226w" sizes="36px" alt="" width="36" height="44" />
          Lorvix Solutions
        </a>
        <nav aria-label="Main navigation" className="hidden lg:flex gap-5">

          <ServiceMenu />
          <a href="/case-studies">Case Studies</a>
          <a href="/#process">How We Work</a>
          <a href="/insights">Insights</a>
          <a href="/contact">Contact</a>
        </nav>
        <a className="action" href={target}>
          <span className="hidden sm:inline">Get a Quote</span><span className="sm:hidden">Enquire</span>
        </a>
        <details ref={menu} className="lg:hidden mobile-menu"
          onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false }}
          onKeyDown={e => {
            if (e.key === 'Escape') {
              e.currentTarget.open = false
              e.currentTarget.querySelector('summary')?.focus()
            }
          }}>
          <summary aria-label="Navigation menu"><Menu size={23} aria-hidden /></summary>
          <nav aria-label="Mobile navigation" onClick={() => { if (menu.current) menu.current.open = false }}>
            <a href="/manufacturing-website-design">Manufacturing websites</a>
            <a href="/#services">All services</a>
            <a href="/case-studies">Case studies</a>
            <a href={home + '#process'}>How we work</a>
            <a href="/insights">Insights</a>
            <a href="/contact">Contact</a>
          </nav>
        </details>
      </div>
    </header>
  )
}
