import { chat, enquiryTarget } from '@/lib/measurement'
import { pages } from './sitePages'
import { MessageCircle } from 'lucide-react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NotFound from './pages/NotFound'
import ScrollToTop from '@/components/ScrollToTop'
import Lily from '@/components/Lily'
import AnalyticsConsent from '@/components/AnalyticsConsent'


function QuickContact() {
  const { pathname } = useLocation()
  const quote = enquiryTarget(pathname)
  return (
    <nav className="mobile-enquiry" aria-label="Quick contact">
      <a href={quote}>Get Quote</a>
      <a href={chat(pathname)}>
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
        {pages.map(({ path, element }) => <Route key={path} path={path} element={element} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <QuickContact />
      <AnalyticsConsent />
      <Lily />
    </div>
  )
}
