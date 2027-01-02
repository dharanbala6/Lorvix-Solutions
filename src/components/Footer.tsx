import { serviceLinks } from '@/lib/navigation'
const groups = {
  Services:serviceLinks,
  Company:[['Case studies','/case-studies'],['How we work','/#process'],['About Lorvix','/#about'],['Insights','/insights'],['Contact','/contact'],['Editorial policy','/authors/lorvix-solutions']],
  Resources:[['Manufacturing website guide','/insights/manufacturing-website-guide'],['Website costs','/insights/business-website-development-cost'],['ERP comparison','/insights/custom-erp-vs-ready-made-erp'],['Redesign checklist','/insights/website-redesign-checklist'],['Quote checklist','/insights/website-quote-checklist']],
  Legal:[['Privacy policy','/privacy-policy']],
}
export default function Footer(){
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-columns">{Object.entries(groups).map(([title,links])=>
      <nav key={title} aria-label={'Footer '+title}><strong>{title}</strong>
        {links.map(([name,url])=><a key={url} href={url}>{name}</a>)}
      </nav>)}</div>
    <div className="mt-8 flex justify-between flex-wrap gap-4"><span>© {Math.max(2027, new Date().getFullYear())} Lorvix Solutions · Chennai, India</span><a href="#top">Back to top</a></div>
  </div></footer>
}
