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
const { render } = await import(pathToFileURL(resolve(cache, 'server.mjs')).href)
const template = await readFile('dist/index.html', 'utf8')
const urls = await readFile('dist/sitemap.xml', 'utf8')
const paths = [...urls.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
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
    const blocks = [...head.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    if (blocks.length !== 1) throw Error('Missing or duplicate JSON-LD on ' + path)
    const graph = JSON.parse(blocks[0][1])['@graph']
    const orgs = graph.filter(node => node['@type'] === 'Organization')
    const service = graph.find(node => node['@type'] === 'ProfessionalService')
    if (orgs.length !== 1 || orgs[0]['@id'] !== 'https://lorvixsolutions.in' ||
        service?.parentOrganization?.['@id'] !== orgs[0]['@id'] ||
        orgs[0].contactPoint?.[0]?.email !== orgs[0].email || !orgs[0].logo?.url)
      throw Error('Broken organization graph on ' + path)
  }
  titles.add(title)
  descriptions.add(description)
  const html = template
    .replace('</head>', () => preloads + '\n' + head + '\n</head>')
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${body}</div>`)
  if (!html.includes('data-path=')) throw Error('Missing root for ' + path)
  await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', html)
}

// Count distinct source pages, so repeated links on one page cannot hide an orphan.
const incoming = new Map(paths.map(path => [path, new Set()]))
for (const path of paths) {
  const html = await readFile('dist' + (path === '/' ? '/index' : path) + '.html', 'utf8')
  for (const [tag, href] of html.matchAll(/<a\b[^>]*?\bhref="(\/[^"]*)"[^>]*>/g)) {
    if (/\brel="[^"]*nofollow/.test(tag)) continue
    const target = new URL(href, 'https://lorvixsolutions.in')
    if (target.origin !== 'https://lorvixsolutions.in' || target.pathname === path) continue
    incoming.get(target.pathname)?.add(path)
  }
}
for (const [path, sources] of incoming) {
  if (sources.size < 2) throw Error('Too few internal links to ' + path)
}
