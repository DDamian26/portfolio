// Launch guard. After every build it lists what still blocks launch (LAUNCH-CHECKLIST.md).
// A production build fails while anything is open. Preview and dev builds only warn.
// Filled in fully in a later step; for now it reports bracketed stand-ins left in the output.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : [];
  });
}

export function launchGuard() {
  return {
    name: 'launch-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const env = process.env.SITE_ENV ?? process.env.VERCEL_ENV ?? 'production';
        const root = fileURLToPath(dir);
        const open = [];
        for (const file of htmlFiles(root)) {
          const text = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
          const found = text.match(/\[(?:[A-ZĄĆĘŁŃÓŚŹŻa-ząćęłńóśźż][^\]<>"]{1,200})\]/g);
          if (found) open.push(`Bracketed stand-in in ${file.slice(root.length)}: ${[...new Set(found)].join(', ')}`);
        }
        if (!open.length) return logger.info('Launch guard: nothing open.');
        const list = open.map((l) => `  - ${l}`).join('\n');
        if (env === 'production') throw new Error(`Launch guard: this production build has open launch blockers:\n${list}`);
        logger.warn(`Launch guard (${env} build, not failing):\n${list}`);
      },
    },
  };
}
