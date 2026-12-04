// One-time generator: design-reference/content/{pl,en}.json -> src/content/{pl,en}.ts
// It ran once on 4 December 2026. Since then src/content/pl.ts and en.ts are the source of the
// words: edit those, not the JSON. Kept for the record of how facts were moved into placeholders.
// Run again only on purpose: node scripts/gen-content.mjs --force (it overwrites both files).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const force = process.argv.includes('--force');

// Facts move out of the copy into src/config/site.ts. Each pair is [exact text, placeholder text].
const SUBS = {
  pl: [
    ['do 20 km od granic miasta', 'do {km} km od granic miasta'],
    ['Partner: 8 rolek za 3 000 zł netto. Bezpłatny audyt, 15 minut.', 'Partner: {n:partner|rolka|rolki|rolek} za {price:partner} netto. Bezpłatny audyt, {min} minut.'],
    ['Warszawa + 20 km i zdalnie', 'Warszawa + {km} km i zdalnie'],
    ['Partner, 8 rolek miesięcznie,', 'Partner, {n:partner|rolka|rolki|rolek} miesięcznie,'],
    ['3 000 zł netto', '{price:partner} netto'],
    ['w miesiącu, 2 co tydzień', 'w miesiącu, {per:partner} co tydzień'],
    ['15 minut online.', '{min} minut online.'],
    ['Partner: 8 rolek w miesiącu, 2 tygodniowo.', 'Partner: {n:partner|rolka|rolki|rolek} w miesiącu, {per:partner} tygodniowo.'],
    ['Po 2 w każdym tygodniu.', 'Po {per:partner} w każdym tygodniu.'],
    ['Dojazd do 20 km od granic Warszawy', 'Dojazd do {km} km od granic Warszawy'],
    ['200 zł netto za rolkę', '{price:editOwnFootage} netto za rolkę'],
    ['przy ponad 12 rolkach', 'przy ponad {n:plus} rolkach'],
    ['Dojazd powyżej 20 km od granic Warszawy', 'Dojazd powyżej {km} km od granic Warszawy'],
    ['Warszawa + 20 km', 'Warszawa + {km} km'],
    ['Dalej niż 20 km', 'Dalej niż {km} km'],
    ['20 km od granic miasta, dojazd w cenie', '{km} km od granic miasta, dojazd w cenie'],
    ['pierścień 20 km od granic miasta', 'pierścień {km} km od granic miasta'],
    ['dalej niż 20 km od Warszawy', 'dalej niż {km} km od Warszawy'],
    ['Bezpłatny audyt, 15 minut', 'Bezpłatny audyt, {min} minut'],
    ['15 minut online', '{min} minut online'],
    ['Instagram @damian__kaczor', 'Instagram @{ig}'],
    ['www.damiankaczor.com', '{domain}'],
    ['15 minut, online', '{min} minut, online'],
    ['15-minutowej', '{min}-minutowej'],
    ['[czas odpowiedzi]', '{reply}'],
    ['[link]', '{booking}'],
  ],
  en: [
    ['up to 20 km beyond the city limits', 'up to {km} km beyond the city limits'],
    ['Partner: 8 reels a month for 3,000 PLN net. Free 15-minute audit.', 'Partner: {n:partner|reel|reels} a month for {price:partner} net. Free {min}-minute audit.'],
    ['Warsaw + 20 km, remote everywhere else', 'Warsaw + {km} km, remote everywhere else'],
    ['Partner, 8 reels a month,', 'Partner, {n:partner|reel|reels} a month,'],
    ['3,000 PLN net', '{price:partner} net'],
    ['a month, 2 every week', 'a month, {per:partner} every week'],
    ['15 minutes online.', '{min} minutes online.'],
    ['Partner: 8 reels a month, 2 a week.', 'Partner: {n:partner|reel|reels} a month, {per:partner} a week.'],
    ['2 in each week.', '{per:partner} in each week.'],
    ["Travel up to 20 km beyond Warsaw's city limits", "Travel up to {km} km beyond Warsaw's city limits"],
    ['200 PLN net per reel', '{price:editOwnFootage} net per reel'],
    ['for more than 12 reels', 'for more than {n:plus} reels'],
    ["Travel more than 20 km beyond Warsaw's city limits", "Travel more than {km} km beyond Warsaw's city limits"],
    ['Warsaw + 20 km', 'Warsaw + {km} km'],
    ['Further than 20 km', 'Further than {km} km'],
    ['20 km beyond the city limits, travel included', '{km} km beyond the city limits, travel included'],
    ['a ring 20 km beyond the city limits', 'a ring {km} km beyond the city limits'],
    ["I'm more than 20 km from Warsaw", "I'm more than {km} km from Warsaw"],
    ['Free audit, 15 minutes', 'Free audit, {min} minutes'],
    ['15 minutes online', '{min} minutes online'],
    ['Instagram @damian__kaczor', 'Instagram @{ig}'],
    ['www.damiankaczor.com', '{domain}'],
    ['15 minutes, online', '{min} minutes, online'],
    ['the 15-minute online call', 'the {min}-minute online call'],
    ['[reply time]', '{reply}'],
    ['[link]', '{booking}'],
  ],
};

// Counts move into the copy as placeholders; prices and the price notes move to package level.
const ITEM_COUNTS = {
  pl: { rhythm: (k) => `{per:${k}|rolka|rolki|rolek} tygodniowo`, total: (k) => `{n:${k}|rolka|rolki|rolek} w miesiącu` },
  en: { rhythm: (k) => `{per:${k}|reel|reels} a week`, total: (k) => `{n:${k}|reel|reels} a month` },
};
const REEL_COUNT = { pl: (k) => `{n:${k}|rolka|rolki|rolek}`, en: (k) => `{n:${k}|reel|reels}` };
const WEEK_COUNT = { pl: (k) => `{per:${k}|rolka|rolki|rolek}`, en: (k) => `{per:${k}|reel|reels}` };

function substitute(lang, value, used) {
  if (typeof value === 'string') {
    let s = value;
    for (const [from, to] of SUBS[lang]) {
      if (s.includes(from)) { s = s.split(from).join(to); used.add(from); }
    }
    return s;
  }
  if (Array.isArray(value)) return value.map((v) => substitute(lang, v, used));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, substitute(lang, v, used)]));
  }
  return value;
}

function convert(lang) {
  const src = JSON.parse(readFileSync(new URL(`design-reference/content/${lang}.json`, root), 'utf8'));
  const used = new Set();
  const c = substitute(lang, src, used);
  const missed = SUBS[lang].filter(([from]) => !used.has(from)).map(([from]) => from);
  if (missed.length) throw new Error(`${lang}: these facts were not found in the copy: ${missed.join(' | ')}`);

  const quoted = src.packages.items.find((i) => !i.is_price);
  const priced = src.packages.items.find((i) => i.is_price);
  c.packages.price_note = priced.price_note;
  c.packages.quote = quoted.price;
  c.packages.quote_note = quoted.price_note;
  c.packages.items = c.packages.items.map((i) => ({
    key: i.key,
    name: i.name,
    rhythm: ITEM_COUNTS[lang].rhythm(i.key),
    total: ITEM_COUNTS[lang].total(i.key),
    cta: i.cta,
    rows: i.rows,
    channels: i.channels,
  }));
  c.hero.fig2 = [REEL_COUNT[lang]('partner'), c.hero.fig2[1]];
  c.process.weeks_get = [REEL_COUNT[lang]('partner'), c.process.weeks_get[1]];
  c.process.week_get = [WEEK_COUNT[lang]('partner'), c.process.week_get[1]];
  return c;
}

function header(lang) {
  const name = lang === 'pl' ? 'Polish' : 'English';
  return `// ${name} copy. Generated once from design-reference/content/${lang}.json, now the source: edit here.
// Facts in braces come from src/config/site.ts: {km}, {min}, {ig}, {domain}, {reply}, {booking},
// {price:<key>}, {n:<package>} and {per:<package>}. A count with word forms, such as
// {n:partner|${lang === 'pl' ? 'rolka|rolki|rolek' : 'reel|reels'}}, picks the right form for the number.
import type { Copy } from './types';

export const ${lang}: Copy = `;
}

for (const lang of ['pl', 'en']) {
  const out = new URL(`src/content/${lang}.ts`, root);
  if (existsSync(out) && !force) {
    console.log(`src/content/${lang}.ts exists, skipped (use --force to overwrite)`);
    continue;
  }
  const body = JSON.stringify(convert(lang), null, 2);
  writeFileSync(out, header(lang) + body + ';\n');
  console.log(`wrote src/content/${lang}.ts`);
}
