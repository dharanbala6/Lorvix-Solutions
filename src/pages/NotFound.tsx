import { useLocation } from 'react-router-dom'
import SEOHead from '@/components/SEOHead'
import { origin } from '@/lib/structuredData'

export default function NotFound() {
  const { pathname } = useLocation()
  return (
    <main className="wrap block-space">
      <SEOHead
        title="Page not found | Lorvix Solutions"
        description="This page is unavailable. Explore Lorvix Solutions services and client work."
        canonical={origin + pathname}
        noIndex
      />
      <h1>Page not found</h1>
      <p className="my-6">This page has moved or is no longer available.</p>
      <a className="action" href="/">
        Return to the homepage
      </a>
    </main>
  )
}
