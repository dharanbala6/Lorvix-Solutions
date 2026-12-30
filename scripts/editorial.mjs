import { readFileSync, readdirSync, existsSync } from 'node:fs'
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: false })
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  if (tokens[idx].attrGet('href')?.startsWith('https://')) {
    tokens[idx].attrSet('target','_blank')
    tokens[idx].attrSet('rel','noopener noreferrer')
  }
  return self.renderToken(tokens, idx, options)
}
const root = 'content/insights'
const origin = 'https://lorvixsolutions.in'
export function articles() {
  const result = []
  const today = new Date(Date.now()+19800000).toISOString().slice(0,10)
  for (const file of readdirSync(root).filter(f => f.endsWith('.md'))) {
    const raw = readFileSync(root + '/' + file, 'utf8').replaceAll('\r\n','\n')
    const [, header, body] = raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/) || []
    const a = JSON.parse(header)
    if (a.status === 'draft') continue
    if (a.status !== 'published' || file !== a.slug + '.md' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)
        || !['title','seoTitle','description','excerpt','category','alt'].every(k => a[k]?.trim())
        || a.author !== 'Lorvix Solutions' || !a.services.length || !a.tags.length || !a.related.length
        || !a.sources.every(([name,url]) => name && new URL(url).protocol === 'https:')
        || ![a.published,a.modified].every(d => new Date(d).toISOString().slice(0,10) === d)
        || a.published > a.modified || a.modified > today || !existsSync('public' + a.cover))
      throw Error('Check article metadata in ' + file)
    const thumbnail = a.cover.replace(/\.webp$/, '-600.webp')
    if (thumbnail !== a.cover && existsSync('public' + thumbnail)) a.thumbnail = thumbnail
    const medium = a.cover.replace(/\.webp$/, '-800.webp')
    if (medium !== a.cover && existsSync('public' + medium)) a.medium = medium
    const toc = []
    const html = md.render(body).replace(/<h2>([^<]+)<\/h2>/g, (_, text) => {
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
      if (!id || toc.some(t => t.id === id)) throw Error('Invalid heading in ' + file)
      toc.push({ id, text: text.replaceAll('&amp;', '&') })
      return '<h2 id="' + id + '">' + text + '</h2>'
    }).replaceAll('<table>', '<div class="table-scroll" tabindex="0" role="region" aria-label="Comparison"><table>').replaceAll('</table>', '</table></div>')
    if (!toc.length || /<h[14-6]>/.test(html)) throw Error('Check headings in ' + file)
    result.push({...a, url:origin + '/insights/' + a.slug, minutes:Math.ceil(body.trim().split(/\s+/).length / 210), toc, html})
  }
  for (const a of result) for(const slug of a.related)
    if (a.slug === slug || !result.some(other => other.slug === slug)) throw Error('Bad related link in ' + a.slug)
  return result.sort((a,b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug))
}

export function editorial() {
  let dev = false
  return {
    name:'lorvix-insights',
    configResolved(config) { dev = config.command === 'serve' },
    resolveId(id) { if (id === 'virtual:insights') return '\0virtual:insights' },
    load(id, options) {
      if (id !== '\0virtual:insights') return
      const data = articles()
      if (!options?.ssr && !dev) for (const a of data) delete a.html
      return 'export default ' + JSON.stringify(data)
    },
    handleHotUpdate({file,server}) {
      if (file.replaceAll('\\','/').includes('/content/insights/')) {
        server.moduleGraph.invalidateAll()
        server.ws.send({type:'full-reload'})
        return []
      }
    },
  }
}

export function rss(data) {
  const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const date = value => new Date(value + 'T00:00:00Z').toUTCString()
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>',
    '<title>Lorvix Insights</title><link>' + origin + '/insights</link>',
    '<description>Practical guides for planning websites, stores and business software.</description><language>en</language>',
    '<atom:link href="' + origin + '/rss.xml" rel="self" type="application/rss+xml"/>',
    ...data.map(a => ['<item><title>' + escape(a.title) + '</title>',
      '<link>' + a.url + '</link><guid isPermaLink="true">' + a.url + '</guid>',
      '<description>' + escape(a.excerpt) + '</description><category>' + escape(a.category) + '</category>',
      '<pubDate>' + date(a.published) + '</pubDate><dc:creator>' + escape(a.author) + '</dc:creator></item>'].join('\n')),
    '</channel></rss>', '',
  ].join('\n')
}
