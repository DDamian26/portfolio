# Launch checklist

What still stands between the new site and launch (brief, section 12). Nothing here may be guessed.
The launch guard checks the blockers on every build: a production build stops with a plain list
while one is open, a preview build only warns. Keep this file up to date.

**Blocker** means the production build fails until it is done. **Your decision** means the guard
reports it but never stops a build.

| # | What | Where it goes | Status |
|---|---|---|---|
| 1 | Where the site is hosted, and your yes before any build setting changes | | Vercel. No setting was changed: Vercel picks up the new build by itself, and every push to `redesign-v2` makes a preview. Launch means merging into the production branch, which needs your yes |
| 2 | The legal entity for the footer and the privacy policy | `legal` in `src/config/site.ts` | Done for now: "Damian Kaczor, Warszawa", "Damian Kaczor, Warsaw", you as a private person until you open a company (see After launch) |
| 2 | Whether prices show "+ VAT" | `showVat` in `src/config/site.ts` | Open, prices show without it today |
| 2 | Your own reading of both privacy pages, then `flags.privacyReviewed: true` and the draft line removed | `src/content/privacy.ts`, `src/config/site.ts` | **Blocker**, open: every gap is filled, waiting for your confirmation. The "last updated" date is the build date |
| 3 | The email that receives audit requests, and the Resend account (steps below) | Vercel environment variables | **Blocker**, open. The receiving address is chosen; it goes into Vercel as `AUDIT_TO_EMAIL` |
| 3 | The public email shown in place of the form and in the privacy policy | `contactEmail` in `src/config/site.ts` | Done: the same address that receives audit requests |
| 4 | A booking link for the 15-minute audit, or your decision to arrange calls by reply | `bookingUrl` in `src/config/site.ts` | Your decision, open. Without it the thank-you page says you will reply to arrange a time |
| 4 | The reply time you can promise, in both languages | `replyTime` in `src/config/site.ts` | Done: "w ciągu 1 dnia roboczego", "within one working day" |
| 5 | Showcase reels: the raw and finished file, a sentence, three moments, checked captions and permission from everyone shown | `media-src/`, `src/content/samples.ts` (CLAUDE.md has the steps) | Your decision, open. Until one is cleared, production leaves the section out |
| 6 | Client feedback: real quotes with a name, a firm and permission | `src/content/voices.ts` | Your decision, open. Until one is cleared, production leaves the section out |
| 7 | A better portrait, or your OK to keep the cut-out | `src/assets/portrait.png` | Open, the cut-out is in |
| 8 | Remote pricing for firms abroad | | Open. The English page states no remote price |
| 9 | Final package names (Start, Partner and Partner+ are working names) | `src/content/pl.ts`, `src/content/en.ts` | Open |
| 10 | Prices for Start, Partner+ and the add-ons, if you publish them | `prices` in `src/config/site.ts` | Open, they show "Wycena indywidualna" / "Custom quote" |
| 11 | Your review of all English copy and of every new string in either language | the pull request lists them | Open |
| 12 | Your test of the preview on your own iPhone | the pull request has the list | Open |
| 13 | Launch with or without the before and after and the feedback sections, if they are still empty | `flags.showStandIns` in `src/config/site.ts` | Your decision, open. Today they are left out of production |

## Set up form delivery (item 3)

The form sends each request by email through Resend, a sending service with a free plan. The key
lives in Vercel, never in the code. About 10 minutes.

1. Go to resend.com and sign up **with the email address that should receive audit requests**.
   Until you verify your own domain (step 7), Resend only delivers to the address the account
   was opened with.
2. In Resend, open **API Keys**, click **Create API Key**, name it `damiankaczor.com`, choose
   **Sending access**, and click **Add**. Copy the key now: Resend shows it once.
3. Open vercel.com, then the project of this site, then **Settings**, then **Environment Variables**.
4. Add `RESEND_API_KEY` with the key as its value. Tick **Production** and **Preview**. Save.
5. Add `AUDIT_TO_EMAIL` with the receiving address as its value. Tick **Production** and
   **Preview**. Save.
6. Open **Deployments**, find the newest deployment of `redesign-v2`, open its menu (the three
   dots) and click **Redeploy**. The form only switches on in a build made after the keys exist.
   Then send the form on the preview: the email arrives from `onboarding@resend.dev`, and Reply
   writes to the visitor.
7. Later, and only with your yes, because it changes DNS: in Resend, open **Domains**, add
   `damiankaczor.com` and add the records it shows at your domain registrar. Once Resend says
   **Verified**, add `AUDIT_FROM_EMAIL` in Vercel (for example `Damian Kaczor <audyt@damiankaczor.com>`)
   and redeploy. Requests then come from your own domain, and once a booking link exists
   (item 4), visitors also get a short confirmation with it.

Without the keys, dev and preview builds show the form with a line saying it is a demo, and a
production build shows your direct contact links in place of the form (and the guard stops it).

## Before the first production deploy

- Your yes in the chat to merge into the production branch.
- Done: the live version is tagged `v1-talking-head` (commit bd82c80, with a GitHub release
  "Old site: talking head video editor"), so it can always come back.

## After launch

- Have the privacy policy checked by a lawyer or accountant when I open my company, and update the controller details then.
