/**
 * The words of the site, ready to render: facts filled in from src/config/site.ts and Polish
 * typography applied. Components read words only from here: getCopy(lang).
 */
import { site, isProduction } from '../config/site';
import type { Copy, Lang } from './types';
import { pl } from './pl';
import { en } from './en';
import { formatPrice, plural } from '../lib/format';
import { typo } from '../lib/typo';

export type { Copy, Lang } from './types';

const RAW: Record<Lang, Copy> = { pl, en };

/** Bracketed stand-ins for facts I still owe. They never ship: the launch guard checks the output. */
const OWED: Record<Lang, { reply: string; booking: string }> = {
  pl: { reply: '[czas odpowiedzi]', booking: '[link]' },
  en: { reply: '[reply time]', booking: '[link]' },
};

type PackageKey = keyof typeof site.packages;
const isPackage = (k: string): k is PackageKey => k in site.packages;

/** Runtime placeholders the page fills itself, such as "Etap {n} z {m}". Left as they are. */
const PAGE_TOKENS = new Set(['n', 'm', 'name']);

function fact(lang: Lang, token: string): string {
  const [head = '', ...forms] = token.split('|');
  const [name = '', arg = ''] = head.split(':');
  switch (name) {
    case 'km':
      return String(site.radiusKm);
    case 'min':
      return String(site.auditMinutes);
    case 'ig':
      return site.instagram.handle;
    case 'domain':
      return site.domain;
    case 'reply':
      return site.replyTime?.[lang] ?? OWED[lang].reply;
    case 'booking':
      return site.bookingUrl ?? OWED[lang].booking;
    case 'price': {
      const value = (site.prices as Record<string, number | null>)[arg];
      if (value === undefined) throw new Error(`Unknown price "${arg}" in copy`);
      if (value === null) throw new Error(`Copy states the price "${arg}", but it is not published in site.ts`);
      return formatPrice(value, lang);
    }
    case 'n':
    case 'per':
    case 'carousels': {
      if (!isPackage(arg)) throw new Error(`Unknown package "${arg}" in copy`);
      const count = site.packages[arg][name];
      return forms.length ? `${count} ${plural(count, forms, lang)}` : String(count);
    }
    default:
      throw new Error(`Unknown fact {${token}} in the ${lang} copy`);
  }
}

function fillString(lang: Lang, s: string): string {
  return s.replace(/\{([^{}]+)\}/g, (whole, token: string) => (PAGE_TOKENS.has(token) ? whole : fact(lang, token)));
}

function deepMap<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === 'string') return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => deepMap(v, fn)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepMap(v, fn)])) as T;
  }
  return value;
}

const cache = new Map<Lang, Copy>();

export function getCopy(lang: Lang): Copy {
  let c = cache.get(lang);
  if (!c) {
    c = deepMap(RAW[lang], (s) => typo(fillString(lang, s), lang));
    cache.set(lang, c);
  }
  return c;
}

/** "Etap {n} z {m}" -> "Etap 4 z 9". */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, k: string) => (k in values ? String(values[k]) : whole));
}

/** The legal line for the footer: the real details, the stand-in in dev and preview, or nothing. */
export function legalLine(lang: Lang): string | null {
  if (site.legal) return typo(site.legal[lang], lang);
  return isProduction ? null : getCopy(lang).footer.legal;
}
