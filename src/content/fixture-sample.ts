/**
 * A synthetic sample for /styleguide/ only. It tests the player: it is not a client reel and it never
 * appears on the home page. `npm run media -- --fixture` makes its files in public/media/fixture/
 * from ffmpeg test signals: the raw footage is 16 seconds of landscape picture with its own clock,
 * and the edit is 10 seconds cut from it (0 to 4 s, then 7 to 13 s) and cropped to 9:16, showing
 * both clocks. Holding the edit shows the original at the same clock, which checks the sync pairs.
 * The production build drops public/media/fixture/ (astro.config.mjs).
 */
import type { Sample } from './samples';

export const fixtureSample: Sample = {
  id: 'fixture',
  niche: 'other',
  cleared: false,
  edit: { src: '/media/fixture/edit.mp4', poster: '/media/fixture/edit.webp', seconds: 10 },
  raw: { src: '/media/fixture/raw.mp4', poster: '/media/fixture/raw.webp', seconds: 16 },
  sync: [
    [0, 0],
    [4, 7],
  ],
  sentence: {
    pl: 'Próbka testowa: sprawdza odtwarzacz, nie montaż.',
    en: 'A test sample: it checks the player, not the edit.',
  },
  moments: [
    { at: 1, title: { pl: 'Początek', en: 'Start' }, text: { pl: 'Oba zegary pokazują ten sam czas.', en: 'Both clocks show the same time.' } },
    { at: 4, title: { pl: 'Cięcie', en: 'Cut' }, text: { pl: 'Tu montaż pomija 3 sekundy oryginału.', en: 'Here the edit skips 3 seconds of the original.' } },
    { at: 8, title: { pl: 'Sprawdzenie', en: 'Check' }, text: { pl: 'Przytrzymaj: oryginał pokaże ten sam zegar.', en: 'Hold: the original shows the same clock.' } },
  ],
  captions: { pl: '/media/fixture/edit.pl.vtt', en: '/media/fixture/edit.en.vtt' },
  transcript: {
    pl: 'Ta próbka nie ma mowy. Słychać tylko ton testowy: wyższy w montażu, niższy w oryginale.',
    en: 'This sample has no speech. You hear only a test tone: higher in the edit, lower in the original.',
  },
  posterAt: { edit: 2, raw: 2 },
};
