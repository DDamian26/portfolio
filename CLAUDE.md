# www.damiankaczor.com

Damian Kaczor, Content Partner: reels for real estate agencies and renovation firms in Warsaw.
Astro, static pages plus one server route, on Vercel. Polish at `/`, English at `/en/`.

**The look is ported from design-reference, do not restyle.** `design-reference/` (the brief, the
reference pages, the content files) is the source of truth for how the site looks and reads. It is
never part of the build.

Damian changed four things on 25 December 2026, so the site differs from the reference there on
purpose. Do not port them back:

- The playhead of the month follows the pointer one to one, as in editing software.
- "Gdzie nagrywamy?" has a map to scale that says whether travel is included, not a still diagram.
- Partner costs 4 000 zł net. It includes 2 carousels a month, Partner+ includes 4, and one more
  costs 100 zł net.
- Production shows the before and after section and the feedback slot with their marked stand-ins.

After a design review Damian changed these on 31 December 2026. They differ from the brief and the
reference on purpose too. Do not port them back:

- Letters and spacing: text is 14, 16, 18, 20, 30, 56 or 100px, and sections stand closer. Headlines
  have no negative letter spacing (the first one has -.018em), because Polish letters touched.
- Headlines: each one has its important words lit, like the first, the short ones on one line too.
- Header, phone bar, footer: one green button on the screen at a time (`src/scripts/bar.ts`), with
  one name everywhere. The menu underlines the section on screen, and the green line is gone.
- First screen: a trade switch and eight tiles that answer a press with a topic, in place of the
  sweep and the two figures.
- "Jak to działa": six stages, because the four weeks are one, and a tour under five seconds. On
  narrow panels a plan by person takes the place of the nine-stage list.
- "Realizacje": the buttons 01, 02 and 03 in place of the counter. The section moves above "Jak to
  działa" by itself once a real reel is cleared (`src/lib/sections.ts`).
- "Pakiety": the name, the price and the button run across the top, and the panel is as tall as the
  package on show. The example topics live on the first screen.
- "Gdzie nagrywamy?": the list of towns comes first and answers in words. Two rows stay.
- "O mnie", "Opinie klientów" and FAQ: no label, first paragraph or caption beside the portrait. Six
  questions, and a link to Instagram for the others.
- "Bezpłatny audyt": four required fields. The trade, the town and the package come from what the
  visitor pressed on the page and fold behind "Zmień" / "Change". No company, phone or place of work.

## Hard rules

- Never push to `claude/video-editor-portfolio-0btgix` (production), never deploy, never change
  hosting or DNS settings without Damian's yes in the chat.
- No em dashes and no middle dots anywhere: copy, code comments, commits, pull requests.
- No third-party scripts, embeds, fonts, maps or trackers. No cookies.
- Invent nothing: a missing fact stays a named gap (null in the config, a bracket in dev and preview).
- Secrets only in Vercel environment variables, never in the repo.
- Small commits, one per part.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server, with the form endpoint |
| `npm run build` | Type check, colour check and a production build. Fails while a launch blocker is open |
| `npm run build:preview` | The same as a preview build: the launch guard only warns |
| `npm run preview` | Serves the last build at http://localhost:4321 |
| `npm run parity` | Reference and build side by side, one image per section, into `parity-out/`. Options: `-- --lang=pl,en --widths=390,1440 --sections=hero` |
| `npm run media` | Builds the served video files from `media-src/` (needs ffmpeg) |
| `npm run media -- --fixture` | Remakes the synthetic test sample shown on `/styleguide/` |
| `npm run brand` | Remakes the share images and icons from a preview build |
| `npm run fonts` | Subsets the fonts (needs `pip install fonttools brotli`) |

`/styleguide/` (every token, part and section state) and `/brand/` exist in dev and preview builds only.

## Where things live

- **Facts** (prices, counts, radius, handle, email, booking link, reply time, company details, flags):
  `src/config/site.ts`. The copy refers to them in braces, such as `{price:partner}` or `{km}`.
- **Map**: `src/lib/area.ts` has the city limits, the rivers and the places. The zone is worked out
  from `radiusKm`, so that one number redraws the map and changes every answer on it.
- **Copy**: `src/content/pl.ts` and `src/content/en.ts`, typed by `src/content/types.ts`. Edit there.
  `getCopy(lang)` fills the facts and applies Polish typography. The privacy policy is
  `src/content/privacy.ts`.
- **Tokens**: `src/styles/tokens.css`. Every colour comes from there; `npm run check` fails otherwise.
- **Parts** (5.5): `src/components/parts/`. **Sections**: `src/components/home/`, one per section.
- **Scripts**: `src/scripts/`, one per behaviour, all tiny and optional: the page reads correctly without them.
- **Form**: `src/components/home/Audit.astro`, `src/scripts/form.ts`, `src/lib/audit.ts` and the
  Vercel function `src/pages/api/audit.ts` (Resend). Keys: see LAUNCH-CHECKLIST.md.
- **Launch guard**: `src/lib/launch.ts` (what blocks) and `scripts/launch-guard.mjs` (the check).

## The look, in short (brief, section 5)

- Near-black ground, Krem text, Szmaragd (`--acc`) only for the one thing a section is about: the
  audit button, the lit phrase of a headline, the playhead, the brand mark, the current state of a
  control. Never body text, never on Krem (use `--paper-acc`).
- Three objects everywhere: the 9:16 tile (one reel), the blocks (sand: the client's part, forest:
  my work, Krem: what the client receives) and the playhead.
- A headline is one or two short sentences with one lit phrase, always the second part of the string:
  the second sentence, or the last words of a short phrase that stays on one line (`oneLine`).
- Inter Tight for headlines, figures and names, Inter for everything else. Nothing under 14px.
  Sentence case. Tabular figures where numbers change or line up.
- Depth from the four surface steps and hairlines. At most one panel per section. Rows, not cards.
- Motion is the closed list in 5.6, less the line under the header and the sweep of the strip.
  Reduced motion shows the finished state.
- Never: pills, ALL CAPS, middle dots, em dashes, decorative arrows, emoji, gradient text, glass,
  stock images, three feature cards in a row, a light theme, parallax, scroll reveals.
- Before and after switches versions with `visibility` only (iOS video).

## Words, in short (brief, section 8)

- Use the copy as written. A new string is written in the same voice and listed in the pull request.
- Polish speaks to "Ty", with capitals on Ty, Twój, Ci, Ciebie. Short sentences, numbers, no
  buzzwords or superlatives. A capable site manager, not a creative agency.
- Damian is a Content Partner in both languages, never "montażysta" or "editor".
- Say "rolki", never "filmy"; "nagrania" and "dzień nagrań"; "opis", "okładka", "napisy";
  "pierwsze zdanie" for hook; "animowane grafiki" for motion graphics.
- Never promise views, leads or revenue.
- Ranges in words: "od 2 do 4", "2 to 4". "4 000 zł netto", "4,000 PLN net". Polish quotes „ ”.
- English is British English, written natively. Do not align it with the Polish page.
- Bracketed text marks a fact Damian still owes. It is filled from the config and never ships.

## Add a showcase reel

1. Put `raw.mp4` and `edit.mp4` (and `edit.pl.vtt` or `.srt` if there are checked captions) in
   `media-src/samples/<id>/`. It is not committed (`media-src/archive/` holds the old site's media).
2. Add an entry to `src/content/samples.ts` with `cleared: false` (or run `npm run media -- <id>`
   first: it prints an entry to fill in). Three moments, the sync pairs at the cuts, a sentence in
   both languages, the transcript.
3. Run `npm run media -- <id>`. It writes `public/media/<id>/` and checks the entry against the files.
4. Check it on `/styleguide/` (every sample shows there, cleared or not). Captions are published
   only after Damian has checked them.
5. Set `cleared: true` only with written permission from everyone shown or named. Commit the
   entry and `public/media/<id>/`.

## Add a client quote

Add `{ quote: { pl, en }, name, firm, cleared }` to `src/content/voices.ts`. Write only real words,
with permission (`cleared: true`). One to three quotes fill the section; with none it shows the
marked stand-in slot, or is left out of production if `flags.showStandIns` is off.
