// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import vercel from '@astrojs/vercel';
import { rmdirSync, rmSync } from 'node:fs';
import { launchGuard } from './scripts/launch-guard.mjs';

/** @typedef {{ src: [string]; weight: number; style: 'normal' }} Variant */

/**
 * One local family, subset WOFF2 from scripts/fonts.py, with metric fallbacks on Arial.
 * @param {string} name
 * @param {[number, ...number[]]} weights
 * @param {string} cssVariable
 */
const fonts = (name, weights, cssVariable) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks: ['Arial', 'sans-serif'],
  display: /** @type {const} */ ('swap'),
  options: {
    variants: /** @type {[Variant, ...Variant[]]} */ (
      weights.map((w) => ({
        src: [`./src/assets/fonts/${name.replace(' ', '')}-${w}.woff2`],
        weight: w,
        style: /** @type {const} */ ('normal'),
      }))
    ),
  },
});

/**
 * The styleguide's test video (public/media/fixture/, from `npm run media -- --fixture`) never ships:
 * the production build drops it, before and after the adapter copies the files for Vercel.
 * @returns {import('astro').AstroIntegration}
 */
const dropFixture = () => ({
  name: 'drop-fixture',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if ((process.env.SITE_ENV ?? process.env.VERCEL_ENV ?? 'production') !== 'production') return;
      for (const base of [dir, new URL('./.vercel/output/static/', import.meta.url)]) {
        rmSync(new URL('media/fixture/', base), { recursive: true, force: true });
        try {
          rmdirSync(new URL('media/', base)); // only when nothing else is in it
        } catch {
          /* real samples are there, or the folder never existed */
        }
      }
    },
  },
});

export default defineConfig({
  site: 'https://www.damiankaczor.com',
  // Every page is static. Only /api/audit runs on the server (a Vercel function), through the
  // official adapter. Vercel picks up the adapter's .vercel/output, so no host setting changes.
  output: 'static',
  adapter: vercel(),
  env: {
    // Read at request time by src/pages/api/audit.ts. Set them in Vercel, never in the repo.
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      AUDIT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      AUDIT_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Scoped styles add no specificity, so the cascade matches design-reference/assets/site.css.
  scopedStyleStrategy: 'where',
  compressHTML: true,
  i18n: {
    locales: ['pl', 'en'],
    defaultLocale: 'pl',
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    fonts('Inter Tight', [500, 600, 700], '--font-tight'),
    fonts('Inter', [400, 500, 600], '--font-inter'),
  ],
  devToolbar: { enabled: false },
  integrations: [dropFixture(), launchGuard()],
});
