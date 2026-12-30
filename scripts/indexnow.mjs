import { readFileSync, writeFileSync, renameSync, existsSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'

const host = 'lorvixsolutions.in'
const origin = 'https://' + host
const files = readdirSync('public').filter(name => /^[a-f0-9]{32}\.txt$/.test(name))
if (files.length !== 1) throw Error('Expected one public IndexNow verification file')
const key = files[0].slice(0,-4)
const keyLocation = origin + '/' + files[0]
const read = name => readFileSync(name,'utf8')
if (read('public/'+files[0]) !== key || read('dist/'+files[0]) !== key) throw Error('Rebuild with the IndexNow key')
const state = '.indexnow-state.json'
const prior = existsSync(state) ? JSON.parse(read(state)) : {}
const sitemap = read('dist/sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
if (!urls.includes(origin+'/') || urls.length!==new Set(urls).size) throw Error('Invalid sitemap')
function valid(url) {
  return typeof url==='string' && url.startsWith(origin+'/') && /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?)?$/.test(url.slice(origin.length))
}
function signature(html,url) {
  const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]
  if(!main || !html.includes('rel="canonical" href="'+url+'"') || html.includes('content="noindex')) throw Error('Unexpected content '+url)
  const meta=html.match(/<title[^>]*>.*?<\/title>|<meta[^>]*name="description"[^>]*>|<script[^>]*application\/ld\+json[^>]*>.*?<\/script>/gs)
  return createHash('sha256').update([main,...meta].join('').replace(/\s+/g,' ')).digest('hex')
}
const current={}
for (const url of urls) {
  if(!valid(url)) throw Error('Unexpected host or path')
  current[url]=signature(read('dist/'+(new URL(url).pathname.slice(1).replaceAll('/','--')||'index')+'.html'),url)
}
const changes=[...new Set([...urls,...Object.keys(prior)])].filter(u=>prior[u]!==current[u])
for(const url of changes) {
  if(!valid(url)) throw Error('Invalid state entry')
  console.log(!current[url]?'deleted':prior[url]?'updated':'new',url)
}
const submit=process.argv.includes('--submit')
console.log(submit?'Production mode':'Dry run',changes.length,'changes')
async function request(url,options={}) {
  for(let attempt=0;attempt<4;attempt++){
    try {
      const response=await fetch(url,{...options,redirect:'manual',signal:AbortSignal.timeout(20000)})
      if(response.status!==429 && response.status<500) return response
      const retry=response.headers.get('retry-after')
      if(retry && (!/^\d+$/.test(retry)||Number(retry)>60)) throw Error('Retry later')
      await delay(1000*(Number(retry)||2**attempt))
    } catch(error) {
      if(attempt===3 || error.message==='Retry later')throw error
      await delay(1000*2**attempt)
    }
  }
  throw Error('Retry limit reached')
}
if(submit && changes.length){
  if(!process.argv.includes('--deployed')) throw Error('Confirm successful production release with --deployed')
  const verification=await request(keyLocation)
  if(verification.status!==200 || await verification.text()!==key) throw Error('Production key mismatch')
  const live=await request(origin+'/sitemap.xml')
  if(live.status!==200 || (await live.text()).trim()!==sitemap.trim()) throw Error('Production sitemap mismatch')
  for(const url of changes){
    const res=await request(url)
    if(current[url]){
      if(res.status!==200 || signature(await res.text(),url)!==current[url]) throw Error('Production differs '+url)
    } else if(![301,308,404,410].includes(res.status)) throw Error('Removal unverified '+url)
  }
  for(let i=0;i<changes.length;i+=10000){
    const urlList=changes.slice(i,i+10000)
    const res=await request('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host,key,keyLocation,urlList})})
    console.log(new Date().toISOString(),res.status,urlList.length)
    if(![200,202].includes(res.status)) throw Error('IndexNow rejected the batch')
    for(const url of urlList) {
      if(current[url]) prior[url]=current[url]
      else delete prior[url]
    }
    writeFileSync(state+'.tmp',JSON.stringify(prior,null,2))
    renameSync(state+'.tmp',state)
  }
}
