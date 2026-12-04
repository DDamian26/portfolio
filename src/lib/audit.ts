/**
 * The audit form's fields, shared by the form (src/components/home/Audit.astro) and the endpoint
 * that delivers it (src/pages/api/audit.ts). Select values are keys, so the package buttons can
 * preselect a package in either language and the email can name each choice in words.
 */
import type { Copy, Lang } from '../content/types';

export const INDUSTRY = ['', 'agency', 'renovation', 'other'] as const;
export const LOCATION = ['', 'site', 'travel', 'remote'] as const;
export const PACKAGE = ['unknown', 'start', 'partner', 'plus'] as const;

/** Faster than this is a bot, not a person (brief 6.9: a minimum fill time). */
export const MIN_FILL_MS = 3000;

const MAX = { name: 120, company: 120, ig: 200, goal: 500, email: 254, phone: 40 } as const;
const EMAIL = /^\S+@\S+\.\S+$/;

export type AuditRequest = {
  lang: Lang;
  name: string;
  company: string;
  industry: (typeof INDUSTRY)[number];
  location: (typeof LOCATION)[number];
  ig: string;
  goal: string;
  package: (typeof PACKAGE)[number];
  email: string;
  phone: string;
};

export type AuditProblem = 'required' | 'email' | 'consent' | 'too_long' | 'choice';

const oneOf = <T extends readonly string[]>(list: T, v: string): v is T[number] => (list as readonly string[]).includes(v);
/** One line, trimmed: no line breaks can reach an email header. */
const line = (v: FormDataEntryValue | null) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim();

/** The same checks the page runs, repeated on the server, which never trusts the browser. */
export function readAudit(form: FormData): { ok: true; data: AuditRequest } | { ok: false; problems: Record<string, AuditProblem> } {
  const problems: Record<string, AuditProblem> = {};
  const get = (k: keyof typeof MAX) => {
    const v = k === 'goal' ? String(form.get(k) ?? '').trim() : line(form.get(k));
    if (v.length > MAX[k]) problems[k] = 'too_long';
    return v;
  };
  const lang: Lang = form.get('lang') === 'en' ? 'en' : 'pl';
  const name = get('name');
  const company = get('company');
  const ig = get('ig');
  const goal = get('goal');
  const email = get('email');
  const phone = get('phone');
  const industry = line(form.get('industry'));
  const location = line(form.get('location'));
  const pkg = line(form.get('package')) || 'unknown';

  for (const [k, v] of Object.entries({ name, company, goal, email, industry, location })) if (!v) problems[k] ??= 'required';
  if (email && !EMAIL.test(email)) problems['email'] ??= 'email';
  if (!form.get('consent')) problems['consent'] = 'consent';
  if (industry && !oneOf(INDUSTRY, industry)) problems['industry'] = 'choice';
  if (location && !oneOf(LOCATION, location)) problems['location'] = 'choice';
  if (!oneOf(PACKAGE, pkg)) problems['package'] = 'choice';

  if (Object.keys(problems).length || !oneOf(INDUSTRY, industry) || !oneOf(LOCATION, location) || !oneOf(PACKAGE, pkg)) {
    return { ok: false, problems };
  }
  return { ok: true, data: { lang, name, company, industry, location, ig, goal, package: pkg, email, phone } };
}

/** The choices in words, as the visitor saw them. */
export function inWords(d: AuditRequest, t: Copy) {
  const f = t.audit.f;
  return {
    industry: f.industry_opts[INDUSTRY.indexOf(d.industry)] ?? d.industry,
    location: f.location_opts[LOCATION.indexOf(d.location)] ?? d.location,
    package: f.package_opts[PACKAGE.indexOf(d.package)] ?? d.package,
  };
}

/**
 * The email Damian receives. Internal, so in Polish whatever the page language.
 * New strings (not in the content files): listed in the pull request for review.
 */
export function noticeFor(d: AuditRequest, t: Copy): { subject: string; text: string } {
  const f = t.audit.f;
  const w = inWords(d, t);
  const rows: [string, string][] = [
    [f.name, d.name],
    [f.company, d.company],
    [f.industry, w.industry],
    [f.location, w.location],
    [f.ig, d.ig || '-'],
    [f.goal, d.goal],
    [f.package, w.package],
    [f.email, d.email],
    [f.phone, d.phone || '-'],
  ];
  return {
    subject: `Nowe zgłoszenie na audyt: ${d.company}`,
    text: [
      `Nowe zgłoszenie na bezpłatny audyt (strona ${d.lang === 'en' ? 'angielska' : 'polska'}).`,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      'Odpowiedz na tę wiadomość, żeby napisać do zgłaszającego.',
    ].join('\n'),
  };
}
