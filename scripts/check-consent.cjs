// Runs only with explicit permission to send synthetic local page views to real vendors.
const { chromium } = require('playwright-core')
const fs = require('node:fs')
const assert = require('node:assert/strict')
if (!process.argv.includes('--live-vendors')) throw Error('Specify --live-vendors for real analytics traffic')
const cases = ['unknown','ignored','limited','declined','accepted','upgrade','gpc','withdraw','returning','priorReject']
const results = {}
;(async () => {
 const server = await (await import('vite')).preview({preview:{host:'127.0.0.1',port:4921}})
 const base=server.resolvedUrls.local[0]
 const browser=await chromium.launch({channel:'msedge'})
 async function check(name){
  const ctx=await browser.newContext({viewport:{width:390,height:844}})
  const page=await ctx.newPage()
  page.setDefaultTimeout(12000)
  const requests=[],errors=[]
  const result=results[name]={requests,errors}
  page.on('pageerror',error=>errors.push(error.message))
  await page.addInitScript(({gpc,choice})=>{
    if(choice && location.hostname==='127.0.0.1') localStorage.setItem('lorvix-analytics-v1',choice)
    window.tagStarts=[]
    const original=Node.prototype.appendChild
    Node.prototype.appendChild=function(child){
      if(child.tagName==='SCRIPT' && /googletagmanager|www.clarity.ms/.test(child.src)){
        window.tagStarts.push({
          host:new URL(child.src).hostname,
          consent:window.dataLayer?.filter(x=>x[0]==='consent').map(x=>x[2]),
          clarity:window.clarity?.q?.filter(x=>x[0]==='consentv2').map(x=>x[1])
        })
      }
      return original.call(this,child)
    }
    if(gpc) Object.defineProperty(navigator,'globalPrivacyControl',{value:true})
    window.writes=[]
    const d=Object.getOwnPropertyDescriptor(Document.prototype,'cookie')
    Object.defineProperty(document,'cookie',{get:()=>d.get.call(document),set(v){
      if(!v.split(';')[0].endsWith('=')) window.writes.push(v.split('=')[0])
      d.set.call(document,v)
    }})
  },{gpc:name==='gpc',choice:name==='returning'?'accepted':name==='priorReject'?'declined':null})
  await page.route('**/*',async route=>{
    const r=route.request()
    const u=new URL(r.url())
    if(r.url().startsWith(base)){
      if(r.resourceType()==='document' && !['unknown','accepted'].includes(name)){
        const response=await route.fetch()
        return route.fulfill({response,headers:{...response.headers(),'server-timing':'lorvix-ga4-limited, lorvix-clarity-limited'}})
      }
      return route.continue()
    }
    if(/(^|\.)(google-analytics\.com|googletagmanager\.com|clarity\.ms|bing\.com|analytics\.google\.com)$/.test(u.hostname))return route.continue()
    return route.abort()
  })
  const log=new Map()
  page.on('request',r=>{
    const u=new URL(r.url())
    if(!/(google-analytics|googletagmanager|clarity\.ms|bing\.com|analytics\.google)/.test(u.hostname))return
    const row={endpoint:u.origin+u.pathname,method:r.method(),bytes:r.postDataBuffer()?.length||0}
    if(u.hostname.endsWith('.clarity.ms') && u.pathname==='/collect'){
      try{
        const raw=r.postDataBuffer()
        const decoded=JSON.parse((raw[0]===31?require('node:zlib').gunzipSync(raw):raw).toString())
        row.fields=Object.keys(decoded)
        row.eventTypes=[...new Set((decoded.a||[]).map(x=>x[1]))]
        row.playbackEvents=decoded.p?.length||0
      }catch{row.fields='encoded'}
    }
    if(u.pathname.includes('/g/collect')){
      const fields=new URLSearchParams(u.search)
      for(const [k,v] of new URLSearchParams(r.postData()||'')) fields.set(k,v)
      row.values=Object.fromEntries([...fields].map(([k,v])=>[k,/^(tid|gcs|gcd|en|dl|dt|dr|npa|ul|sr|cs|cm|cn|ep\.(landing_page|service|channel))$/.test(k)?v:'[redacted]']))
    }
    log.set(r,row)
    requests.push(row)
  })
  page.on('response',r=>{const row=log.get(r.request());if(row)row.status=r.status()})
  page.on('requestfailed',r=>{const row=log.get(r);if(row)row.error=r.failure()?.errorText})
  if(!['unknown','gpc','priorReject'].includes(name)){
    page.on('response',async response=>{
      if(response.url().startsWith('https://www.clarity.ms/tag/')){
        result.trackDisabled=(await response.text()).includes('"track":false')
      }
    })
  }
  await page.goto(base+'?utm_source=google&utm_campaign=industrial')
  await page.waitForTimeout(4700)
  const snapshot=async()=>({
    cookies:(await ctx.cookies()).map(c=>c.name),
    ...await page.evaluate(()=>({
      tagStarts:window.tagStarts,storage:Object.keys(localStorage),session:Object.keys(sessionStorage),writes:window.writes,
      consent:window.dataLayer?.filter(x=>x[0]==='consent').map(x=>[x[1],x[2]]),
      events:window.dataLayer?.filter(x=>x[0]==='event').map(x=>x[1]),
      clarity:window.clarity?.q?.filter(x=>x[0]==='consentv2').map(x=>x[1]),
      choice:localStorage.getItem('lorvix-analytics-v1'),
      scripts:[...document.scripts].filter(s=>/googletagmanager|clarity\.ms/.test(s.src)).length,
    }))
  })
  result.before=await snapshot()
  result.initialRequests=requests.length
  if(['accepted','upgrade','withdraw'].includes(name))await page.getByRole('button',{name:'Allow analytics',exact:true}).click()
  if(name==='limited')await page.getByRole('button',{name:'Cookieless only'}).click()
  if(name==='declined')await page.getByRole('button',{name:'Decline',exact:true}).click()
  await page.waitForTimeout(1200)
  if(['upgrade','accepted'].includes(name)) await page.locator('.sample').first().evaluate(el=>el.click())
  await page.mouse.wheel(0,220)
  await page.waitForTimeout(6000)
  if(name==='withdraw'){
    await page.locator('#analytics-settings button').evaluate(el=>el.click())
    await page.getByRole('button',{name:'Decline',exact:true}).click()
    await page.waitForTimeout(1700)
  }
  result.after=await snapshot()
  if(['declined','withdraw'].includes(name)){
    result.reloadIndex=requests.length
    await page.reload()
    await page.waitForTimeout(1500)
    result.returning=await snapshot()
  }
  await ctx.close()
  console.log(name,result.after.cookies,result.after.session, requests.map(x=>x.values?.gcs||x.endpoint.split('/')[2]+':'+(x.status||x.error)))
 }
 try{
   for(let i=0;i<cases.length;i+=2)await Promise.all(cases.slice(i,i+2).map(check))
 }finally{
   fs.mkdirSync('reports/seo',{recursive:true})
   fs.writeFileSync('reports/seo/consent-network.json',JSON.stringify(results,null,2))
   await browser.close()
   server.httpServer.close()
 }
 for(const [name,r] of Object.entries(results)){
   assert.deepEqual(r.errors,[],name)
   assert.equal(r.before.consent[0][1].analytics_storage,'denied')
   for(const tag of r.after.tagStarts){
     assert.deepEqual(tag.consent[0],{analytics_storage:'denied',ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied'})
     if(tag.host==='www.clarity.ms'){
       assert.equal(tag.clarity[0].analytics_Storage,'denied')
       assert.equal(tag.clarity.at(-1).analytics_Storage,['accepted','returning'].includes(name)?'granted':'denied')
       assert.equal(tag.clarity.at(-1).ad_Storage,'denied')
     }
   }
   if(name==='returning'){
     assert.equal(r.before.tagStarts.length,2)
     assert.equal(r.after.events.filter(e=>e==='page_view').length,1)
     assert(r.requests.some(x=>x.values?.gcs==='G101'&&x.status===204))
     assert(r.requests.some(x=>x.playbackEvents>0&&x.status===204))
     continue
   }
   if(name==='priorReject')assert.equal(r.requests.length,0)
   assert(!r.before.writes.length && !r.before.cookies.length && !r.before.session.length,name)
   if(['unknown','gpc','accepted','priorReject'].includes(name))assert.equal(r.initialRequests,0,name)
   else assert(r.requests.some(x=>x.values?.gcs==='G100'&&x.status===204),name)
   if(r.returning)assert.equal(r.requests.length,r.reloadIndex,name)
   if(['ignored','limited','declined','unknown','gpc'].includes(name)){
     assert.equal(r.after.cookies.length,0,name)
     assert.equal(r.after.session.length,0,name)
     if(['unknown','gpc','priorReject'].includes(name))assert(!r.requests.some(x=>x.endpoint.includes('clarity.ms')),name)
     else {
       assert.equal(r.trackDisabled,true,name)
       assert(!r.after.writes.length,name)
       assert(r.requests.some(x=>x.endpoint.endsWith('clarity.ms/collect')&&x.status===204),name)
     }
   }
   if(name==='withdraw')assert(!r.after.cookies.some(k=>/^(_ga|_cl)/.test(k)) && !r.after.session.length)
   if(['accepted','upgrade'].includes(name))assert.equal(r.after.events.filter(x=>x==='page_view').length,1)
   if(['accepted','upgrade'].includes(name)){
     assert(r.after.cookies.includes('_ga') && r.after.cookies.includes('_clck'),name)
     assert(r.requests.slice(r.initialRequests).some(x=>x.playbackEvents>0&&x.status===204),name)
     assert(r.requests.some(x=>x.values?.gcs==='G101'&&x.status===204),name)
   }
 }
})().catch(e=>{console.error(e);process.exit(1)})
