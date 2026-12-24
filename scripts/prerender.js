/**
 * Runs after `react-scripts build`. Writes every page as finished HTML, with its own title, description,
 * address, share picture and structured data, so search engines, AI assistants and link previews
 * can read it without running JavaScript. In a browser the app then draws over it as usual.
 *
 * Also writes 404.html and sitemap.xml. A new post in src/data/posts.js is picked up by itself.
 */
process.env.NODE_ENV = 'production';
const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');

// Let Node read the site's own JSX
const compile = (module, file) => {
  const { code } = babel.transformSync(fs.readFileSync(file, 'utf8'), {
    filename: file, babelrc: false, configFile: false,
    presets: [[require.resolve('@babel/preset-react'), { runtime: 'automatic' }]],
    plugins: [require.resolve('@babel/plugin-transform-modules-commonjs')],
  });
  module._compile(code, file);
};
const plainJs = require.extensions['.js'];
require.extensions['.jsx'] = compile;
require.extensions['.js'] = (module, file) =>
  file.startsWith(path.join(root, 'src') + path.sep) ? compile(module, file) : plainJs(module, file);

const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom');
const App = require('../src/App').default;
const { LangProvider } = require('../src/i18n');
const { SITE, HOME_TITLE } = require('../src/seo');
const { blogPosts } = require('../src/data/posts');
const { blogContent } = require('../src/components/BlogDetail');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const business = {
  '@type': 'LocalBusiness', '@id': `${SITE}/#business`,
  name: 'KB Solar Energy', alternateName: ['KB Solar ครูบอล', 'บริษัท เคบี โซล่าร์ เอ็นเนอร์จี้ จำกัด'],
  description: 'ออกแบบและติดตั้งระบบโซลาร์เซลล์ On-Grid, Hybrid และ Off-Grid พร้อมแบตเตอรี่ สำหรับบ้าน ธุรกิจ และโรงงาน',
  url: `${SITE}/`, logo: `${SITE}/logo.webp`, image: `${SITE}/media/share/home.jpg`,
  telephone: '+66-87-250-0566', priceRange: '฿฿฿',
  address: { '@type': 'PostalAddress', streetAddress: '555/270 หมู่ 3 ต.หนองจะบก', addressLocality: 'อ.เมือง', addressRegion: 'นครราชสีมา', postalCode: '30000', addressCountry: 'TH' },
  areaServed: { '@type': 'Country', name: 'Thailand' },
  knowsAbout: ['โซลาร์เซลล์', 'ระบบไฮบริด', 'แบตเตอรี่สำรองไฟ', 'EV Charger', 'Sigenergy'],
  sameAs: ['https://www.facebook.com/kruBall1993', 'https://www.youtube.com/@iamteacher7803', 'https://line.me/R/ti/p/@kbsolar'],
};

const homeDescription = 'KB Solar Energy - ผู้เชี่ยวชาญ Solar Cell Hybrid ระบบโซลาร์เซลล์ไฮบริด On-Grid Off-Grid ครบวงจร ติดตั้งโดยทีมวิศวกรมืออาชีพ รับประกันงาน คืนทุนไว 4-6 ปี';
const pages = [{
  url: '/', file: 'index.html', title: HOME_TITLE, description: homeDescription, image: '/media/share/home.jpg', type: 'website',
  schema: [business, { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'KB Solar Energy', url: `${SITE}/`, inLanguage: 'th', publisher: { '@id': business['@id'] } }],
}];
for (const post of blogPosts) {
  const article = blogContent[post.slug]?.th;
  const title = article?.title || post.title.th;
  const url = `/blog/${post.slug}`;
  const image = `/media/share/${post.slug}.jpg`;
  if (!fs.existsSync(path.join(build, image))) throw new Error(`No share picture for ${url}: add it to scripts/build-media.js and run npm run media`);
  pages.push({
    url, file: `blog/${post.slug}/index.html`, title: `${title} | KB Solar Energy`, description: post.description.th, image, type: 'article',
    schema: [{
      '@type': post.news ? 'NewsArticle' : 'Article', headline: title, description: post.description.th,
      image: `${SITE}${image}`, mainEntityOfPage: `${SITE}${url}`, inLanguage: 'th',
      ...(article && { datePublished: '2025-03-12', author: { '@type': 'Person', name: 'Anuson Patthaisong', jobTitle: 'ผู้เชี่ยวชาญด้านพลังงานแสงอาทิตย์', worksFor: { '@id': business['@id'] } } }),
      ...(post.news && { author: { '@id': business['@id'] } }),
      publisher: { '@type': 'Organization', '@id': business['@id'], name: business.name, logo: { '@type': 'ImageObject', url: business.logo } },
    }, {
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'หน้าหลัก', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: title, item: `${SITE}${url}` },
      ],
    }],
  });
}
pages.push({ url: '/404', file: '404.html', title: 'ไม่พบหน้านี้ | KB Solar Energy', description: homeDescription, image: '/media/share/home.jpg', type: 'website', noindex: true });

const shell = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`public/index.html no longer has ${pattern}`);
  return html.replace(pattern, () => value);
};

for (const page of pages) {
  const body = renderToString(
    React.createElement(LangProvider, null, React.createElement(App, { Router: StaticRouter, routerProps: { location: page.url } }))
  ).replace(/opacity:0(?=[;"])/g, 'opacity:1'); // start frames of animations: show the text
  let html = shell;
  const meta = (key, value) => { html = swap(html, new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*/?>`), `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}"/>`); };
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = swap(html, /<link rel="canonical"[^>]*>/, page.noindex ? '' : `<link rel="canonical" href="${SITE}${page.url}"/>`);
  meta('description', page.description);
  meta('robots', page.noindex ? 'noindex' : 'index, follow, max-image-preview:large');
  meta('og:type', page.type); meta('og:url', SITE + page.url); meta('og:title', page.title);
  meta('og:description', page.description); meta('og:image', SITE + page.image); meta('og:image:alt', page.title);
  meta('twitter:url', SITE + page.url); meta('twitter:title', page.title); meta('twitter:description', page.description); meta('twitter:image', SITE + page.image);
  if (page.url !== '/') html = html.replace(/<link rel="preload" as="image"[^>]*hero-2000[^>]*>|<link rel="preload"[^>]*teacher\.webp[^>]*>/g, '');
  if (page.schema) html = swap(html, /<\/head>/, `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.schema }).replace(/</g, '\\u003c')}</script></head>`);
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  const file = path.join(build, page.file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

fs.writeFileSync(path.join(build, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE}${p.url}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`prerender: ${pages.length} pages`);
