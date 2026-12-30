import SEOHead from '@/components/SEOHead'
import { origin, provider } from '@/lib/structuredData'
import { projects, studyPath } from '@/lib/projects'
import { similar, track } from '@/lib/measurement'

const url = origin + '/case-studies'
const details: Record<string, { title: string; constraint: string; walkthrough: string }> = {
  nanotechpvd: {
    title: 'Choosing a coating by application',
    constraint: 'An engineer may know the tool and the material being cut before they know the coating name. A list of coating names alone would make that buyer guess.',
    walkthrough: 'Follow the cutting tool, die or mould application closest to your job. Review the coating information, then take your tool and operating requirements to the team through the quote route.',
  },
  spectrumcuttingtools: {
    title: 'Separating standard parts from custom work',
    constraint: 'A repeat buyer may know the product family. A buyer with a drawing needs to check manufacturing capability first. Both need a clear starting point.',
    walkthrough: 'Browse the standard range for a familiar tool. For a part that needs a different geometry, review manufacturing services and use the quote or phone option to discuss the specification.',
  },
  dhanalakshmienterprises: {
    title: 'Distinguishing edge restoration from surface treatment',
    constraint: 'A worn cutting edge and a coating requirement can occur on the same job. Buyers need to distinguish the two operations before deciding what to ask about.',
    walkthrough: 'Open Explore Services, compare regrinding with coating and check the relevant tool category. Request Quotation and WhatsApp give buyers two ways to describe a job.',
  },
  pixelframes: {
    title: 'Helping shoppers choose a print format',
    constraint: 'A framed print, acrylic panel and album can all use the same photograph. The first decision is how the customer wants to display it.',
    walkthrough: 'Start with a format, open a product and compare the available choices before ordering. The product page gives the shopper a specific item to reference if they need help.',
  },
}

const studies = projects.map(project => {
  const id = project.domain.split('.')[0]
  return { ...project, id, ...details[id] }
})

export default function CaseStudies() {
  return (
    <main>
      <SEOHead
        title="Industrial & Ecommerce Website Case Studies | Lorvix"
        description="Explore four Lorvix projects covering PVD coatings, cutting tools, regrinding and photo prints. See how visitors compare options and request quotes."
        canonical={url}
        schema={[
          {'@type':'CollectionPage','@id':url+'#page',mainEntity:{'@type':'ItemList',itemListElement:studies.map((item,i)=>({'@type':'ListItem',position:i+1,url:origin+studyPath(item.id)}))}},
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
            { '@type': 'ListItem', position: 2, name: 'Case studies', item: url },
          ] },
          ...studies.map(item => ({
            '@type': 'CreativeWork', '@id': origin + studyPath(item.id) + '#work', name: item.name + ' — ' + item.title,
            description: item.build, creator: provider, image: origin + '/' + item.id + '.webp',
            about: { '@type': 'WebSite', name: item.name, url: 'https://' + item.domain + '/' },
          })),
        ]}
      />
      <div className="wrap studies">
        <nav aria-label="Breadcrumb"><a className="text-link" href="/">Home</a> / Case studies</nav>
        <h1>How buyers find the right product or service</h1>
        <p>Four websites built by Lorvix Solutions, from selecting a coating for a cutting tool to choosing a way to display a photograph.</p>
        <nav aria-label="Choose a case study" className="flex flex-wrap gap-4 my-8">
          {studies.map(item => <a key={item.id} className="text-link" href={studyPath(item.id)}>{item.name}</a>)}
        </nav>
        {studies.map((item, i) => (
          <article key={item.id} id={item.id} data-study={item.id} className="split">
            <div>
              <p className="font-semibold mb-3">{item.sector}</p>
              <h2>{item.name}</h2>
              <h3>{item.title}</h3>
              <p>{item.constraint}</p>
              <h3>What we built</h3>
              <p>{item.build}</p>
              <p><a className="text-link" href={studyPath(item.id)}>Read the {item.name} case study</a></p>
              <a className="text-link" href={'https://' + item.domain + '/'}
                target="_blank" rel="noopener noreferrer" onClick={() => track('portfolio_site_click')}>
                Visit {item.name}
              </a>
              <p className="mt-5"><a className="text-link" href={similar(item.domain)}>Request a similar project</a></p>
            </div>
            <figure>
              <img src={'/' + item.id + '.webp'} alt={item.name + ' website — ' + item.sector}
                srcSet={'/' + item.id + '-720.webp 720w, /' + item.id + '.webp 1440w'}
                sizes="(max-width: 850px) 90vw, 540px" loading={i ? 'lazy' : 'eager'} width="1440" height="900" />
              <figcaption className="mt-4">
                {item.id === 'pixelframes' ?
                  <a className="text-link" href="/shopify-development">Plan an online store</a> :
                  <a className="text-link" href="/manufacturing-website-design">Explore industrial website design</a>}
              </figcaption>
            </figure>
          </article>
        ))}
        <div className="py-10">
          <h2>What should a customer be able to do on your site?</h2>
          <a className="action" href="/contact#project-form">Discuss your project</a>
        </div>
      </div>
    </main>
  )
}

const decisions:Record<string,[string,string,string]> = {
  nanotechpvd:[
    'A procurement officer might ask for a specific coating. A production engineer may start with the tool that is wearing out. We gave these visitors separate starting points through the coating range and the industries served.',
    'Consider a die-casting tool. The engineer can begin with the application, review the coating options and tell the team about operating conditions. A product name alone would leave out the material and failure mode that matter to the discussion.',
    'The desktop page pairs a prominent coating introduction with an enquiry action. On a phone, a buyer can use the coating navigation or go straight to the quote route while standing beside a machine.',
  ],
  spectrumcuttingtools:[
    'A repeat buyer and a production manager commissioning a special tool use different language. The site distinguishes the product range from custom manufacturing services so each can find the right conversation.',
    'A buyer sourcing a familiar cutter can check the product family first. If the geometry differs, the manufacturing information and call option give them a way to ask about feasibility before committing to an order.',
    'The desktop view makes the product and service paths visible together. On a phone the product action and telephone route let buyers move from a category to a conversation in a few taps.',
  ],
  dhanalakshmienterprises:[
    'A customer may describe the symptom as poor cutting performance. The workshop needs to know whether the edge needs attention, the surface requires treatment or the tool needs replacing. We organised the services around those decisions.',
    'A purchaser can investigate precision regrinding, read about PVD coating and then discuss both operations in one enquiry. Separating the processes also helps someone who already has an approved coating specification.',
    'The desktop layout introduces the two main processes together. On a phone the visitor can open the services section and use a quotation or messaging option with the tool details at hand.',
  ],
  pixelframes:[
    'One photograph can become a wall print, a framed gift or part of an album. We made the display format a starting point so shoppers can narrow their choices before considering an individual product.',
    'A customer choosing a gift can compare framed and acrylic formats, open a particular design and use that item as the reference when asking for help. Best sellers offer another entry for visitors unfamiliar with the range.',
    'The desktop shop presents several formats together. On a phone the category images give each option a recognisable visual cue. This is an e-commerce design example. We make no platform attribution.',
  ],
}
export function ProjectStudy({id}:{id:string}){
  const item=studies.find(x=>x.id===id)!
  const canonical=origin+studyPath(id)
  const [structure,example,mobile]=decisions[id]
  const service=id==='pixelframes' ? '/shopify-development' : '/manufacturing-website-design'
  const description=item.build
  return <main className="wrap studies">
    <SEOHead title={item.name+' Website Case Study | Lorvix'} description={description} canonical={canonical}
      schema={[{'@type':'CreativeWork','@id':canonical+'#work',name:item.name+' — '+item.title,creator:provider,description,image:origin+'/'+id+'.webp',url:canonical,mainEntityOfPage:{'@id':canonical+'#page'},about:{'@type':'WebSite',name:item.name,url:'https://'+item.domain+'/'}},
        {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Case studies','/case-studies'],[item.name,studyPath(id)]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))}]}/>
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/case-studies">Case studies</a> / {item.name}</nav>
    <article data-study={id} id={id}>
      <p className="mt-8">{item.sector}</p><h1>{item.name}</h1>
      <div className="split py-10">
        <div><h2>{item.title}</h2><p>{item.constraint}</p>
          <h3>What we built</h3><p>{item.build}</p><p>{structure}</p>
          <a className="action" href={similar(item.domain)}>Request a similar project</a>
        </div>
        <figure><img src={'/'+id+'.webp'} srcSet={'/'+id+'-720.webp 720w, /'+id+'.webp 1440w'} sizes="(max-width:850px) 90vw, 560px" width="1440" height="900" alt={item.name+' desktop homepage showing '+item.sector}/>
          <figcaption><a className="text-link" href={'https://'+item.domain+'/'} target="_blank" rel="noopener noreferrer" onClick={()=>track('portfolio_site_click')}>Visit {item.name}</a></figcaption></figure>
      </div>
      <div className="split py-10"><div>
        <h2>How a buyer uses the site</h2><p>{example}</p><p>{item.walkthrough}</p>
        <h3>From desktop to phone</h3><p>{mobile}</p><p>{item.outcome}</p>
        <a className="text-link" href={service}>{id==='pixelframes'?'Plan an online store':'Explore manufacturing website design'}</a>
      </div><img className="case-phone" loading="lazy" width="585" height="1200" src={'/'+id+'-phone.webp'} alt={item.name+' mobile layout and navigation'}/></div>
    </article>
    <nav aria-label="Other projects" className="flex flex-wrap gap-5 py-8">{studies.filter(x=>x.id!==id).map(x=><a className="text-link" key={x.id} href={studyPath(x.id)}>{x.name}</a>)}</nav>
  </main>
}
