import type { Lang } from '../content/types';

const NBSP = ' ';

/** 3000 -> "3 000 zł" in Polish (non-breaking spaces), "3,000 PLN" in English. */
export function formatPrice(value: number, lang: Lang): string {
  const digits = Math.round(value).toString();
  if (lang === 'pl') {
    // Polish groups thousands with a space even in four-digit numbers here: "3 000 zł".
    const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
    return `${grouped}${NBSP}zł`;
  }
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${grouped}${NBSP}PLN`;
}

/**
 * Picks the word form for a count. English takes [one, many].
 * Polish takes [one, few, many]: 1 rolka, 2 rolki, 5 rolek, 12 rolek, 22 rolki.
 */
export function plural(count: number, forms: readonly string[], lang: Lang): string {
  const [one = '', few = '', many = few] = forms;
  if (lang === 'en' || forms.length < 3) return count === 1 ? one : few;
  if (count === 1) return one;
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/** 41 -> "0:41". */
export function clock(seconds: number): string {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** 1 -> "01". */
export function two(n: number): string {
  return String(n).padStart(2, '0');
}
