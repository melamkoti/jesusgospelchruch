// Build step 3 of 3: turn every route into a static, crawlable HTML file and write sitemap.xml.
//   1. node scripts/optimize-images.mjs   (responsive WebP + size manifest)
//   2. vite build (client) + vite build --ssr (server renderer)
//   3. node scripts/prerender.mjs          (this file)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const SITE = 'https://jesusgospelministries.in';
const DIST = 'dist';
const SSR = 'dist-ssr';

const env = loadEnv('production', process.cwd(), 'VITE_');
const opts = { gaId: env.VITE_GA_MEASUREMENT_ID || undefined, gscToken: env.VITE_GOOGLE_SITE_VERIFICATION || undefined };

const { render, routes, notFound } = await import(pathToFileURL(join(SSR, 'entry-server.js')).href);
const template = readFileSync(join(DIST, 'index.html'), 'utf8');

const problems = [];
const seen = { title: new Map(), description: new Map() };
const sitemap = [];
const today = new Date().toISOString().slice(0, 10);
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function write(path, html) {
  const file = path.endsWith('.html') ? join(DIST, path) : join(DIST, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

for (const route of routes) {
  const { html, head } = render(route.path, opts);
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
  write(route.path, page);

  // --- SEO checks ---
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${route.path}: ${h1} <h1> elements (expected 1)`);
  if (route.title.length > 62) problems.push(`${route.path}: title is ${route.title.length} chars`);
  if (route.description.length < 70 || route.description.length > 165)
    problems.push(`${route.path}: description is ${route.description.length} chars`);
  for (const k of ['title', 'description']) {
    if (seen[k].has(route[k])) problems.push(`${route.path}: duplicate ${k} with ${seen[k].get(route[k])}`);
    seen[k].set(route[k], route.path);
  }
  const noAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
  if (noAlt) problems.push(`${route.path}: ${noAlt} <img> without alt`);

  // images on the page, for the image sitemap
  const imgs = [...new Set([...html.matchAll(/<img[^>]*?src="(\/images\/[^"]+)"[^>]*?alt="([^"]*)"/g)].map((m) => m[1]))].slice(0, 1000);
  sitemap.push({ route, imgs });
}

// 404 page (served by the host for unknown URLs)
{
  const { html, head } = render(notFound.path, opts);
  write('404.html', template.replace('<!--app-head-->', head).replace('<!--app-html-->', html));
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap
  .map(
    ({ route, imgs }) => `  <url>
    <loc>${SITE}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
${imgs.map((src) => `    <image:image><image:loc>${xmlEsc(SITE + src)}</image:loc></image:image>`).join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), xml);
rmSync(SSR, { recursive: true, force: true });

console.log(`prerendered ${routes.length} pages + 404.html, sitemap.xml with ${sitemap.length} URLs`);
console.log(`GA4: ${opts.gaId ? 'on (' + opts.gaId + ')' : 'off (set VITE_GA_MEASUREMENT_ID)'} · Search Console meta: ${opts.gscToken ? 'on' : 'off (set VITE_GOOGLE_SITE_VERIFICATION)'}`);
if (problems.length) {
  console.error('SEO checks failed:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('SEO checks passed: one <h1> per page, unique titles & descriptions, all images have alt text');
