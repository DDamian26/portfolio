import type { Lang } from '../content/types';

/** Every page in both languages. Each page links to its counterpart. /realizacje/ is reserved for case studies later. */
export const routes = {
  home: { pl: '/', en: '/en/' },
  thanks: { pl: '/dziekuje/', en: '/en/thank-you/' },
  privacy: { pl: '/polityka-prywatnosci/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

export const other = (lang: Lang): Lang => (lang === 'pl' ? 'en' : 'pl');
