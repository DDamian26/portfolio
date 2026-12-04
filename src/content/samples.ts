/**
 * Showcase reels for "To samo nagranie. Dwie wersje." (brief, section 7).
 * Add one entry per reel and run `npm run media` (scripts/media.mjs, CLAUDE.md has the steps).
 * A sample with cleared: false is treated as absent everywhere except /styleguide/. Until one is
 * cleared, dev and preview builds show the three stand-in slates and the production build leaves the
 * section out (unless site.flags.showStandIns).
 *
 * File layout, as `npm run media` writes it into public/media/<id>/:
 *   edit.mp4 (720 by 1280), edit-540.mp4 (540 by 960), raw.mp4 (540 on its short side),
 *   edit.webp and raw.webp (posters), edit.pl.vtt and edit.en.vtt (captions, when given).
 * This file must not import anything: scripts/media.mjs reads it directly with Node.
 */
export type Sample = {
  id: string; // "lazienka-mokotow"
  niche: 'agency' | 'renovation' | 'other';
  cleared: boolean; // written permission from everyone shown or named
  edit: { src: string; poster: string; seconds: number };
  raw: { src: string; poster: string; seconds: number };
  sync?: [number, number][]; // [edit seconds, raw seconds] at the cuts
  sentence: { pl: string; en: string };
  moments: { at: number; title: { pl: string; en: string }; text: { pl: string; en: string } }[]; // three
  captions: { pl?: string; en?: string }; // VTT files for the edit
  transcript: { pl?: string; en?: string };
  /** Optional: the second each poster is taken from. Without it, 1 second in. */
  posterAt?: { edit?: number; raw?: number };
};

export const samples: Sample[] = []; // empty today

export const clearedSamples = (): Sample[] => samples.filter((s) => s.cleared);
