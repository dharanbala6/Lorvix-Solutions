import { articles, rss } from './editorial.mjs'
import { build } from 'vite'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const cache = 'node_modules/.lorvix-render'
await build({
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: cache,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'server.mjs' } },
  },
})
const { render, pages } = await import(pathToFileURL(resolve(cache, 'server.mjs')).href)
const template = await readFile('dist/index.html', 'utf8')
const paths = pages.map(page => page.path)
if (new Set(paths).size !== paths.length || paths.some(p => !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?)?$/.test(p)))
  throw Error('Invalid or duplicate public path')
const site = 'https://lorvixsolutions.in'
const data = articles()
const entries = pages.map(({ path, modified }) => {
  if (new Date(modified).toISOString().slice(0, 10) !== modified) throw Error('Invalid date for ' + path)
  return '  <url>\n    <loc>' + site + path + '</loc>\n    <lastmod>' + modified + '</lastmod>\n  </url>'
})
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n')
const fonts = (await readdir('dist/assets')).filter((name) => name.endsWith('.woff2'))
const preloads = fonts
  .map((name) => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin>`)
  .join('\n')
const manifest = JSON.parse(await readFile('dist/.well-known/ard.json', 'utf8'))
if (!manifest.entries?.length || !template.includes('rel="ard" href="/.well-known/ard.json"'))
  throw Error('Missing ARD discovery metadata')
for (const entry of manifest.entries) {
  const resource = new URL(entry.url)
  if (resource.origin !== 'https://lorvixsolutions.in' || !entry.identifier || !entry.type)
    throw Error('Unexpected ARD resource')
  await readFile('dist' + resource.pathname)
}
const titles = new Set()
const descriptions = new Set()
for (const path of [...paths, '/404']) {
  const { head, body } = render(path)
  if ((body.match(/<h1\b/g) || []).length !== 1 || !head.includes('rel="canonical"'))
    throw Error('Invalid page ' + path)
  const title = head.match(/<title[^>]*>([^<]+)<\/title>/)?.[1]?.replaceAll('&amp;', '&')
  const description = head.match(/name="description" content="([^"]+)"/)?.[1]
  if (!title || title.length >= 60 || titles.has(title)) throw Error('Check title for ' + path)
  if (!description || description.length >= 155 || descriptions.has(description))
    throw Error('Check description for ' + path)
  if (!head.includes('rel="canonical" href="https://lorvixsolutions.in' + path + '"'))
    throw Error('Wrong canonical for ' + path)
  if (path !== '/404') {
    if (!head.includes('name="robots" content="index, follow')) throw Error('Non-indexable page ' + path)
    const blocks = [...head.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    const schemas = blocks.map(block => JSON.parse(block[1]))
    const graph = schemas.find(schema => schema['@graph'])?.['@graph']
    const faqCount = body.includes('class="buyer-faq"') ? 1 : 0
    if (!Array.isArray(graph) || schemas.length !== 1 + faqCount ||
        schemas.filter(schema => schema['@type'] === 'FAQPage').length !== faqCount ||
        graph.some(node => node['@type'] === 'FAQPage'))
      throw Error('Missing or duplicate JSON-LD on ' + path)
    const orgs = graph.filter(node => node['@type'] === 'Organization')
    const service = graph.find(node => node['@type'] === 'ProfessionalService')
    if (orgs.length !== 1 || orgs[0]['@id'] !== 'https://lorvixsolutions.in' ||
        service?.parentOrganization?.['@id'] !== orgs[0]['@id'] ||
        orgs[0].contactPoint?.[0]?.email !== orgs[0].email || !orgs[0].logo?.url)
      throw Error('Broken organization graph on ' + path)
  }
  titles.add(title)
  descriptions.add(description)
  if (path.startsWith('/insights/') && !body.includes('id="article-body"><p>')) throw Error('Missing article body on ' + path)
  const html = template
    .replace('</head>', () => preloads + '\n' + head + '\n</head>')
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${body}</div>`)
  if (!html.includes('data-path=')) throw Error('Missing root for ' + path)
  await writeFile('dist' + ('/' + (path.slice(1).replaceAll('/', '--') || 'index')) + '.html', html)
}

// Count distinct source pages, so repeated links on one page cannot hide an orphan.
const incoming = new Map(paths.map(path => [path, new Set()]))
for (const path of paths) {
  const html = await readFile('dist' + ('/' + (path.slice(1).replaceAll('/', '--') || 'index')) + '.html', 'utf8')
  for (const [tag, href] of html.matchAll(/<a\b[^>]*?\bhref="(\/[^"]*)"[^>]*>/g)) {
    if (/\brel="[^"]*nofollow/.test(tag)) continue
    const target = new URL(href, 'https://lorvixsolutions.in')
    if (target.origin !== 'https://lorvixsolutions.in' || target.pathname === path) continue
    if (!incoming.has(target.pathname) && target.pathname !== '/rss.xml') throw Error('Unknown link ' + href + ' on ' + path)
    incoming.get(target.pathname)?.add(path)
  }
}
for (const [path, sources] of incoming) {
  if (sources.size < 2) throw Error('Too few internal links to ' + path)
}

// Publish only after route, canonical, graph and internal-link validation succeeds.
for (const dir of ['public', 'dist']) {
  const file = dir + '/sitemap.xml'
  if (await readFile(file, 'utf8').catch(() => '') !== sitemap) await writeFile(file, sitemap)
}

const nested = paths.filter(p => p.slice(1).includes('/')).map(p => p.slice(1))
const rules = nested.map(path => {
  const flat = path.replaceAll('/','--')
  return [
    '  RewriteCond %{THE_REQUEST} "\\s/+[^? ]+(\\.html|/)[?\\s]" [NC]',
    '  RewriteRule ^(?:' + flat + '\\.html|' + path + '(?:/|\\.html))$ /' + path + ' [R=301,L]',
    '  RewriteRule ^' + path + '$ /' + flat + '.html [L]',
  ].join('\n')
}).join('\n')
const aliases = nested.map(path => [
  '  RewriteCond %{HTTP_HOST} ^(?:www\\.)?lorvixsolutions\\.in(?::\\d+)?$ [NC]',
  '  RewriteCond %{THE_REQUEST} "\\s/+[^? ]+(\\.html|/)[?\\s]" [NC]',
  '  RewriteRule ^(?:'+path.replaceAll('/','--')+'\\.html|'+path+'(?:/|\\.html))$ '+site+'/'+path+' [R=301,L]',
].join('\n')).join('\n')
const apache = await readFile('public/.htaccess','utf8')
await writeFile('dist/.htaccess', apache.replace('  RewriteBase /', ()=>'  RewriteBase /\n'+aliases).replace('  # Keep local', () => rules + '\n  # Keep local'))
const netlify = await readFile('public/_redirects','utf8')
await writeFile('dist/_redirects', nested.map(p => '/' + p + ' /' + p.replaceAll('/','--') + '.html 200').join('\n') + '\n' + netlify)
const llms = (await readFile('public/llms.txt','utf8')).split('## Lorvix Insights')[0].trimEnd()
const discovery = llms + '\n\n## Lorvix Insights\n\n- [RSS](' + site + '/rss.xml)\n' +
  data.map(a => '- [' + a.title + '](' + a.url + '): ' + a.excerpt).join('\n') + '\n'
for (const dir of ['dist','public']) {
  await writeFile(dir + '/rss.xml', rss(data))
  await writeFile(dir + '/llms.txt', discovery)
}
