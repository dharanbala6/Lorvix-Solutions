import lighthouse from 'lighthouse'
import {launch} from 'chrome-launcher'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
const base=new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:4498')
if (!['localhost','127.0.0.1'].includes(base.hostname)) throw Error('Local previews only')
const dir='reports/seo/lighthouse'
mkdirSync(dir,{recursive:true})
const chrome=await launch({chromePath:process.env.CHROME_PATH,chromeFlags:['--headless','--disable-gpu','--no-first-run']})
try {
  for(const [,path] of readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>https:\/\/lorvixsolutions\.in(.*?)<\/loc>/g)){
    if(process.argv.length>2 && !process.argv.slice(2).includes(path))continue
    const {lhr,report}=await lighthouse(base.origin+path,{port:chrome.port,output:'html',logLevel:'error',onlyCategories:['agentic-browsing','seo','accessibility','performance','best-practices']})
    if(lhr.runtimeError||lhr.audits['http-status-code'].score!==1)throw Error('Audit failed '+path)
    const file=dir+'/'+(path.slice(1).replaceAll('/','--')||'home')
    writeFileSync(file+'.html',report)
    writeFileSync(file+'.json',JSON.stringify(lhr))
    console.log(path,...Object.values(lhr.categories).map(v=>v.score),Object.keys(lhr.audits).filter(k=>lhr.audits[k].score===0))
  }
}finally{await chrome.kill()}
