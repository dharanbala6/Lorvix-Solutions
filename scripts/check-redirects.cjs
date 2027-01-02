// Run against a local Apache preview serving dist/ with .htaccess enabled.
const assert = require('node:assert/strict')
const http = require('node:http')

const host = 'lorvixsolutions.in'
function check(path, domain, secure, expected) {
  return new Promise((resolve, reject) => {
    const headers = { Host: domain, 'X-Forwarded-Proto': secure ? 'https' : 'http' }
    http.get({ host: '127.0.0.1', port: 4498, path, headers }, res => {
      res.resume()
      assert.equal(res.statusCode, expected ? 301 : 200, domain + path)
      if (expected) assert.equal(res.headers.location, 'https://' + host + expected)
      else assert.equal(res.headers['cache-control'], 'no-cache, max-age=0, must-revalidate', path)
      resolve()
    }).on('error', reject)
  })
}

async function run() {
  const cases = [
    ['/', '/'],
    ['/case-studies/nanotech-pvd/','/case-studies/nanotech-pvd'],
    ['/insights--manufacturing-website-guide.html','/insights/manufacturing-website-guide'],
    ['/website-design-cost-chennai?utm_source=google','/insights/business-website-development-cost?utm_source=google'],
    ['/business-website-design-chennai','/business-website-development'],
    ['/website-redesign','/website-design-agency'],
    ['/manufacturing-website-design/','/manufacturing-website-design'],
    ['/custom-erp-development','/custom-erp-development'],
    ['/b2b-product-catalogue-development','/custom-erp-development'],
    ['/index.html', '/'],
    ['/contact', '/contact'],
    ['/contact/?test=1', '/contact?test=1'],
    ['/web-development.html', '/web-development'],
  ]
  for (const www of [true, false]) {
    for (const secure of [true, false]) {
      for (const [path, target] of cases) {
        await check(path, (www ? 'www.' : '') + host, secure,
          www || !secure || path !== target ? target : null)
      }
    }
  }
  const sitemap = require('node:fs').readFileSync('dist/sitemap.xml', 'utf8')
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
  const discovery = ['/robots.txt', '/sitemap.xml', '/llms.txt', '/rss.xml', '/.well-known/ard.json', '/project-brief.md']
  for (const path of [...routes, ...discovery]) await check(path, host, true, null)
  console.log('Passed canonical checks and cache validation for', routes.length, 'pages and', discovery.length, 'discovery files')
}

run()
