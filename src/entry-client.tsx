import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { findRoute } from './routes';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// Production pages arrive pre-rendered: attach to the existing HTML. In dev, or when a host serves
// the wrong pre-rendered file for this URL (e.g. an SPA fallback), render from scratch instead.
const rendered = root.querySelector('main')?.getAttribute('data-route');
if (rendered && rendered === findRoute(window.location.pathname).path) hydrateRoot(root, app);
else {
  root.textContent = '';
  createRoot(root).render(app);
}
