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
| 2 | Whether prices show "+ VAT" | `showVat` in `src/config/site.ts` | Open, prices show without it today. The reminder of December 2026 has been given. `showVat` does not change the prices yet: the wording is done together with your answer |
| 2 | Your own reading of both privacy pages | `src/content/privacy.ts`, `src/config/site.ts` | Open again since 31 December 2026: the form asks for less, so the list of what you collect changed in both languages. Read both pages, say so in the chat, and `flags.privacyReviewed` goes back to `true`. Until then a production build stops. (First confirmed on 4 December 2026.) The "last updated" date is the build date |
| 3 | The email that receives audit requests, and the Resend account (below) | Vercel environment variables | Done: set up and tested on 4 December 2026, requests arrive from your own domain |
| 3 | The public email shown in place of the form and in the privacy policy | `contactEmail` in `src/config/site.ts` | Done: the same address that receives audit requests |
| 4 | A booking link for the 15-minute audit, or your decision to arrange calls by reply | `bookingUrl` in `src/config/site.ts` | Your decision, open. Without it the thank-you page says you will reply to arrange a time. The reminder of December 2026 has been given |
| 4 | The reply time you can promise, in both languages | `replyTime` in `src/config/site.ts` | Done: "w ciągu 1 dnia roboczego", "within one working day" |
| 5 | Showcase reels: the raw and finished file, a sentence, three moments, checked captions and permission from everyone shown | `media-src/`, `src/content/samples.ts` (CLAUDE.md has the steps) | Your decision, open. Until one is cleared, the section shows three stand-ins marked "Przykład" / "Example". The first cleared reel also moves the section above "Jak to działa" |
| 6 | Client feedback: real quotes with a name, a firm and permission | `src/content/voices.ts` | Your decision, open. Until one is cleared, the section shows the empty slot marked "Przykład" / "Example" |
| 7 | A better portrait, or your OK to keep the cut-out. Best: you on a building site, at least 850 px wide | `src/assets/portrait.png` | Open, the cut-out is in |
| 8 | Remote pricing for firms abroad | | Open. The English page states no remote price |
| 9 | Final package names (Start, Partner and Partner+ are working names) | `src/content/pl.ts`, `src/content/en.ts` | Open |
| 10 | Prices for Start, Partner+ and the add-ons, if you publish them | `prices` in `src/config/site.ts` | Open, they show "Wycena indywidualna" / "Priced individually". Set for Start or Partner+, a price shows with "od" / "from" in front. Published: Partner 4 000 zł, editing your own footage 200 zł, a carousel 100 zł (all net) |
| 11 | Your review of all English copy and of every new string in either language | the pull request lists them | Open |
| 12 | Your test of the preview on your own iPhone | the pull request has the list | Open |
| 13 | Launch with or without the before and after and the feedback sections, if they are still empty | `flags.showStandIns` in `src/config/site.ts` | Done: on 25 December 2026 you decided that the live site shows both, with the marked stand-ins |

## Form delivery (item 3): how it is set up

The form sends each request by email through Resend (free plan). The key lives in Vercel, never in
the code. Set up and tested on 4 December 2026.

- **Resend**: the account is opened with the receiving address. The domain `damiankaczor.com` is
  verified, sending from Ireland (eu-west-1), with receiving off. The key is named
  `damiankaczor.com` and has sending access only.
- **DNS at Porkbun** (the domain's nameservers are Porkbun's): four records for Resend. Keep them,
  or sending stops. The exact values are on the domain's page in Resend.

  | Type | Host | What it is |
  |---|---|---|
  | TXT | `resend._domainkey` | DKIM: the key that signs each email |
  | CNAME | `rsend` | sending (SPF) |
  | CNAME | `send` | sending (SPF) |
  | TXT | `_dmarc` | `v=DMARC1; p=none;`, reporting only |

- **Vercel**: in the portfolio project, **Environment Variables** in the left menu, **Project**
  tab, three secrets for Production and Preview: `RESEND_API_KEY`, `AUDIT_TO_EMAIL` (the receiving
  address) and `AUDIT_FROM_EMAIL` (`Damian Kaczor <audyt@damiankaczor.com>`, which needs no
  mailbox). The internal email is in Polish, and Reply writes to the visitor.
- **A variable only takes effect in a build made after it changed.** To apply a change to a
  preview: **Deployments**, the newest `redesign-v2` Preview, its menu (the three dots),
  **Redeploy**. Never use a Redeploy button that may rebuild Production.
- **To replace the key**: create a new one in Resend, put it in `RESEND_API_KEY` in Vercel,
  rebuild, send a test request, then delete the old key in Resend.
- Once a booking link exists (item 4), visitors also get a short confirmation from
  `AUDIT_FROM_EMAIL` with the link. Nothing else needs to change for that.

Without the keys, dev and preview builds show the form with a line saying it is a demo, and a
production build shows your direct contact links in place of the form (and the guard stops it).

## Before the first production deploy

- Done: your yes in the chat on 4 December 2026 to merge into the production branch.
- Done: the live version is tagged `v1-talking-head` (commit bd82c80, with a GitHub release
  "Old site: talking head video editor"), so it can always come back.

## After launch

- Have the privacy policy checked by a lawyer or accountant when I open my company, and update the controller details then.
