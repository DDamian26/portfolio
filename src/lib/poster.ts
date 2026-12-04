/**
 * Build-time only: the size of a poster in public/, so the page can set width and height on it
 * (brief, section 9). Never import this from a browser script.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

export async function posterSize(path: string, fallback: { width: number; height: number }) {
  const file = join(process.cwd(), 'public', path);
  if (!existsSync(file)) {
    console.warn(`Poster missing: public${path}. Run npm run media.`);
    return fallback;
  }
  const meta = await imageMetadata(readFileSync(file), path);
  return { width: meta.width ?? fallback.width, height: meta.height ?? fallback.height };
}
