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
  titles.add(title)
  descriptions.add(description)
  const html = template
    .replace('</head>', () => preloads + '\n' + head + '\n</head>')
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${body}</div>`)
  if (!html.includes('data-path=')) throw Error('Missing root for ' + path)
  await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', html)
}
