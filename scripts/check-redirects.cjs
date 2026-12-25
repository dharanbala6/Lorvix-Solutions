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
      else assert.match(res.headers['cache-control'], /s-maxage=300/)
      resolve()
    }).on('error', reject)
  })
}

async function run() {
  const cases = [
    ['/', '/'],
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
  console.log('Passed 20 canonical and cache checks')
}

run()
