const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const url='http://127.0.0.1:4498'
const widget='https://embed.tawk.to/6b337a3fa594d7443f2e5115/1kb0hb334'
;(async()=>{
const browser=await chromium.launch({channel:'msedge'})
try {
 const page=await browser.newPage()
 page.setDefaultTimeout(5500)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 let embeds=0
 await page.route(widget,r=>{
  embeds++
  return r.fulfill({contentType:'application/javascript',body:`
    const api=window.Tawk_API
    const frame=document.createElement('iframe')
    frame.title='Tawk test frame'
    frame.style.cssText='position:fixed;bottom:8px;right:12px;width:56px;height:56px;border:0'
    document.body.appendChild(frame)
    Object.assign(api,{
      isChatHidden:()=>frame.hidden,
      showWidget:()=>frame.hidden=false,
      hideWidget:()=>frame.hidden=true,
      maximize:()=>frame.dataset.open='yes',
      minimize:()=>delete frame.dataset.open
    })
    api.onLoad()
  `})
 })
 const paths=[...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
 for(const path of paths.concat('/404')){
  const html=fs.readFileSync('dist/'+(path.slice(1).replaceAll('/','--')||'index')+'.html','utf8')
  assert.equal(html.match(/data-live-chat/g)?.length,1,path)
  assert(!html.includes('lily.webp'))
 }
 fs.mkdirSync('review/native',{recursive:true})
 await page.goto(url)
 await page.locator('.analytics-choice').waitFor()
 await page.locator('iframe[title="Tawk test frame"]').waitFor()
 assert.equal(embeds,1)
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:width===390?844:960})
  await page.waitForTimeout(300)
  await page.screenshot({path:'review/native/consent-'+width+'.png'})
 }
 await page.getByText('Decline',{exact:true}).click()
 await page.locator('iframe[title="Tawk test frame"]').waitFor()
 for(const width of [1440,1024,768,390,375,320]){
  await page.setViewportSize({width,height:({1440:960,1024:850,768:1024,390:844,375:812,320:640})[width]})
  await page.waitForTimeout(300)
  assert(await page.evaluate(()=>{
    const box=document.querySelector('iframe').getBoundingClientRect()
    return [...document.querySelectorAll('.mobile-enquiry a')].every(a=>{
      const rect=a.getBoundingClientRect()
      return !rect.width || (rect.right<=box.left && a.scrollWidth<=a.clientWidth+1)
    })
  }),String(width))
  console.log(width,'PASS')
 }
 assert.equal(embeds,1)
 await page.locator('[data-live-chat]').click()
 await page.locator('iframe[data-open=yes]').waitFor()
 await page.evaluate(()=>window.Tawk_API.minimize())
 await page.goto(url+'/contact')
 await page.locator('iframe').waitFor()
 await page.locator('#contactPerson').focus()
 await page.locator('iframe').waitFor({state:'hidden'})
 await page.locator('#contactPerson').blur()
 await page.locator('iframe').waitFor()
 assert.equal(embeds,2)
 assert.deepEqual(errors,[])
 const blocked=await browser.newPage()
 await blocked.route(widget,r=>r.abort())
 await blocked.goto(url)
 await blocked.getByText('Decline',{exact:true}).click()
 await blocked.getByText('Chat unavailable — contact us').waitFor({timeout:4000})
 await blocked.locator('.chat-recovery a[href^="https://tawk.to/chat/"]').waitFor()
 for(const width of [1440,390]){
  await blocked.setViewportSize({width,height:width===390?844:960})
  await blocked.waitForTimeout(350)
  await blocked.screenshot({path:'review/native/contact-fallback-'+width+'.png'})
 }
 await blocked.locator('.chat-recovery a[href="/contact"]').click()
 await blocked.waitForURL(url+'/contact')
 console.log('PASS: 26 pages, simulated native widget, consent and failure fallback')
}finally{await browser.close()}
})()
