import { MessageCircle } from 'lucide-react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ServicePage from './pages/ServicePage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import ScrollToTop from '@/components/ScrollToTop'
import AnalyticsConsent from '@/components/AnalyticsConsent'

function QuickContact() {
  const { pathname } = useLocation()
  const quote = pathname === '/' ? '#quote' : pathname === '/contact' ? '#project-form' : '/#quote'
  return (
    <nav className="mobile-enquiry" aria-label="Quick contact">
      <a href={quote}>Get Quote</a>
      <a href="https://wa.me/919884948383">
        <MessageCircle size={18} aria-hidden />
        WhatsApp
      </a>
    </nav>
  )
}

export default function App() {
  return (
    <div className="studio" id="top">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shopify-development" element={<ServicePage slug="shopify-development" />} />
        <Route path="/web-development" element={<ServicePage slug="web-development" />} />
        <Route path="/website-design-agency" element={<ServicePage slug="website-design-agency" />} />
        <Route
          path="/business-website-development"
          element={<ServicePage slug="business-website-development" />}
        />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <QuickContact />
      <AnalyticsConsent />
    </div>
  )
}
