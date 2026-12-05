// ─────────────────────────────────────────────────────────────
//  Static pre-rendering (SSG) for SEO — runs after `vite build`.
//
//  For every page in src/data/seo.js it renders the React app to HTML and
//  writes dist/<path>/index.html with the page's own <title>, description,
//  canonical URL, Open Graph tags and structured data. It also writes
//  redirect pages, 404.html, sitemap.xml and robots.txt.
// ─────────────────────────────────────────────────────────────
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const ssrEntry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
if (!ssrEntry) throw new Error('SSR bundle not found in dist-ssr/ — run `vite build --ssr` first.');
const { render, routes, redirects, notFoundSeo, canonicalUrl, organizationJsonLd, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, ssrEntry)).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--seo-start-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--seo-start--> / <!--app-html--> markers.');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Content-Security-Policy for the published site (GitHub Pages cannot send
// HTTP headers, so it is delivered as a <meta> tag).
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://images.unsplash.com",
  'frame-src https://www.google.com https://maps.google.com',
  "connect-src 'self' https://script.google.com https://script.googleusercontent.com",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

function seoBlock(seo, { canonical, robots }) {
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    canonical ? `<link rel="canonical" href="${esc(canonical)}" />` : '',
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${esc(canonical || SITE_URL + '/')}" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
  ].filter(Boolean).join('\n    ');
}

function breadcrumbJsonLd(seo) {
  const parts = seo.path.split('/').filter(Boolean);
  if (!parts.length) return null;
  const items = [{ name: 'Home', url: `${SITE_URL}/` }];
  items.push({ name: seo.title.split(' | ')[0], url: canonicalUrl(seo.path) });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function page(seo, appHtml, { canonical, robots = 'index, follow, max-image-preview:large', extraHead = '' }) {
  const ld = [jsonLd(organizationJsonLd)];
  const bc = canonical ? breadcrumbJsonLd(seo) : null;
  if (bc) ld.push(jsonLd(bc));
  return template
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, seoBlock(seo, { canonical, robots }))
    .replace('<!--head-extra-->', [`<meta http-equiv="Content-Security-Policy" content="${CSP}" />`, ...ld, extraHead].join('\n    '))
    .replace('<div id="root"><!--app-html-->', `<div id="root" data-path="${esc(seo.path)}">${appHtml}`);
}

function write(urlPath, html) {
  const file = urlPath === '/' ? path.join(dist, 'index.html') : path.join(dist, ...urlPath.split('/').filter(Boolean), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// 1. Pages
for (const seo of routes) {
  const html = render(seo.path);
  if (!html || html.length < 500) throw new Error(`Pre-render of ${seo.path} produced too little HTML.`);
  write(seo.path, page(seo, html, { canonical: canonicalUrl(seo.path) }));
}

// 2. Redirects (old / short URLs)
for (const [from, to] of Object.entries(redirects)) {
  const target = canonicalUrl(to);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8" /><title>Redirecting…</title>
<link rel="canonical" href="${esc(target)}" /><meta name="robots" content="noindex" />
<meta http-equiv="refresh" content="0; url=${esc(to)}" /></head>
<body><p>This page has moved to <a href="${esc(to)}">${esc(target)}</a>.</p></body></html>`;
  write(from, html);
}

// 3. 404 page (GitHub Pages serves dist/404.html for unknown URLs)
fs.writeFileSync(
  path.join(dist, '404.html'),
  page(notFoundSeo, render('/404'), { canonical: null, robots: 'noindex, follow' })
);

// 4. sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${canonicalUrl(r.path)}</loc><lastmod>${today}</lastmod><changefreq>${r.path === '/' ? 'weekly' : 'monthly'}</changefreq><priority>${(r.priority ?? 0.5).toFixed(1)}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /data/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`✓ Pre-rendered ${routes.length} pages, ${Object.keys(redirects).length} redirects, 404.html, sitemap.xml, robots.txt`);
