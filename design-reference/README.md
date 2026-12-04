# Design reference: www.damiankaczor.com

The finished design of the new site, as two working static pages. Made on 4 December 2026.

## Open it

Open `index.html` (Polish) or `en/index.html` (English) in a browser, straight from disk. No server and no build step are needed.

Things to try: switch the language, move the marker across the month, press and hold the phone, change the package and the example topics, resize the window from 320px to 1920px, reload with JavaScript off, reload with reduced motion on.

## What is inside

| Path | What it is |
|---|---|
| `BRIEF.md` | The brief for Claude Code. Start there. |
| `index.html`, `en/index.html` | The page in Polish and in English. |
| `assets/site.css` | The whole look. Tokens at the top. |
| `assets/site.js` | Every behaviour, plain JavaScript, no dependencies. |
| `assets/fonts/` | Inter and Inter Tight, SIL Open Font License (`OFL.txt`). |
| `assets/portrait.png` | A quick cut-out of the existing portrait. |
| `content/pl.json`, `content/en.json` | Every word and fact on the page, same keys in both. |
| `screens/` | Screenshots at 1440px and 390px, per section and full page. |

## What is a stand-in

- The three reels in "To samo nagranie. Dwie wersje." are stand-ins until client permission arrives. They carry a sand "Przykład" mark.
- "Opinie klientów" is a stand-in slot. There is no client feedback to publish yet.
- The form checks its fields and sends nothing.
- The company details line in the footer is a named gap.

## What this is not

It is a prototype of the look, the words and the behaviour. It is not the production code: `BRIEF.md` says how the real site is built from it. This folder is never part of a build or a deploy.
