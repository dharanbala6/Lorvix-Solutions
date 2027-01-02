import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import './lib/tactile'
import { configure, savedChoice } from './lib/consent'

// Process the host policy and saved preference before mounting any React effects.
configure(savedChoice(), location.pathname, location.search)

const root = document.getElementById('root')!
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
if (root.hasChildNodes() && root.dataset.path === (location.pathname.replace(/\/$/, '') || '/')) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
