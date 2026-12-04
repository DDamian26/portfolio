/**
 * How the before and after player picks its files (brief, section 9). The layout of public/media/
 * is in src/content/samples.ts.
 */
import type { Lang } from '../content/types';

/** Up to this width the page asks for the 540p edit, above it for the 720p edit. */
export const PHONE_MAX = 767;

/** The 540p edit sits next to the 720p one: edit.mp4 and edit-540.mp4. */
export const small = (src: string): string => src.replace(/\.mp4$/, '-540.mp4');

/** What mapTime needs from a sample. */
export type Timing = { edit: { seconds: number }; raw: { seconds: number }; sync?: [number, number][] | null | undefined };

/** Map an edit time to the raw footage, or back. Pairs are [edit seconds, raw seconds] at the cuts. */
export function mapTime(s: Timing, t: number, to: 'raw' | 'edit'): number {
  const pairs = s.sync?.length ? [...s.sync].sort((a, b) => a[0] - b[0]) : null;
  const max = to === 'raw' ? s.raw.seconds : s.edit.seconds;
  const clamp = (v: number) => Math.min(Math.max(v, 0), Math.max(max - 0.05, 0));
  if (!pairs) return clamp(to === 'raw' ? (t * s.raw.seconds) / s.edit.seconds : (t * s.edit.seconds) / s.raw.seconds);
  if (to === 'raw') {
    // Each cut starts a piece that runs at the same speed in both versions.
    let p = pairs[0] ?? [0, 0];
    for (const q of pairs) if (q[0] <= t) p = q;
    return clamp(p[1] + (t - p[0]));
  }
  // Back from the raw footage: find the piece that holds this moment. A moment that was cut out
  // goes to the start of the next piece.
  for (let i = 0; i < pairs.length; i++) {
    const [e, r] = pairs[i] ?? [0, 0];
    const end = (pairs[i + 1]?.[0] ?? s.edit.seconds) - e;
    if (t >= r && t < r + end) return clamp(e + (t - r));
  }
  const next = pairs.find((p) => p[1] > t);
  return clamp(next ? next[0] : s.edit.seconds);
}

/** The captions and transcript for a page, in its language or else in the other one. */
export function inLang<T>(v: { pl?: T; en?: T }, lang: Lang): { value: T; lang: Lang } | null {
  const other: Lang = lang === 'pl' ? 'en' : 'pl';
  if (v[lang] !== undefined) return { value: v[lang] as T, lang };
  if (v[other] !== undefined) return { value: v[other] as T, lang: other };
  return null;
}
