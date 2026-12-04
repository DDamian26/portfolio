// npm run preview: serves the built pages (dist/client) at http://localhost:4321.
// `astro preview` does not run with the Vercel adapter. The form endpoint needs `npm run dev`.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { createBrotliCompress } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
export const builtPages = existsSync(join(root, 'dist', 'client')) ? join(root, 'dist', 'client') : join(root, 'dist');

export const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.webmanifest': 'application/manifest+json' };

const COMPRESS = /^(text\/|application\/(json|xml|manifest)|image\/svg)/;

/**
 * Serves files from `base`, with directory index.html, the 404 page, byte ranges (video seeking
 * needs them) and brotli for text, as Vercel does, so speed checks see what visitors get.
 */
export function serveFrom(base, req, res) {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let p = normalize(join(base, url));
  if (!p.startsWith(base)) return res.writeHead(403).end();
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  let status = 200;
  if (!existsSync(p)) {
    p = join(base, '404.html');
    status = 404;
    if (!existsSync(p)) return res.writeHead(404).end('not found');
  }
  const type = TYPES[extname(p)] ?? 'application/octet-stream';
  const size = statSync(p).size;
  const range = status === 200 ? /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '') : null;
  if (range) {
    const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end || start >= size) return res.writeHead(416, { 'content-range': `bytes */${size}` }).end();
    res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
    return createReadStream(p, { start, end }).pipe(res);
  }
  if (COMPRESS.test(type) && /\bbr\b/.test(String(req.headers['accept-encoding'] ?? ''))) {
    res.writeHead(status, { 'content-type': type, 'content-encoding': 'br', vary: 'accept-encoding' });
    return createReadStream(p).pipe(createBrotliCompress()).pipe(res);
  }
  res.writeHead(status, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': size });
  createReadStream(p).pipe(res);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!existsSync(join(builtPages, 'index.html'))) {
    console.error('No build found. Run: npm run build:preview');
    process.exit(1);
  }
  const port = Number(process.env.PORT ?? 4321);
  createServer((req, res) => serveFrom(builtPages, req, res)).listen(port, () => console.log(`Serving ${builtPages} at http://localhost:${port}/`));
}
