const {chromium}=require('playwright-core'),assert=require('node:assert'),fs=require('node:fs')
;(async()=>{
 const base=process.env.PREVIEW_URL || 'http://127.0.0.1:4498',b=await chromium.launch({channel:'msedge'})
 try{
 assert(['127.0.0.1','localhost'].includes(new URL(base).hostname))
 const p=await b.newPage({viewport:{width:1366,height:768}});p.setDefaultTimeout(8500)
 const paths=[...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>new URL(x[1]).pathname)
 let calls=0,clarity=0;const issues=[]
 p.on('pageerror',e=>{console.log('ERROR',e.message);issues.push(e.message)})
 p.on('console',m=>{if(m.type()==='error')console.log('console',m.text().slice(0,220))})
 await p.route('https://www.clarity.ms/**',r=>{assert(r.request().url().endsWith('/zyh75xdzx1'));clarity++;return r.fulfill({body:'',contentType:'application/javascript'})})
 await p.route('**/api/v1.0/email/send',async r=>{const d=r.request().postDataJSON();assert(d.service_id&&d.template_id&&d.user_id&&d.template_params.email);calls++;console.log('email',calls,d.template_params.requirements);await new Promise(resolve=>setTimeout(resolve,180));await r.fulfill({status:calls===1?400:200,body:'OK'})})
 await p.route(/https:\/\/(.*\.)?(google-analytics|googletagmanager)\.com/,r=>r.fulfill({body:'',contentType:'application/javascript'}))
 await p.route('**/*',r=>{
  const u=new URL(r.request().url())
  if(u.origin===base)return r.continue()
  if(['www.clarity.ms','api.emailjs.com','www.googletagmanager.com','www.google-analytics.com'].includes(u.hostname))return r.fallback()
  return r.abort()
 })
 await p.goto(base+'/');await p.waitForSelector('.analytics-choice')
 for(const width of [1366,390]){
  await p.setViewportSize({width,height:width===390?844:768});await p.waitForTimeout(350)
 }
 assert.equal(clarity,0);await p.getByText('Decline',{exact:true}).click()
 for(const path of paths){
 const r=await p.goto(base+path);assert.equal(r.status(),200)
 await p.waitForTimeout(280)
 const graph=await p.locator('head script[type="application/ld+json"]').evaluate(el=>JSON.parse(el.textContent)['@graph'])
 const org=graph.filter(n=>n['@type']==='Organization')
 assert.equal(org.length,1)
 assert.equal(org[0]['@id'],'https://lorvixsolutions.in')
 assert.equal(graph.find(n=>n['@type']==='ProfessionalService').parentOrganization['@id'],org[0]['@id'])
 assert.equal(await p.locator('h1').count(),1)
 assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://lorvixsolutions.in'+path)
 for(const width of [1440,768,390,360,320]){
 await p.setViewportSize({width,height:900});await p.waitForTimeout(70)
 const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 await p.locator('header .action').focus()
 assert(await p.locator('header .action').evaluate(e=>document.activeElement===e))
 if(overflow)issues.push([path,width,overflow])
 }
 if(await p.locator('.buyer-faq').count()){
 await p.locator('.buyer-faq summary').first().click()
 assert(await p.locator('.buyer-faq p').first().isVisible())
 }
 assert(await p.locator('footer a[href="/privacy-policy"]').count()===1)
 if(path!=='/'){
   await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(150)
 }
 console.log(path,'OK')
 }
 const manifest = await p.request.get(base+'/.well-known/ard.json')
 assert.equal(manifest.status(),200)
 assert(manifest.headers()['content-type'].includes('application/json'))
 for(const entry of (await manifest.json()).entries){
   const res=await p.request.get(base+new URL(entry.url).pathname)
   assert.equal(res.status(),200)
   assert(res.headers()['content-type'].includes(entry.type))
 }
 assert.equal(clarity,0)
 for (const path of ['/lorvix-billing','/lorvix-billing/','/lorvix-billing.html']) {
   const r=await p.request.get(base+path)
   assert.equal(r.status(),404)
   assert((await r.text()).includes('noindex'))
 }
 await p.goto(base+'/privacy-policy');await p.locator('a[href="#analytics-settings"]').click()
 await p.locator('#analytics-settings button').click();await p.locator('.analytics-choice').waitFor()
 await p.getByText('Decline',{exact:true}).click()
 await p.goto(base+'/contact')
 await p.fill('#email','incomplete');assert(await p.locator('#contact-email-error').isVisible())
 for(let name of ['businessName','contactPerson','requirements','email','phone'])await p.fill('#'+name,name==='email'?'test@example.com':name==='phone'?'+971 50 123 4567':'Test input')
 await p.click('form button[type=submit]');await p.waitForSelector('form [role=alert]');await p.waitForTimeout(400)
 await p.click('form button[type=submit]');await p.waitForFunction(()=>!document.querySelector('#email').value)
 await p.goto(base+'/')
 await p.setViewportSize({width:390,height:844});await p.click('.mobile-enquiry a');await p.fill('#quote input[name=email]','test')
 assert(await p.locator('#quote-email-error').isVisible())
 await p.fill('#quote input[name=email]','me@example.com');await p.fill('#quote input[name=name]','Test');await p.fill('#quote textarea','Need website')
 await p.click('#quote button');await p.waitForSelector('#quote [role=status]')
 await p.locator('.service-row .text-link').nth(1).click()
 await p.fill('#enquiry input[name=name]','Test');await p.fill('#enquiry input[name=email]','test@example.com');await p.fill('#enquiry textarea','Build a shop');await p.click('#enquiry button');await p.waitForSelector('#enquiry [role=status]')
 for(let i=0;i<4;i++){await p.locator('.sample').nth(i).click();assert(await p.locator('.sample').nth(i).getAttribute('aria-pressed')==='true')}
 await p.locator('.privacy-settings button').click()
 await p.getByText('Allow analytics',{exact:true}).click()
 await p.waitForTimeout(500);assert.equal(clarity,1)
 assert.equal(calls,4);console.log('issues',issues);assert.equal(issues.length,0)
 await p.goto(base+'/shopify-development')
 await p.waitForFunction(()=>window.dataLayer?.some(x=>x[1]==='service_view'))
 await p.locator('.guide-intro a.action').click()
 await p.waitForSelector('#project-form p:has-text("Shopify store")')
 await p.waitForFunction(()=>window.dataLayer?.some(x=>x[1]==='page_view'))
 await p.click('.scope-builder summary')
 await p.fill('[data-prompt="Features"]','synthetic-check')
 await p.click('.scope-builder button')
 assert((await p.inputValue('#requirements')).includes('synthetic-check'))
 assert(await p.locator('#requirements').evaluate(e=>document.activeElement===e))
 await p.fill('#contactPerson','Synthetic');await p.fill('#email','test@example.com')
 await p.evaluate(()=>{const f=document.querySelector('form'); f.requestSubmit();f.requestSubmit()})
 await p.waitForSelector('form p[role=status]')
 assert.equal(calls,5)
 const events=await p.evaluate(()=>window.dataLayer.map(x=>[x[1],x[2]]))
 assert.equal(events.filter(x=>x[0]==='generate_lead').length,1)
 assert(!JSON.stringify(events).includes('synthetic-check'))
 await p.reload();await p.waitForTimeout(400);assert.equal(calls,5)
 assert(!await p.evaluate(()=>window.dataLayer?.some(x=>x[1]==='generate_lead')))
 const plain=await b.newPage({javaScriptEnabled:false})
 for(const path of paths){
  await plain.goto(base+path)
  assert(await plain.locator('h1').isVisible())
  assert.equal(await plain.locator('head link[rel=ard]').count(),1)
  assert(await plain.locator('main').innerText())
  const anchors=await plain.locator('a[href]').evaluateAll(as=>as.map(a=>a.href))
  for(const addr of anchors){
   const u=new URL(addr)
   if(u.origin!==base)continue
   assert(paths.includes(u.pathname),addr)
   if(u.pathname===path && u.hash)assert(await plain.locator(u.hash).count(),addr)
  }
 }
 await p.goBack(); await p.waitForTimeout(300); assert.equal(calls,5)
 assert.equal(issues.length,0)
 console.log('PASS')
 } finally {await b.close()}
})()
