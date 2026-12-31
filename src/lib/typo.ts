import type { Lang } from '../content/types';

/**
 * Typography done at build time.
 * Polish: single-letter words (a, i, o, u, w, z) are tied to the next word with a non-breaking
 * space, so no line ends on one of them.
 * Both languages: a number stays on the same line as its unit (4 000 zł, 15 minut, 20 km), and
 * "+ 20" stays together.
 */
const NBSP = ' ';
const SINGLE = /(?<=^|[\s („"])([aiouwzAIOUWZ]) +/g;
const UNITS = [
  'zł', 'PLN', 'km', 's', 'min', 'minut', 'minuty', 'minutes?', 'godzin', 'godziny', 'godzinę', 'hours?',
  'lat', 'lata', 'years?', 'dni', 'dzień', 'days?', 'tygodni', 'weeks?',
  'rolka', 'rolki', 'rolek', 'rolkach', 'reels?', 'karuzela', 'karuzele', 'karuzel', 'carousels?', 'z',
];
const NUMBER_UNIT = new RegExp(`(\\d) +(?=(?:${UNITS.join('|')})(?![\\p{L}\\d]))`, 'gu');
/** A straight apostrophe inside a word becomes the curved one: King’s, I’m. */
const APOSTROPHE = /(?<=\p{L})'(?=\p{L})/gu;
const PLUS = /\+ +(?=\d)/g;

export function typo(text: string, lang: Lang): string {
  let s = text.replace(NUMBER_UNIT, `$1${NBSP}`).replace(PLUS, `+${NBSP}`).replace(APOSTROPHE, '’');
  if (lang === 'pl') s = s.replace(SINGLE, `$1${NBSP}`);
  return s;
}
