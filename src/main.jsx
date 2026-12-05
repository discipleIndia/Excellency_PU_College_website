import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { normalizePath } from './data/seo.js';
import './styles/global.css';

// Every page is pre-rendered to static HTML at build time (scripts/prerender.mjs)
// so search engines see full content. In the browser React "hydrates" that HTML;
// in development (no pre-rendered HTML) it renders from scratch.
const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Hydrate only when the pre-rendered HTML belongs to this URL (404.html, for
// example, is served for unknown URLs); otherwise render fresh.
const prerenderedFor = container.dataset.path;
if (container.hasChildNodes() && prerenderedFor === normalizePath(window.location.pathname)) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}
