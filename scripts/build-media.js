/**
 * Builds web-sized photographs into public/media (job photos are read from photos/projects):
 *   - media/work/<date>-<n>.webp: every project photo listed in src/data/projects.js except
 *     the first of each job (the post's promo poster), with the contact strip that the Facebook
 *     posts carry along their bottom cut off (the lowest 12.8%), up to 1600px wide,
 *     an 800px copy in media/work/sm for cards and phones, and a 480px copy in media/work/xs for small cards
 *   - media/sky-1200.webp, media/sky-2000.webp: the hero background at two widths
 *   - media/sky-phone.webp: the part of that background a phone shows
 *   - media/steps/<name>.webp: one picture per working step, cut out of the collages in public/Process
 *   - media/services/<name>.webp: the service cards
 *   - media/scene/<name>.webp: large photos for full-width areas, at full size, strip cut off, one tone,
 *     and a 1000px copy in media/scene/sm for phones
 * Run after adding a project:  npm run media
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const pub = path.join(root, 'public');
const out = path.join(pub, 'media');
const KEEP = 0.872; // keep the top 87.2% of a post photo

// The original job photos live in photos/projects, outside public, so they are not published with the site.
const source = (webPath) => {
  const file = path.join(webPath.startsWith('/projects/') ? path.join(root, 'photos') : pub, webPath.replace(/^\//, ''));
  const jpg = file.replace(/\.webp$/, '.jpg');
  return fs.existsSync(jpg) ? jpg : file;
};

async function save(input, dest, width, { crop = false, quality = 78 } = {}) {
  let img = sharp(input).rotate();
  if (crop) {
    const { width: w, height: h } = await img.metadata();
    img = img.extract({ left: 0, top: 0, width: w, height: Math.round(h * KEEP) });
  }
  await img.resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 }).toFile(dest);
}

async function main() {
  for (const size of ['sm', 'xs']) fs.mkdirSync(path.join(out, 'work', size), { recursive: true });
  const code = fs.readFileSync(path.join(root, 'src/data/projects.js'), 'utf8');
  const photos = [...new Set(code.match(/\/projects\/[^'"/]+\/\d+\.webp/g))]
    .map((p) => ({ p, date: p.split('/')[2], n: Number(p.split('/')[3].split('.')[0]) }))
    .filter((x) => x.n >= 2);
  for (const x of photos) {
    const dest = path.join(out, 'work', `${x.date}-${x.n}.webp`);
    const small = path.join(out, 'work', 'sm', `${x.date}-${x.n}.webp`);
    if (!fs.existsSync(dest)) await save(source(x.p), dest, 1600, { crop: true, quality: 84 });
    if (!fs.existsSync(small)) await save(source(x.p), small, 800, { crop: true, quality: 82 });
    const card = path.join(out, 'work', 'xs', `${x.date}-${x.n}.webp`);
    if (!fs.existsSync(card)) await save(dest, card, 480, { quality: 82 });
  }
  const hero = source('/projects/12-05-2025/4.webp');
  await save(hero, path.join(out, 'sky-1200.webp'), 1200, { quality: 82, crop: true });
  await save(hero, path.join(out, 'sky-2000.webp'), 2000, { quality: 82, crop: true });
  // Phones see about half the width of the photo: keep 65% of it, placed so that object-position 70% still fits
  const full = await sharp(path.join(out, 'sky-2000.webp')).metadata();
  const w = Math.round(full.width * 0.65);
  await sharp(path.join(out, 'sky-2000.webp')).extract({ left: Math.round(full.width * 0.245), top: 0, width: w, height: full.height })
    .resize({ width: 1100 }).webp({ quality: 80, effort: 6 }).toFile(path.join(out, 'sky-phone.webp'));
  await save(path.join(pub, 'teacher.webp'), path.join(out, 'kruball-720.webp'), 720, { quality: 82 }); // hero cut-out on phones
  fs.mkdirSync(path.join(out, 'steps'), { recursive: true });
  const panes = {
    survey: ['Survey', 604, 2, 594, 452],
    load: ['Load Analysis', 656, 2, 542, 574],
    simulation: ['System Simulation', 536, 372, 662, 522],
    monitoring: ['Monitoring', 2, 2, 686, 584],
  };
  for (const [name, [file, left, top, width, height]] of Object.entries(panes)) {
    await sharp(path.join(pub, 'Process', `${file}.webp`))
      .extract({ left, top, width, height })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(out, 'steps', `${name}.webp`));
  }
  fs.mkdirSync(path.join(out, 'scene', 'sm'), { recursive: true });
  const scenes = {
    roof: '28-4-2025/4', aerial: '10-11-2025/4', home: '29-09-2025/3', cabinet: '5-05-2025/4', roofers: '9-05-2025/3', team: '12-12-2025/3', kruball: '25-07-2025/4',
    garage: '30-12-2025/4', survey: '7-05-2025/5', load: '12-05-2025/5', layout: '27-10-2025/5', install: '24-11-2025/5', monitor: '2-09-2025/4',
  };
  for (const [name, file] of Object.entries(scenes)) {
    const input = source(`/projects/${file}.webp`);
    const { width, height } = await sharp(input).metadata();
    await sharp(input)
      .extract({ left: 0, top: 0, width, height: Math.round(height * 0.865) })
      .modulate({ saturation: 0.86 }) // the phone photos are over-saturated in different ways; this evens them out
      .resize({ width: 2000, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(out, 'scene', `${name}.webp`));
    await save(path.join(out, 'scene', `${name}.webp`), path.join(out, 'scene', 'sm', `${name}.webp`), 1000, { quality: 80 });
  }
  // Pictures shown when a link is shared (LINE and Facebook), 1200x630 jpg
  fs.mkdirSync(path.join(out, 'share'), { recursive: true });
  const guideImages = Object.fromEntries([...fs.readFileSync(path.join(root, 'src/data/guides.js'), 'utf8').matchAll(/slug: '([^']+)',[\s\S]*?image: '\/([^']+)'/g)].map((m) => [m[1], m[2]]));
  const share = {
    'kb-solar': '../photos/share/site.jpg', // team photo with the name; the middle square must work alone, LINE crops to it
    'rracks-solarhub-event': 'Blog/solar-house-1.jpg',
    'solar-design-kasetsart-lvtopsun': 'Blog/lvtopsun-kasetsart.png',
    'solar-user-training': ['Blog/training-solar.png', 190], // tall photos: where the crop starts, so the face stays in
    'bess-hybrid-125kw-261kwh': ['Blog/bess-hybrid-ci.png', 145],
    'on-grid-solar-system': 'Blog/0n-grid.webp',
    'off-grid-solar-system': 'media/work/14-07-2025-4.webp',
    'hybrid-solar-system': 'media/work/27-10-2025-4.webp',
    'solar-ev-3-phase': 'media/work/16-07-2026-2-2.webp',
    'add-battery-to-solar': 'media/work/28-07-2025-3.webp',
    'solar-factory-hotel-shop': 'media/work/5-05-2025-3.webp',
    ...guideImages,
  };
  for (const [name, file] of Object.entries(share)) {
    const [src, top] = [].concat(file);
    let img = sharp(path.join(pub, src));
    if (top) img = img.extract({ left: 0, top, width: 443, height: 233 });
    await img.resize(1200, 630, { fit: 'cover' }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(out, 'share', `${name}.jpg`));
  }
  // The same for every project page: its first job photo
  const jobs = [...code.matchAll(/slug: '([^']+)'[^\n]*date: '([^']+)',(?: lead: (\d))?/g)];
  for (const [, slug, date, lead = 2] of jobs) {
    const dest = path.join(out, 'share', `${slug}.jpg`);
    if (!fs.existsSync(dest)) await sharp(path.join(out, 'work', `${date}-${lead}.webp`)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }).toFile(dest);
  }
  fs.mkdirSync(path.join(out, 'services'), { recursive: true });
  const services = {
    residential: 'Solar Rooftop - Residential',
    commercial: 'Solar Rooftop - Commercial',
    industrial: 'Solar Rooftop - Industrial',
    installation: 'Installation & Commissioning',
    monitoring: 'Monitoring & Maintenance',
  };
  for (const [name, file] of Object.entries(services)) {
    await save(path.join(pub, 'services', `${file}.jpg`), path.join(out, 'services', `${name}.webp`), 1200, { quality: 82 });
  }
  // The design card shows one of our own roofs, seen from above
  await save(source('/projects/27-10-2025/3.webp'), path.join(out, 'services', 'design.webp'), 1200, { crop: true, quality: 82 });
  console.log(`media: ${photos.length} project photos`);
}

main().catch((e) => { console.error(e); process.exit(1); });
