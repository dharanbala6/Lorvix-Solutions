import { Rss } from 'lucide-react'
import { useState } from 'react'
import articles, { type Guide } from 'virtual:insights'
import SEOHead from '@/components/SEOHead'
import { origin, provider } from '@/lib/structuredData'
import { chat, enquiryTarget, services, track } from '@/lib/measurement'
import './Insights.css'

const authorPath = '/authors/lorvix-solutions'
const hub = origin + '/insights'
const googleFavoritesEnabled = false
const path = (a: Guide) => '/insights/' + a.slug
const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'})
const feedUrl = origin + '/rss.xml'
function Follow() {
  const [message, setMessage] = useState('')
  async function copyFeed() {
    try {
      await navigator.clipboard.writeText(feedUrl)
      setMessage('Feed link copied.')
      track('rss_feed_click')
    } catch {
      setMessage('Select the feed address and copy it manually.')
    }
  }
  return <div className="my-5">
    <details className="feed-options" onToggle={() => setMessage('')}>
      <summary><Rss size={17} aria-hidden />Subscribe via RSS</summary>
      <div className="feed-panel">
        <p>Get new guides in your RSS reader. Copy this link, then paste it into your reader’s “Add feed” field.</p>
        <div className="feed-row">
          <input readOnly aria-label="Lorvix Insights RSS feed address" value={feedUrl} onFocus={e=>e.target.select()} />
          <button type="button" onClick={copyFeed}>Copy feed link</button>
        </div>
        <span role="status">{message}</span>
        <a href="/rss.xml" target="_blank" rel="noopener noreferrer">View XML feed</a>
      </div>
    </details>
    {googleFavoritesEnabled && <a href="https://www.google.com/preferences/favorites?q=lorvixsolutions.in">Add to Google Favorites</a>}
  </div>
}
function Byline({a}: {a:Guide}) {
  return <p className="byline"><a href={authorPath}>{a.author}</a> · <time dateTime={a.published}>{date(a.published)}</time> · {a.minutes} min read
    {a.modified !== a.published && <> · Updated <time dateTime={a.modified}>{date(a.modified)}</time></>}</p>
}
function Cover({a, priority=false}: {a:Guide;priority?:boolean}) {
  return <img src={a.cover} alt={a.alt}
    srcSet={a.thumbnail ? a.thumbnail + ' 600w, ' + (a.medium ? a.medium + ' 800w, ' : '') + a.cover + ' 1200w' : undefined}
    sizes={priority ? '(max-width: 850px) 90vw, 760px' : '(max-width: 740px) 90vw, (max-width: 980px) 44vw, 400px'} width={1200} height={630} fetchPriority={priority?'high':'auto'} loading={priority?'eager':'lazy'} />
}
function Card({a,featured=false}: {a:Guide;featured?:boolean}) {
  return <article className={featured?'featured':'story'}>
    <Cover a={a} priority={featured}/>
    <div><p className="section-label">{featured && 'Featured guide · '}{a.category}</p>
      <h3><a href={path(a)}>{a.title}</a></h3><p>{a.excerpt}</p><Byline a={a}/></div>
  </article>
}
function crumbs(title?:string,url?:string) {
  const links = [['Home',origin+'/'],['Insights',hub]]
  if (title && url) links.push([title,url])
  return {'@type':'BreadcrumbList', itemListElement:links.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
}
export default function Insights() {
  const [category,setCategory] = useState('All')
  const [search,setSearch] = useState('')
  const featured = articles.find(a=>a.slug==='manufacturing-website-guide')
  const ordered = featured ? [featured,...articles.filter(a=>a!==featured)] : articles
  const [first,...rest] = ordered.filter(a => (category==='All'||category===a.category) &&
    [a.title,a.excerpt,...a.tags].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  const description='Explore practical Lorvix guides to website costs, developer hiring, industrial websites, Shopify, redesigns and ERP software.'
  return <main className="wrap journal">
    <SEOHead title="Lorvix Insights | Website, Shopify and ERP Guides" canonical={hub} description={description}
      schema={[crumbs(),{'@type':'CollectionPage',mainEntity:{'@id':hub+'#blog'}},{'@type':'Blog','@id':hub+'#blog',url:hub,name:'Lorvix Insights',description,publisher:provider,
        blogPost:articles.map(a=>({'@id':a.url+'#post','@type':'BlogPosting',headline:a.title,url:a.url}))}]}/>
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / Insights</nav>
    <h1>Lorvix Insights</h1>
    <p>Plan an industrial website, prepare a request for quotation or compare software for your business.</p>
    <Follow/>
    <div className="filters" aria-label="Filter articles" role="group">
      {['All',...new Set(articles.map(a=>a.category))].map(c=>
        <button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}
      <input type="search" placeholder="Search guides" aria-label="Search guides" value={search} onChange={e=>setSearch(e.target.value)}/>
    </div>
    <p className="sr-only" role="status">{first?rest.length+1:0} guides</p>
    {!first ? <p>No guides match. <button onClick={()=>{setCategory('All');setSearch('')}}>Show all guides</button></p> :
      <><h2 className="sr-only">Featured guide</h2><Card a={first} featured/>
      {rest.length>0 && <><h2>Latest guides</h2><div className="stories">{rest.map(a=><Card a={a} key={a.slug}/>)}</div></>}</>}
    <p className="mt-10"><a href="/contact#brief-builder">Prepare a project brief</a></p>
  </main>
}
function Share({a}:{a:Guide}) {
  const [note,setNote]=useState('')
  async function share(){
    try {
      if(navigator.share) await navigator.share({title:a.title,url:a.url})
      else { await navigator.clipboard.writeText(a.url);setNote('Link copied') }
      track('article_share')
    } catch(error) {
      if(!(error instanceof Error && error.name==='AbortError')) setNote(a.url)
    }
  }
  return <div className="my-5"><button onClick={share}>Share this guide</button> <span role="status">{note}</span></div>
}
export function Article({guide:a}:{guide:Guide}) {
  const target = enquiryTarget(path(a))
  const body = a.html ?? (typeof document !== 'undefined' ? document.getElementById('article-body')?.innerHTML : '')
  return <main className="wrap journal">
    <SEOHead title={a.seoTitle} description={a.description} canonical={a.url} ogImage={origin+a.cover} ogImageAlt={a.alt}
      schema={[crumbs(a.title,a.url),{'@type':'BlogPosting','@id':a.url+'#post',url:a.url,headline:a.title,
        description:a.description,articleSection:a.category,keywords:a.tags,inLanguage:'en',author:provider,publisher:provider,
        image:origin+a.cover,datePublished:a.published,dateModified:a.modified,isPartOf:{'@id':hub+'#blog'},
        mainEntityOfPage:{'@id':a.url+'#page'}}]}/>
    <article className="reading">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/insights">Insights</a> / {a.category}</nav>
      <h1>{a.title}</h1><p>{a.excerpt}</p><Byline a={a}/><Cover a={a} priority/>
      <nav className="contents" aria-label="On this page"><strong>In this guide</strong>
        {a.toc.map(t=><a key={t.id} href={'#'+t.id}>{t.text}</a>)}</nav>
      <div id="article-body" dangerouslySetInnerHTML={{__html:body || ''}}/>
      {a.sources.length>0 && <section><h2>Sources</h2><ul>{a.sources.map(([name,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}</ul></section>}
      <Checklist key={a.slug} slug={a.slug}/>
      <Share a={a}/><Follow/>
      <aside className="next-step"><h2>Plan your project</h2>
        {a.services.map(s=><p key={s}><a href={'/'+s}>{services.get(s)}</a></p>)}
        <p><a href="/case-studies">See client projects</a></p>
        <div className="flex gap-5 flex-wrap items-center mt-5">
          <a className="action" href={a.slug==='website-quote-checklist'?target.replace('#project-form','#brief-builder'):target}>
            {a.slug==='website-quote-checklist'?'Prepare a project brief':'Request a free quote'}</a>
          <a href={chat(path(a))}>Discuss on WhatsApp</a>
        </div>
      </aside>
    </article>
    <h2>Related guides</h2>
    <div className="stories">{a.related.map(s=><Card key={s} a={articles.find(item=>item.slug===s)!}/>)}</div>
  </main>
}
export function Author(){
  return <main className="wrap journal"><section className="reading">
    <SEOHead title="Lorvix Solutions | Editorial Team and Review Policy" canonical={origin+authorPath}
      description="Meet the studio behind Lorvix Insights, see the projects behind our guides and find out how to request a correction."
      schema={{'@type':'ProfilePage',mainEntity:provider,url:origin+authorPath}}/>
    <a href="/insights">Lorvix Insights</a><h1>Lorvix Solutions</h1>
    <p>We’re a manufacturing website and software development studio based in Chennai, Tamil Nadu, India. Our team writes for owners and operations managers who need to scope a project, compare suppliers and check the finished work.</p>
    <h2>Experience behind our guides</h2>
    <p>Our <a href="/case-studies">client work</a> includes application-led navigation for Nanotech PVD, product and manufacturing routes for Spectrum Cutting Tools, tooling services for Dhanalakshmi Enterprises and print selection for Pixel Frames.</p>
    <p>See how we organise <a href="/case-studies/nanotech-pvd">industrial coatings by application</a> and <a href="/case-studies/spectrum-cutting-tools">cutting tools by product family</a>. Our software work includes Lorvix Billing. We use illustrative order and invoicing examples to explain ERP decisions without publishing customer data.</p>
    <h2>How we review articles</h2>
    <p>We distinguish public client work from illustrative workflows. For platform features we check provider documentation. We identify material changes with an updated date. Lorvix offers the services discussed in these guides.</p>
    <p>To flag an error, email <a href="mailto:support@lorvixsolutions.in">support@lorvixsolutions.in</a> with the article and the passage to review.</p>
    <h2>Guides by Lorvix Solutions</h2><ul>{articles.map(a=><li key={a.slug}><a href={path(a)}>{a.title}</a></li>)}</ul>
  </section></main>
}

const templates:Record<string,string[]> = {
  'manufacturing-website-guide':['Manufacturing RFQ checklist','Company name','Buyer name','Contact details','Product or part number and revision','Material and grade','Quantity and units','Dimensions and tolerances','Technical requirements and inspection','Drawing available and secure transfer method','Required delivery date','Delivery location'],
  'website-quote-checklist':['Website project brief','Business and buyer','Customer task','Pages or product families','Source material and approvals','Required integrations','URLs to preserve','Launch essentials','Handover and support'],
  'business-website-development-cost':['Quotation comparison checklist','Scope and exclusions','Design and build','Content and imports','Domain and hosting','Apps and renewals','SEO and redirects','Testing and support','First-year total and currency'],
  'website-redesign-checklist':['Redesign checklist','Record the current customer journey','Export pages and downloads','Match each changed address','Test mobile navigation and forms','Check search and enquiries after launch'],
  'custom-erp-vs-ready-made-erp':['ERP demo scorecard','Order exception','Approval permissions','Inventory reconciliation','Export test','Training and maintenance','Three-year cost'],
}
function Checklist({slug}:{slug:string}){
  const [feedback,setFeedback]=useState('')
  if (!templates[slug]) return null
  const [title,...fields]=templates[slug]
  const content=fields.map(f=>f+': ').join('\n')
  return <section id="checklist"><h2>{title}</h2>
    <textarea className="w-full border rounded-lg p-4" readOnly aria-label={title} rows={fields.length+1} value={content} onFocus={e=>e.target.select()}/>
    <div className="flex flex-wrap gap-5 my-4">
      <button onClick={async()=>{try{await navigator.clipboard.writeText(content);setFeedback('Copied');track('checklist_copy')}catch{setFeedback('Select the text above and copy it manually.')}}}>Copy checklist</button>
      <button onClick={()=>window.print()}>Print guide</button><span role="status">{feedback}</span>
    </div>
  </section>
}
