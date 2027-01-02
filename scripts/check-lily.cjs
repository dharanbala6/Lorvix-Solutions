const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const url='http://127.0.0.1:4498'
const widget='https://embed.tawk.to/6b337a3fa594d7443f2e5115/1kb0hb334'
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try {
  const page=await browser.newPage()
  page.setDefaultTimeout(6500)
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
      Object.assign(api,{
        getStatus:()=> 'online',
        hideWidget:()=>{frame.hidden=true; api.onChatHidden()},
        showWidget:()=>{frame.hidden=false},
        maximize:()=>{frame.dataset.open='yes';api.onChatMaximized()},
        minimize:()=>{delete frame.dataset.open;api.onChatMinimized()}
      })
      api.onBeforeLoad()
      window.beforePaintHidden=frame.hidden
      document.body.appendChild(frame)
      api.onLoad()
    `})
  })
  const paths=[...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
  for(const path of paths.concat('/404')){
    const html=fs.readFileSync('dist/'+(path.slice(1).replaceAll('/','--')||'index')+'.html','utf8')
    assert.equal(html.match(/data-live-chat/g)?.length,1,path)
    assert.equal(html.match(/src="\/lily.svg"/g)?.length,1,path)
  }
  fs.mkdirSync('review/lily-avatar',{recursive:true})
  await page.goto(url)
  const avatar=page.locator('[data-live-chat]')
  const panel=page.locator('iframe[title="Tawk test frame"]')
  await page.locator('.lily-online').waitFor()
  assert(await page.evaluate(()=>window.beforePaintHidden))
  await page.setViewportSize({width:320,height:640})
  await page.waitForTimeout(400)
  assert((await avatar.boundingBox()).y+54 < (await page.locator('.analytics-choice').boundingBox()).y)
  await page.getByText('Decline',{exact:true}).click()
  for(const width of [1440,1024,768,390,375,320]){
    const height=({1440:960,1024:850,768:1024,390:844,375:812,320:640})[width]
    await page.setViewportSize({width,height})
    await page.waitForTimeout(350)
    const box=await avatar.boundingBox()
    assert.equal(box.width,width<=850?54:60)
    assert.equal(box.height,box.width)
    assert.equal(box.x+box.width,width-20)
    const bar=await page.locator('.mobile-enquiry').boundingBox()
    assert.equal(box.y+box.height,(bar?.y??height)-20)
    assert(await avatar.evaluate(a=>{
      const dot=a.querySelector('.lily-online'), r=dot.getBoundingClientRect()
      return a.querySelector('img').naturalWidth>0 && document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===dot
    }))
    assert(await panel.isHidden())
    assert.equal(await avatar.count(),1)
    await page.screenshot({path:'review/lily-avatar/'+width+'.png'})
    console.log(width,'PASS')
  }
  await page.setViewportSize({width:390,height:844})
  await page.locator('.lily-welcome').waitFor({timeout:12000})
  await page.waitForTimeout(300)
  await page.screenshot({path:'review/lily-avatar/welcome.png'})
  await page.locator('.lily-welcome button').click()
  await page.evaluate(()=>window.Tawk_API.onChatMessageSystem('Welcome'))
  assert.equal(await page.locator('.lily-welcome').count(),0)
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:900})
    await page.evaluate(()=>window.Tawk_API.onStatusChange('away'))
    await page.locator('.lily-online').waitFor({state:'hidden'})
    await page.evaluate(()=>window.Tawk_API.onChatMessageAgent('reply'))
    await page.locator('.lily-count').waitFor()
    await avatar.press('Enter')
    await panel.waitFor()
    await avatar.waitFor({state:'hidden'})
    await page.evaluate(()=>window.Tawk_API.minimize())
    await avatar.waitFor()
    assert(await panel.isHidden())
    assert.equal(await page.locator('.lily-count').count(),0)
  }
  assert.equal(embeds,1)
  await page.goto(url+'/contact')
  await page.locator('#contactPerson').focus()
  assert(await avatar.isHidden())
  await page.locator('#contactPerson').blur()
  await avatar.waitFor()
  assert.equal(embeds,2)
  assert.deepEqual(errors,[])
  const blocked=await browser.newPage()
  await blocked.route(widget,r=>r.abort())
  await blocked.goto(url)
  await blocked.getByText('Decline',{exact:true}).click()
  await blocked.locator('[data-live-chat][href^="https://tawk.to/chat/"]').waitFor({timeout:5000})
  assert.equal(await blocked.locator('.lily-online').count(),0)
  await blocked.getByText('Chat unavailable — contact us').click()
  await blocked.waitForURL(url+'/contact')
  console.log('PASS: 26 pages, simulated API, session, failure fallback')
 }finally{await browser.close()}
})()
