// Fails the build when a hex colour appears anywhere in the source outside src/styles/tokens.css.
// Colours come only from tokens (brief, section 4). URL-encoded hex (%23...) counts too.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const ALLOWED = new Set(['src/styles/tokens.css']);
const EXT = /\.(astro|css|ts|tsx|js|mjs|svg|html)$/;
const HEX = /(?:#|%23)(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/g;

// A folder may be missing: git does not keep empty folders, so a fresh clone has no public/.
function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : EXT.test(name) ? [p] : [];
  });
}

const problems = [];
for (const file of [...walk(join(root, 'src')), ...walk(join(root, 'public'))]) {
  const rel = relative(root, file);
  if (ALLOWED.has(rel)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    // Section anchors (#audit, #faq) are not hex, so they never match.
    for (const m of line.matchAll(HEX)) problems.push(`${rel}:${i + 1}  ${m[0]}`);
  });
}

if (problems.length) {
  console.error('Hex colours found outside src/styles/tokens.css. Use a token instead:\n' + problems.map((p) => '  ' + p).join('\n'));
  process.exit(1);
}
console.log('Colour check: all colours come from tokens.css.');
