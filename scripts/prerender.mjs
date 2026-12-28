// Runs after `vite build`. Writes a finished HTML file per page (content + its own title, description and
// canonical URL), a 404 page and the sitemap, so search engines and link previews never see an empty page.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { notFoundTitle, pages, render, site } = await import(`${root}dist-ssr/entry-server.js`);
const siteUrl = site.url;
const template = readFileSync(`${root}dist/index.html`, 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replaces exactly one match and stops the build otherwise, so a changed index.html can't silently break SEO. */
function swap(html, pattern, value) {
  const hits = html.match(new RegExp(pattern, 'g'))?.length ?? 0;
  if (hits !== 1) throw new Error(`prerender: expected one ${pattern} in index.html, found ${hits}`);
  return html.replace(pattern, () => value);
}

function build(path, name, head) {
  const body = render(path);
  if (!body.includes('<h1')) throw new Error(`prerender: ${path} rendered without an <h1>`);
  const html = swap(swap(template, /<!--seo-->[\s\S]*<!--\/seo-->/, head), /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  writeFileSync(`${root}dist/${name}.html`, html);
}

for (const { path, title, description } of Object.values(pages)) {
  const url = siteUrl + path;
  const image = `${siteUrl}/og.png`;
  build(path, path === '/' ? 'index' : path.slice(1), [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Shriraj Pardeshi" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Shriraj Pardeshi, Full Stack AI/ML Engineer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:creator" content="@${site.x.split('/').pop()}" />`,
  ].join('\n    '));
}

build('/404', '404', `<title>${esc(notFoundTitle)}</title>\n    <meta name="robots" content="noindex" />`);

const urls = Object.values(pages).map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`);
writeFileSync(
  `${root}dist/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);

rmSync(`${root}dist-ssr`, { recursive: true });
console.log(`prerendered ${urls.length} pages, 404.html and sitemap.xml`);
