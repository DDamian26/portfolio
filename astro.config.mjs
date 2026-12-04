// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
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

export default defineConfig({
  site: 'https://www.damiankaczor.com',
  output: 'static',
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
  integrations: [launchGuard()],
});
