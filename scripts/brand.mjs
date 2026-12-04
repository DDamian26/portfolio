// npm run brand: the share images and the icons, photographed from the build (brief, section 10).
//
// Opens /brand/pl/, /brand/en/, /brand/icon/ and /brand/touch/ (src/pages/brand/[card].astro) in a
// real browser and writes:
//   public/og/pl.png and public/og/en.png   the Open Graph images, 1200 by 630
//   public/favicon.ico                      16, 32 and 48 pixels, from the DK mark
//   public/apple-touch-icon.png             180 pixels, square
// The pages exist in preview builds only, so build one first:
//   npm run build:preview && npm run brand
// Run it again after a change to the H1, the tiles, the colours or the fonts, and commit the files.
import { createServer } from 'node:http';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import { builtPages, serveFrom } from './serve.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const pub = join(root, 'public');

if (!existsSync(join(builtPages, 'brand', 'pl', 'index.html'))) {
  console.error('No preview build with /brand/ pages. Run: npm run build:preview');
  process.exit(1);
}

const server = createServer((req, res) => serveFrom(builtPages, req, res));
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();

async function shoot(path, width, height, transparent = false) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ omitBackground: transparent });
  await page.close();
  return png;
}

/** An .ico file that holds PNG images, which every current browser reads. */
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, at);
    head.writeUInt8(size >= 256 ? 0 : size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.data)]);
}

try {
  mkdirSync(join(pub, 'og'), { recursive: true });
  for (const lang of ['pl', 'en']) {
    const png = await shoot(`/brand/${lang}/`, 1200, 630);
    await sharp(png).png({ compressionLevel: 9, palette: false }).toFile(join(pub, 'og', `${lang}.png`));
    console.log(`public/og/${lang}.png`);
  }
  const icon = await shoot('/brand/icon/', 512, 512, true);
  const sizes = await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await sharp(icon).resize(size, size, { kernel: 'lanczos3' }).png().toBuffer() })));
  writeFileSync(join(pub, 'favicon.ico'), ico(sizes));
  console.log('public/favicon.ico');
  const touch = await shoot('/brand/touch/', 512, 512);
  await sharp(touch).resize(180, 180, { kernel: 'lanczos3' }).png().toFile(join(pub, 'apple-touch-icon.png'));
  console.log('public/apple-touch-icon.png');
} finally {
  await browser.close();
  server.close();
}
