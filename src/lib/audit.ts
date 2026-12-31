/**
 * The audit form's fields, shared by the form (src/components/home/Audit.astro) and the endpoint
 * that delivers it (src/pages/api/audit.ts). Select values are keys, so the page can fill them in
 * either language and the email can name each choice in words. The trade, the town and the package
 * are optional: the form takes them from what the visitor pressed on the page.
 */
import type { Copy, Lang } from '../content/types';

export const INDUSTRY = ['', 'agency', 'renovation', 'other'] as const;
export const PACKAGE = ['unknown', 'start', 'partner', 'plus'] as const;

/** Faster than this is a bot, not a person (brief 6.9: a minimum fill time). */
export const MIN_FILL_MS = 3000;

const MAX = { name: 120, ig: 200, goal: 500, email: 254, town: 80 } as const;
const EMAIL = /^\S+@\S+\.\S+$/;

export type AuditRequest = {
  lang: Lang;
  ig: string;
  goal: string;
  name: string;
  email: string;
  industry: (typeof INDUSTRY)[number];
  town: string;
  package: (typeof PACKAGE)[number];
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
  const ig = get('ig');
  const goal = get('goal');
  const name = get('name');
  const email = get('email');
  const town = get('town');
  const industry = line(form.get('industry'));
  const pkg = line(form.get('package')) || 'unknown';

  for (const [k, v] of Object.entries({ ig, goal, name, email })) if (!v) problems[k] ??= 'required';
  if (email && !EMAIL.test(email)) problems['email'] ??= 'email';
  if (!form.get('consent')) problems['consent'] = 'consent';
  if (!oneOf(INDUSTRY, industry)) problems['industry'] = 'choice';
  if (!oneOf(PACKAGE, pkg)) problems['package'] = 'choice';

  if (Object.keys(problems).length || !oneOf(INDUSTRY, industry) || !oneOf(PACKAGE, pkg)) {
    return { ok: false, problems };
  }
  return { ok: true, data: { lang, ig, goal, name, email, industry, town, package: pkg } };
}

/**
 * The email Damian receives. Internal, so in Polish whatever the page language.
 * New strings (not in the content files): listed in the pull request for review.
 */
export function noticeFor(d: AuditRequest, t: Copy): { subject: string; text: string } {
  const f = t.audit.f;
  const rows: [string, string][] = [
    [f.ig, d.ig],
    [f.goal, d.goal],
    [f.name, d.name],
    [f.email, d.email],
    [f.industry, d.industry ? (f.industry_opts[INDUSTRY.indexOf(d.industry)] ?? '-') : '-'],
    [f.town, d.town || '-'],
    [f.package, f.package_opts[PACKAGE.indexOf(d.package)] ?? '-'],
  ];
  return {
    subject: `Nowe zgłoszenie na audyt: ${d.name}, ${d.ig}`,
    text: [
      `Nowe zgłoszenie na bezpłatny audyt (strona ${d.lang === 'en' ? 'angielska' : 'polska'}).`,
      '',
      ...rows.map(([k, v]) => `${k}: ${v}`),
      '',
      'Odpowiedz na tę wiadomość, żeby napisać do zgłaszającego.',
    ].join('\n'),
  };
}
