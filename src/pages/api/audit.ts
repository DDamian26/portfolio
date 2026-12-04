/**
 * POST /api/audit: delivers the audit form by email through Resend (resend.com).
 * The only route that runs on the server: a Vercel function, through the official adapter.
 *
 * Keys live in Vercel's environment variables, never in the repo (LAUNCH-CHECKLIST.md):
 * - RESEND_API_KEY: the Resend key.
 * - AUDIT_TO_EMAIL: the address that receives audit requests.
 * - AUDIT_FROM_EMAIL (optional): a sender on a domain verified in Resend. Without it Resend's
 *   test sender is used, which can only deliver to the address the Resend account was opened with.
 *
 * With JavaScript the page posts with Accept: application/json and gets JSON back. Without it the
 * browser posts the form and is sent to the thank-you page, or gets a short error page.
 */
import type { APIRoute } from 'astro';
import { RESEND_API_KEY, AUDIT_TO_EMAIL, AUDIT_FROM_EMAIL } from 'astro:env/server';
import { getCopy, type Lang } from '../../content';
import { site } from '../../config/site';
import { routes } from '../../lib/routes';
import { MIN_FILL_MS, noticeFor, readAudit } from '../../lib/audit';

export const prerender = false;

/** Resend's test sender. It delivers only to the account owner's own address. */
const TEST_SENDER = 'Audyt damiankaczor.com <onboarding@resend.dev>';

async function send(mail: { from: string; to: string; replyTo?: string; subject: string; text: string }): Promise<boolean> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: mail.from, to: [mail.to], reply_to: mail.replyTo, subject: mail.subject, text: mail.text }),
  });
  if (!res.ok) console.error(`Resend refused the email: ${res.status} ${await res.text().catch(() => '')}`);
  return res.ok;
}

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

export const POST: APIRoute = async ({ request, redirect, url }) => {
  const json = request.headers.get('accept')?.includes('application/json') ?? false;

  // Only this site's own pages may post here.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return new Response(null, { status: 403 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return new Response(null, { status: 400 });
  }
  const lang: Lang = form.get('lang') === 'en' ? 'en' : 'pl';
  const t = getCopy(lang);

  const done = () => (json ? Response.json({ ok: true, next: routes.thanks[lang] }) : redirect(routes.thanks[lang], 303));
  const fail = (status: number, problems?: Record<string, string>) =>
    json
      ? Response.json({ ok: false, problems }, { status })
      : new Response(
          `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escape(t.audit.f.submit)}</title><p>${escape(t.audit.f.error)}</p><p><a href="${routes.home[lang]}#audit">${escape(t.small.home)}</a></p></html>`,
          { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
        );

  // Spam: a bot filled the hidden field, or sent the form faster than a person can. Say thank you
  // and send nothing, so the bot learns nothing.
  if (String(form.get('website') ?? '').trim()) return done();
  const elapsed = Number(form.get('elapsed'));
  if (elapsed > 0 && elapsed < MIN_FILL_MS) return done();

  const read = readAudit(form);
  if (!read.ok) return fail(400, read.problems);
  if (!RESEND_API_KEY || !AUDIT_TO_EMAIL) {
    console.error('Audit form: RESEND_API_KEY or AUDIT_TO_EMAIL is not set in Vercel.');
    return fail(503);
  }

  const d = read.data;
  const notice = noticeFor(d, getCopy('pl'));
  const delivered = await send({ from: AUDIT_FROM_EMAIL ?? TEST_SENDER, to: AUDIT_TO_EMAIL, replyTo: d.email, ...notice }).catch((e: unknown) => {
    console.error('Audit form: could not reach Resend.', e);
    return false;
  });
  if (!delivered) return fail(502);

  // The confirmation to the visitor needs a sender on my own domain, and the booking link it
  // points to. Until both exist it is not sent. A failure here never fails the request.
  if (AUDIT_FROM_EMAIL && site.bookingUrl) {
    await send({ from: AUDIT_FROM_EMAIL, to: d.email, replyTo: AUDIT_TO_EMAIL, subject: t.small.mail_subject, text: t.small.mail_body }).catch(() => false);
  }
  return done();
};
