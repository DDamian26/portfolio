// Launch guard (brief, section 11). After every build it lists what still stands between the build
// and launch, in plain words, with the item numbers of LAUNCH-CHECKLIST.md.
//
// Blockers: form delivery, the company details, the privacy policy review (from src/lib/launch.ts,
// which the build writes into launch-state.json), and any bracketed stand-in left in a page.
// A production build fails while a blocker is open. Preview builds only warn.
// "Open, your decision" items (the empty showcase and feedback sections, the booking link) are
// reported and never fail a build.
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const STATE = 'launch-state.json';
const BRACKETED = /\[(?:[A-ZĄĆĘŁŃÓŚŹŻa-ząćęłńóśźż][^\]<>"]{1,200})\]/g;

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith('.html') ? [p] : [];
  });
}

/** dist/client/en/privacy/index.html -> /en/privacy/ */
const pagePath = (root, file) => `/${file.slice(root.length).split(sep).filter(Boolean).join('/')}`.replace(/index\.html$/, '').replace(/\.html$/, '/');

export function launchGuard() {
  return {
    name: 'launch-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const statePath = join(root, STATE);
        if (!existsSync(statePath)) throw new Error(`Launch guard: ${STATE} is missing from the build, so nothing could be checked.`);
        const state = JSON.parse(readFileSync(statePath, 'utf8'));
        // Never served: remove it here and from the copy the Vercel adapter may already have made.
        rmSync(statePath, { force: true });
        rmSync(fileURLToPath(new URL(`./.vercel/output/static/${STATE}`, new URL('..', import.meta.url))), { force: true });

        const blockers = [...state.blockers];
        for (const file of htmlFiles(root)) {
          const path = pagePath(root, file);
          if (path.startsWith('/styleguide/') || path.startsWith('/brand/')) continue;
          const text = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
          const found = text.match(BRACKETED);
          if (found) blockers.push(`Bracketed stand-in on ${path}: ${[...new Set(found)].join(', ')}`);
        }

        const list = (items) => items.map((l) => `  - ${l}`).join('\n');
        const report = [
          blockers.length ? `Blockers (${blockers.length}):\n${list(blockers)}` : 'Blockers: none.',
          state.decisions.length ? `Open, your decision (never blocks):\n${list(state.decisions)}` : '',
        ]
          .filter(Boolean)
          .join('\n');
        if (state.env === 'production' && blockers.length) {
          throw new Error(`Launch guard: this production build stops here. LAUNCH-CHECKLIST.md says what each item needs.\n${report}`);
        }
        const head = `Launch guard (${state.env} build${blockers.length && state.env !== 'production' ? ', warning only' : ''}):\n${report}`;
        if (blockers.length) logger.warn(head);
        else logger.info(head);
      },
    },
  };
}
