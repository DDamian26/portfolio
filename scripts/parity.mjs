// npm run parity: the reference and the build side by side, one image per section.
//
// Opens design-reference/ and the built site (dist/) in a real browser at 390px and 1440px,
// with reduced motion so both show their finished state, and saves one image per section with
// the reference on the left and the build on the right, into parity-out/.
//
// Usage:
//   npm run build:preview && npm run parity
//   npm run parity -- --lang=pl,en --widths=390,1440 --sections=hero,packages
//
// Needs Playwright with Chromium (npx playwright install chromium) and sharp (installed with Astro).
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

const root = fileURLToPath(new URL('..', import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const langs = (args.lang ?? 'pl').split(',');
const widths = (args.widths ?? '390,1440').split(',').map(Number);
const only = args.sections ? new Set(args.sections.split(',')) : null;
const out = join(root, 'parity-out');

// Section name -> selector. Same selectors in the reference and the build.
const SECTIONS = [
  ['header', '.mast'],
  ['hero', '#top'],
  ['process', '#process'],
  ['work', '#work'],
  ['packages', '#packages'],
  ['where', '#where'],
  ['about', '#about'],
  ['voices', '#voices'],
  ['faq', '#faq'],
  ['audit', '#audit'],
  ['footer', '.foot'],
];

if (!existsSync(join(root, 'dist', 'index.html'))) {
  console.error('No build found. Run: npm run build:preview');
  process.exit(1);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
  const base = url.startsWith('/__ref/') ? join(root, 'design-reference') : join(root, 'dist');
  let p = normalize(join(base, url.replace(/^\/__ref/, '')));
  if (!p.startsWith(base)) return res.writeHead(403).end();
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream' });
  createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const pages = {
  pl: { ref: `${origin}/__ref/index.html`, build: `${origin}/` },
  en: { ref: `${origin}/__ref/en/index.html`, build: `${origin}/en/` },
};

async function capture(browser, url, width) {
  const scale = width < 600 ? 2 : 1;
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: scale, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const res = await page.goto(url, { waitUntil: 'networkidle' });
  if (!res || !res.ok()) throw new Error(`Could not open ${url}`);
  await page.evaluate(() => document.fonts.ready);
  // Lazy images (the portrait) load only near the viewport, and a full-page image does not scroll.
  // Walk down the page once, wait for every image, then go back to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
    scrollTo(0, 0);
  });
  // The phone bar is fixed to the viewport, so it would land on a random section in a full-page image.
  await page.addStyleTag({ content: '.bar{display:none!important}' });
  await page.waitForTimeout(300);
  const boxes = await page.evaluate((sections) => {
    const o = {};
    for (const [name, sel] of sections) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      o[name] = { x: 0, y: Math.round(r.top + scrollY), width: document.documentElement.clientWidth, height: Math.round(r.height) };
    }
    return o;
  }, SECTIONS);
  const shot = await page.screenshot({ fullPage: true });
  await ctx.close();
  return { shot, boxes, scale };
}

const label = (text, w) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40"><rect width="100%" height="100%" fill="black"/><text x="12" y="26" font-family="sans-serif" font-size="18" fill="white">${text}</text></svg>`);

async function crop(img, box, scale) {
  const meta = await sharp(img).metadata();
  const top = box.y * scale;
  const height = Math.min(box.height * scale, (meta.height ?? 0) - top);
  return sharp(img).extract({ left: 0, top, width: meta.width ?? 0, height }).png().toBuffer();
}

/** Share of pixels that differ noticeably, over the common area. A rough guide, not a verdict. */
async function diff(a, b) {
  const [ra, rb] = await Promise.all([sharp(a).raw().toBuffer({ resolveWithObject: true }), sharp(b).raw().toBuffer({ resolveWithObject: true })]);
  const w = Math.min(ra.info.width, rb.info.width);
  const h = Math.min(ra.info.height, rb.info.height);
  let bad = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ia = (y * ra.info.width + x) * ra.info.channels;
      const ib = (y * rb.info.width + x) * rb.info.channels;
      const d = Math.abs(ra.data[ia] - rb.data[ib]) + Math.abs(ra.data[ia + 1] - rb.data[ib + 1]) + Math.abs(ra.data[ia + 2] - rb.data[ib + 2]);
      if (d > 48) bad++;
    }
  }
  return { pct: (100 * bad) / (w * h), sameHeight: ra.info.height === rb.info.height, ha: ra.info.height, hb: rb.info.height };
}

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const report = [];
try {
  for (const lang of langs) {
    for (const width of widths) {
      const [ref, build] = await Promise.all([capture(browser, pages[lang].ref, width), capture(browser, pages[lang].build, width)]);
      let i = 0;
      for (const [name] of SECTIONS) {
        i++;
        if (only && !only.has(name)) continue;
        const a = ref.boxes[name];
        const b = build.boxes[name];
        const file = `${lang}-${width}-${String(i).padStart(2, '0')}-${name}.png`;
        if (!a && !b) continue;
        if (!a || !b) {
          report.push(`${file}: only in the ${a ? 'reference' : 'build'}`);
          continue;
        }
        const [ia, ib] = await Promise.all([crop(ref.shot, a, ref.scale), crop(build.shot, b, build.scale)]);
        const ma = await sharp(ia).metadata();
        const mb = await sharp(ib).metadata();
        const W = ma.width ?? 0;
        const gap = 24;
        const H = Math.max(ma.height ?? 0, mb.height ?? 0) + 40;
        await sharp({ create: { width: W * 2 + gap, height: H, channels: 3, background: { r: 255, g: 0, b: 255 } } })
          .composite([
            { input: label(`Reference  ${lang.toUpperCase()}  ${width}px  ${name}`, W), left: 0, top: 0 },
            { input: label(`Build  ${lang.toUpperCase()}  ${width}px  ${name}`, W), left: W + gap, top: 0 },
            { input: ia, left: 0, top: 40 },
            { input: ib, left: W + gap, top: 40 },
          ])
          .png()
          .toFile(join(out, file));
        const d = await diff(ia, ib);
        report.push(`${file}: ${d.pct.toFixed(2)}% pixels differ${d.sameHeight ? '' : `, height ${d.ha / ref.scale}px vs ${d.hb / build.scale}px`}`);
      }
    }
  }
} finally {
  await browser.close();
  server.close();
}
writeFileSync(join(out, 'report.txt'), report.join('\n') + '\n');
console.log(report.join('\n'));
console.log(`\nImages in ${out}`);
