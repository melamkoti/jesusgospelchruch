import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { routes, notFound, findRoute, headFor } from './routes';

export { routes, notFound };

/** Pre-renders one page to static HTML (used by scripts/prerender.mjs at build time). */
export function render(path: string, env: { gaId?: string; gscToken?: string }) {
  const route = path === notFound.path ? notFound : findRoute(path);
  const html = renderToString(
    <StrictMode>
      <App path={path === notFound.path ? '/404/' : path} />
    </StrictMode>
  );
  return { html, head: headFor(route, env), route };
}
