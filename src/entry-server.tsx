import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import App from './App'

export function render(path: string) {
  const body = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
  const head = Helmet.renderStatic()
  return {
    body,
    head: [head.title, head.meta, head.link, head.script].map((tag) => tag.toString()).join('\n'),
  }
}

export { pages } from './sitePages'
