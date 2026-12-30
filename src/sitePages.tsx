import articles from 'virtual:insights'
import Insights, { Article, Author } from './pages/Insights'
import Home from './pages/Home'
import ServicePage from './pages/ServicePage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Contact from './pages/Contact'
import { studyPath, studySlugs } from './lib/projects'
import CaseStudies, { ProjectStudy } from './pages/CaseStudies'

// Dates are editorial revision dates. A rebuild alone does not change them.
export const pages = [
  ...Object.keys(studySlugs).map(id=>({path:studyPath(id),modified:'2026-12-30',element:<ProjectStudy id={id}/>})),
  ...(['manufacturing-website-design','custom-erp-development'] as const).map(slug=>({path:'/'+slug,modified:'2026-12-30',element:<ServicePage slug={slug}/>})),
  ...articles.map(guide => ({path: '/insights/' + guide.slug, modified: guide.modified, element: <Article guide={guide} />})),
  { path: '/authors/lorvix-solutions', modified: '2026-12-30', element: <Author /> },
  { path: '/', modified: '2026-12-30', element: <Home /> },
  { path: '/small-business-website-development', modified: '2026-12-30', element: <ServicePage slug="small-business-website-development" /> },
  { path: '/business-website-development', modified: '2026-12-30', element: <ServicePage slug="business-website-development" /> },
  { path: '/website-design-agency', modified: '2026-12-30', element: <ServicePage slug="website-design-agency" /> },
  { path: '/web-development', modified: '2026-12-30', element: <ServicePage slug="web-development" /> },
  { path: '/shopify-development', modified: '2026-12-30', element: <ServicePage slug="shopify-development" /> },
  { path: '/case-studies', modified: '2026-12-30', element: <CaseStudies /> },
  { path: '/insights', modified: articles.map(a => a.modified).sort().reverse()[0] || '2026-12-30', element: <Insights /> },
  { path: '/contact', modified: '2026-12-30', element: <Contact /> },
  { path: '/privacy-policy', modified: '2026-12-30', element: <PrivacyPolicy /> },
]
