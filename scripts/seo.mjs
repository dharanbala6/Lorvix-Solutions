import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {articles} from './editorial.mjs'
const read = path=>readFileSync('dist/'+path,'utf8')
const root='https://lorvixsolutions.in'
const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const pages=new Map(), titles=new Set(), descriptions=new Set(), inbound=new Map()
assert(urls.length>0 && urls.length===new Set(urls).size)
const robots=read('robots.txt')
assert(robots.split(/\r?\n/).includes('Sitemap: '+root+'/sitemap.xml'))
assert(/^Allow:\s*\/\s*$/m.test(robots) && !/^Disallow:\s*\/\s*$/m.test(robots))
const faqOwners = new Map()
for(const url of urls){
  const path=new URL(url).pathname
  assert.equal(url,root+path)
  const html=read((path.slice(1).replaceAll('/','--')||'index')+'.html')
  pages.set(path,html)
  inbound.set(path,new Set())
  if(process.argv.includes('--links'))continue
  const title=html.match(/<title[^>]*>(.*?)<\/title>/)?.[1]
  const desc=html.match(/name="description" content="(.*?)"/)?.[1]
  assert(title && !titles.has(title) && desc && !descriptions.has(desc),url)
  titles.add(title);descriptions.add(desc)
  assert.equal(html.match(/<h1\b/g)?.length,1,url)
  assert.equal(html.match(/rel="canonical"/g)?.length,1,url)
  assert(html.includes('rel="canonical" href="'+url+'"') && html.includes('property="og:url" content="'+url+'"'),url)
  assert(html.includes('name="robots" content="index, follow') && !html.includes('content="noindex') && html.includes('lang="en"'),url)
  for(const name of ['og:image','og:title','og:description','twitter:card','twitter:image'])assert(html.includes('"'+name+'"'),url)
  const blocks=[...html.split('</head>')[0].matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs)]
  const schemas=blocks.map(block=>JSON.parse(block[1]))
  const graph=schemas.find(schema=>schema['@graph'])['@graph']
  assert(!graph.some(node=>node['@type']==='FAQPage'),url)
  const faqs=schemas.filter(schema=>schema['@type']==='FAQPage')
  const section=html.match(/<div id="faq" class="buyer-faq">(.*?)<\/div>/s)?.[1]
  assert.equal(faqs.length,section ? 1 : 0,url)
  if(path==='/')assert(section,url)
  if(section){
    assert.equal(faqs[0]['@context'],'https://schema.org',url)
    const rows=[...section.matchAll(/<details([^>]*)><summary><h3>(.*?)<\/h3><\/summary><p>(.*?)<\/p><\/details>/gs)]
    const entries=faqs[0].mainEntity
    if(path==='/web-development'){
      assert(!/\bERP\b/i.test([title,desc,JSON.stringify(entries)].join(' ')), 'Keep ERP topics on the ERP service page')
      assert(!html.includes('From order to invoice'), 'Use a web application example')
    }
    if(path==='/custom-erp-development')assert(entries.every(q=>/\bERP\b/i.test(q.name)),url)
    assert.equal(rows.length,entries.length,url)
    assert(rows.length>0,url)
    if(path==='/')assert.equal(rows.length,7)
    const text=value=>value.replace(/<[^>]+>/g,'').replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&')
    rows.forEach(([,attrs,heading,answer],i)=>{
      assert.equal(/\bopen\b/.test(attrs),i===0,url)
      const question=text(heading).trim().toLowerCase().replace(/\s+/g,' ')
      assert(!faqOwners.has(question), 'Duplicate FAQ on '+url+' and '+faqOwners.get(question)+': '+question)
      faqOwners.set(question,url)
      const words=text(answer).trim().split(/\s+/).length
      assert(words>=45 && words<=55,url+' '+text(heading)+' '+words)
      assert.deepEqual(entries[i],{'@type':'Question',name:text(heading),acceptedAnswer:{'@type':'Answer',text:text(answer)}},url)
    })
  }
  assert.equal(graph.filter(n=>n['@type']==='Organization'&&n['@id']===root).length,1)
  assert(graph.some(n=>n['@id']===url+'#page'))
  if(path.startsWith('/insights/'))assert(graph.some(n=>n['@type']==='BlogPosting'&&n.author['@id']===root))
  for(const [tag] of html.matchAll(/<img\b[^>]*>/g)){
    assert(['width','height','alt'].every(k=>tag.includes(k+'="')),tag)
    const src=tag.match(/ src="([^"]+)"/)?.[1]
    assert(src && existsSync('dist'+src),src)
  }
}
if(process.argv.includes('--links')){
  for(const [path,html] of pages){
    if(!/^\/(insights|case-studies)\//.test(path))continue
    const main=html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1]
    assert(main,path)
    for(const [,href,content] of main.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>(.*?)<\/a>/gs)){
      const u=new URL(href,root+path)
      // Keep in-page navigation, client examples and related editorial links distinct.
      if(u.origin!==root || href.startsWith('#') || /^\/(insights|case-studies)\//.test(u.pathname))continue
      const label=content.replace(/<[^>]+>/g,' ').trim()
      const target=/\bERP\b/i.test(label) ? '/custom-erp-development'
        : /\b(industrial|manufactur\w*)\b/i.test(label) ? '/manufacturing-website-design' : null
      if(target)assert.equal(u.href,root+target,path+' → '+label)
    }
  }
  for(const [path,html] of pages)for(const [,href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]*)"/g)){
    const u=new URL(href.replaceAll('&amp;','&'),root+path)
    if(u.origin!==root || u.pathname==='/rss.xml')continue
    const target=pages.get(u.pathname)
    assert(target && (!u.hash || target.includes('id="'+u.hash.slice(1)+'"')),path+' → '+href)
    if(u.pathname!==path)inbound.get(u.pathname).add(path)
  }
  for(const [path,refs] of inbound)assert(refs.size>=2,path)
}
for(const a of articles())assert(pages.has('/insights/'+a.slug)&&read('rss.xml').includes('<link>'+a.url+'</link>'))
assert(read('404.html').includes('noindex'))
console.log('Passed',pages.size,process.argv.includes('--links')?'linked routes':'pages with unique metadata')
