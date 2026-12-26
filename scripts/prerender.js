/**
 * Runs after `react-scripts build`. Writes every page as finished HTML, with its own title, description,
 * address, share picture and structured data, so search engines, AI assistants and link previews
 * can read it without running JavaScript. In a browser the app then draws over it as usual.
 *
 * Also writes 404.html and sitemap.xml. A new post in src/data/posts.js or job in
 * src/data/projects.js is picked up by itself.
 */
process.env.NODE_ENV = 'production';
const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');

// Let Node read the site's own JSX
const compile = (module, file) => {
  // Pages that a browser downloads on demand (src/App.js) are needed here at once
  const source = fs.readFileSync(file, 'utf8').replace(/page\(\(\) => import\(('[^']+')\)(?:, '(\w+)')?\)/g, (_, from, name) => `require(${from}).${name || 'default'}`);
  const { code } = babel.transformSync(source, {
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
const { guides } = require('../src/data/guides');
const { projects, provincePages, provincePage, projectHeading, sizeRange, postedOn } = require('../src/data/projects');
const { korat } = require('../src/data/korat');
const { ev } = require('../src/data/ev');
const { business: businessPage } = require('../src/data/business');
const { addBattery } = require('../src/data/addBattery');
const { blogContent } = require('../src/components/BlogDetail');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const business = {
  '@type': 'LocalBusiness', '@id': `${SITE}/#business`,
  name: 'KB Solar Energy', alternateName: ['KB Solar ครูบอล', 'บริษัท เคบี โซล่าร์ เอ็นเนอร์จี้ จำกัด'],
  description: 'ออกแบบและติดตั้งระบบโซลาร์เซลล์ On-Grid, Hybrid และ Off-Grid พร้อมแบตเตอรี่ สำหรับบ้าน ธุรกิจ และโรงงาน',
  url: `${SITE}/`, logo: `${SITE}/logo.webp`, image: `${SITE}/media/share/kb-solar.jpg`,
  telephone: '+66-87-250-0566', priceRange: '฿฿฿',
  address: { '@type': 'PostalAddress', streetAddress: '555/270 หมู่ 3 ต.หนองจะบก', addressLocality: 'อ.เมือง', addressRegion: 'นครราชสีมา', postalCode: '30000', addressCountry: 'TH' },
  areaServed: { '@type': 'Country', name: 'Thailand' },
  knowsAbout: ['โซลาร์เซลล์', 'ระบบไฮบริด', 'แบตเตอรี่สำรองไฟ', 'EV Charger', 'Sigenergy'],
  sameAs: ['https://www.facebook.com/kruBall1993', 'https://www.youtube.com/@iamteacher7803', 'https://line.me/R/ti/p/@kbsolar'],
};

const publisher = { '@type': 'Organization', '@id': business['@id'], name: business.name, logo: { '@type': 'ImageObject', url: business.logo } };

const homeDescription = 'KB Solar Energy - ผู้เชี่ยวชาญ Solar Cell Hybrid ระบบโซลาร์เซลล์ไฮบริด On-Grid Off-Grid ครบวงจร ติดตั้งโดยทีมวิศวกรมืออาชีพ รับประกันงาน คืนทุนไว 4-6 ปี';
const pages = [{
  url: '/', file: 'index.html', title: HOME_TITLE, description: homeDescription, image: '/media/share/kb-solar.jpg', type: 'website',
  // Shown when the link is shared in LINE or Facebook, where long titles get cut
  shareTitle: 'KB Solar Energy รับติดตั้งโซลาร์เซลล์ บ้านและโรงงาน',
  shareDescription: `ออกแบบและติดตั้งโดยครูบอลและทีมช่าง ดูผลงานจริง ${projects.length} งาน พร้อมราคาเริ่มต้น`,
  schema: [business, { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'KB Solar Energy', url: `${SITE}/`, inLanguage: 'th', publisher: { '@id': business['@id'] } }],
}];
const sharePicture = (slug, url) => {
  const image = `/media/share/${slug}.jpg`;
  if (!fs.existsSync(path.join(build, image))) throw new Error(`No share picture for ${url}: add it to scripts/build-media.js if it is a post, then run npm run media`);
  return image;
};
const trail = (...steps) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['หน้าหลัก', '/'], ...steps].map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })),
});
for (const post of blogPosts) {
  const article = blogContent[post.slug]?.th;
  const title = article?.title || post.title.th;
  const url = `/blog/${post.slug}`;
  const image = sharePicture(post.slug, url);
  pages.push({
    url, file: `blog/${post.slug}/index.html`, title: `${title} | KB Solar Energy`, description: post.description.th, image, type: 'article',
    schema: [{
      '@type': post.news ? 'NewsArticle' : 'Article', headline: title, description: post.description.th,
      image: `${SITE}${image}`, mainEntityOfPage: `${SITE}${url}`, inLanguage: 'th',
      ...(article && { datePublished: '2025-03-12', author: { '@type': 'Person', name: 'Anuson Patthaisong', jobTitle: 'ผู้เชี่ยวชาญด้านพลังงานแสงอาทิตย์', worksFor: { '@id': business['@id'] } } }),
      ...(post.news && { author: { '@id': business['@id'] } }),
      publisher,
    }, trail([title, url])],
  });
}

pages.push({
  url: '/blog', file: 'blog/index.html', title: 'บทความโซลาร์เซลล์ ราคา สิทธิจากรัฐ และการเลือกระบบ | KB Solar Energy', type: 'website', image: '/media/share/kb-solar.jpg',
  description: 'รวมบทความและข่าวจาก KB Solar Energy เรื่องราคาติดตั้งโซลาร์เซลล์ เงินสนับสนุนและภาษี แบตเตอรี่ และการเลือกระบบให้เหมาะกับบ้าน',
  schema: [trail(['บทความ', '/blog'])],
});
for (const g of guides) {
  const url = `/blog/${g.slug}`;
  const image = sharePicture(g.slug, url);
  pages.push({
    url, file: `blog/${g.slug}/index.html`, title: `${g.title.th} | KB Solar Energy`, description: g.description.th, image, type: 'article',
    schema: [{
      '@type': 'Article', headline: g.title.th, description: g.description.th, abstract: g.answer.th, image: SITE + image, mainEntityOfPage: SITE + url, inLanguage: 'th',
      datePublished: g.published, dateModified: g.updated, author: { '@id': business['@id'] }, publisher, citation: g.sources.map(([, link]) => link),
    }, trail(['บทความ', '/blog'], [g.title.th, url])],
  });
}

const jobList = (name, url, list) => ({
  '@type': 'CollectionPage', name, url: SITE + url, inLanguage: 'th', about: { '@id': business['@id'] },
  mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: projectHeading(p).th, url: `${SITE}/projects/${p.slug}` })) },
});
const allJobs = 'ผลงานติดตั้งโซลาร์เซลล์';
pages.push({
  url: '/projects', file: 'projects/index.html', title: `${allJobs} ${projects.length} งาน บ้าน โรงงาน โรงแรม | KB Solar Energy`, type: 'website', image: '/media/share/kb-solar.jpg',
  description: `ดูผลงานติดตั้งโซลาร์เซลล์จริง ${projects.length} งานของ KB Solar Energy ขนาด ${sizeRange(projects)} kWp พร้อมรูปหน้างาน อุปกรณ์ที่ใช้ และค่าไฟที่ลดได้ แยกตามจังหวัด`,
  schema: [jobList(allJobs, '/projects', projects), trail([allJobs, '/projects'])],
});
for (const area of provincePages) {
  const url = `/projects/province/${area.slug}`;
  const name = `ติดตั้งโซลาร์เซลล์ ${area.name}`;
  const home = area.slug === korat.slug;
  pages.push({
    url, file: `${url.slice(1)}/index.html`, title: home ? korat.pageTitle : `${name} ผลงานจริง ${area.projects.length} งาน | KB Solar Energy`, type: 'website',
    image: sharePicture(area.projects[0].slug, url),
    description: home ? korat.pageDescription(area.projects.length) : `รับติดตั้งโซลาร์เซลล์ใน${area.name} ดูผลงานจริง ${area.projects.length} งาน ขนาด ${sizeRange(area.projects)} kWp พร้อมรูปหน้างาน อุปกรณ์ที่ใช้ และค่าไฟที่ลดได้ โทร 087-250-0566`,
    schema: [jobList(name, url, area.projects), trail([allJobs, '/projects'], [name, url]), ...(home ? [
      business,
      { '@type': 'Service', serviceType: 'ติดตั้งโซลาร์เซลล์', name: 'รับติดตั้งโซลาร์เซลล์ โคราช', url: SITE + url, provider: { '@id': business['@id'] }, areaServed: { '@type': 'AdministrativeArea', name: 'จังหวัดนครราชสีมา' } },
      { '@type': 'FAQPage', mainEntity: korat.faq.map(({ q, a }) => ({ '@type': 'Question', name: q.th, acceptedAnswer: { '@type': 'Answer', text: a.th } })) },
    ] : [])],
  });
}
for (const [page, serviceType] of [[ev, 'ติดตั้งโซลาร์เซลล์พร้อมที่ชาร์จรถ EV และระบบ 3 เฟส'], [businessPage, 'ติดตั้งโซลาร์เซลล์สำหรับโรงงาน โรงแรม ร้านค้า และสำนักงาน'], [addBattery, 'เพิ่มแบตเตอรี่ให้ระบบโซลาร์เซลล์เดิม']]) {
  const url = `/${page.slug}`;
  pages.push({
    url, file: `${page.slug}/index.html`, title: page.pageTitle, description: page.pageDescription, type: 'website', image: sharePicture(page.slug, url),
    schema: [
      { '@type': 'Service', serviceType, name: page.title.th, description: page.pageDescription, url: SITE + url, provider: { '@id': business['@id'] }, areaServed: business.areaServed },
      business,
      { '@type': 'FAQPage', mainEntity: page.faq.map(({ q, a }) => ({ '@type': 'Question', name: q.th, acceptedAnswer: { '@type': 'Answer', text: a.th } })) },
      trail([page.title.th, url]),
    ],
  });
}
for (const job of projects) {
  const url = `/projects/${job.slug}`;
  const name = projectHeading(job).th;
  const area = provincePage(job.location);
  pages.push({
    url, file: `projects/${job.slug}/index.html`, title: `${name} ${job.systemSize} kWp | KB Solar Energy`, type: 'article',
    image: sharePicture(job.slug, url),
    description: `${job.description.th} ติดตั้งจริงที่${job.location.replace('ประเทศ', '')} ดูรูปหน้างาน อุปกรณ์ และการรับประกัน`,
    schema: [{
      '@type': 'Article', headline: name, description: job.description.th, image: job.images.map((src) => SITE + src),
      datePublished: postedOn(job), mainEntityOfPage: SITE + url, inLanguage: 'th', author: { '@id': business['@id'] },
      contentLocation: { '@type': 'Place', name: job.location },
      publisher,
    }, trail([allJobs, '/projects'], ...(area ? [[area.name, `/projects/province/${area.slug}`]] : []), [name, url])],
  });
}
for (const key of ['url', 'title', 'description']) {
  const seen = new Set();
  for (const p of pages) { if (seen.has(p[key])) throw new Error(`Two pages share the ${key} "${p[key]}"`); seen.add(p[key]); }
}
pages.push({ url: '/404', file: '404.html', title: 'ไม่พบหน้านี้ | KB Solar Energy', description: homeDescription, image: '/media/share/kb-solar.jpg', type: 'website', noindex: true });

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
  meta('og:type', page.type); meta('og:url', SITE + page.url); meta('og:title', page.shareTitle || page.title);
  meta('og:description', page.shareDescription || page.description); meta('og:image', SITE + page.image); meta('og:image:alt', page.title);
  meta('twitter:url', SITE + page.url); meta('twitter:title', page.shareTitle || page.title); meta('twitter:description', page.shareDescription || page.description); meta('twitter:image', SITE + page.image);
  if (page.url !== '/') html = html.replace(/<link rel="preload" as="image"[^>]*sky-(?:2000|phone)[^>]*>|<link rel="preload"[^>]*(?:teacher|kruball-720)\.webp[^>]*>/g, '');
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
