# Brief for Claude Code: build the new www.damiankaczor.com from my design reference

Read the whole brief before you touch the repo. It replaces every earlier brief for this site, including the one from 28 November 2026 (gold and forest palette, dropped) and any brief built around a single screenshot of a timeline section.

The design is finished. It lives in `design-reference/` as two working pages, Polish and English. Your job is not to design a site. Your job is to turn that reference into a fast, accessible, maintainable production site without changing how it looks, reads or behaves.

## 0. What you have, and what wins

**In the repo, on the branch `redesign-v2`, in `design-reference/`:**

| Path | What it is |
|---|---|
| `index.html`, `en/index.html` | The finished page in Polish and in English. Static files: open them from disk in a browser. |
| `assets/site.css` | The whole look in one file. The tokens are at the top. |
| `assets/site.js` | Every behaviour in plain JavaScript, with comments. |
| `assets/fonts/` | Inter and Inter Tight (SIL Open Font License, licence included). |
| `assets/portrait.png` | A quick cut-out of my existing portrait. Good enough for now. |
| `content/pl.json`, `content/en.json` | Every word and fact on the page, in both languages, under the same keys. |
| `screens/` | Screenshots of the reference at 1440px and 390px, section by section and full page. |
| `BRIEF.md` | This brief. |

If you cannot find the folder, run `git fetch origin redesign-v2` and look again. If it is still missing, stop and ask me for it. Do not rebuild the design from this text alone.

**Open the reference first and use it.** Switch the language. Move the marker across the month. Press and hold the phone. Change the package and the example topics. Resize from 320px to 1920px. Turn JavaScript off and reload. Turn on reduced motion and reload. Everything you see is intended.

**When two sources disagree, this order decides:**

1. What I tell you in this chat.
2. The rails in section 3 and the word rules in section 8.
3. `content/pl.json` and `content/en.json`, for words and facts.
4. The reference pages and `site.css`, for look, layout and behaviour.
5. Your own judgement, only where everything above is silent. List each such decision in the pull request.

**Port, do not reinterpret.** Colours, sizes, radii, spacing, type and timing come from `site.css` as they are. You may organise the code any way that suits the stack. You may not restyle, re-space, rename the colour roles or "improve" a component. If you think something in the reference is a mistake, tell me and keep it until I answer.

**The reference is a prototype. These things in it are not the target:**

- Its code layout: one stylesheet, one script, generated HTML. Section 4 says how production is organised.
- Its fonts are full TTF files. Production serves subset WOFF2.
- Its form sends nothing and shows one message line. Production delivers the form and marks each field (6.9).
- It shows stand-ins for reels and for client feedback. Section 7 says what production does with them.
- Its head carries a title and a description only. Section 10 lists the rest.
- The small pages (thank-you, privacy, 404) do not exist in it. Their copy is in the content files under `small`.
- The town labels in the radius diagram are SVG text and shrink on small phones. Production keeps them at 13px or more (6.5).

Everything else should match the reference closely enough that a side by side shows no difference a visitor would notice.

## 1. The job

I am Damian Kaczor, a Content Partner for real estate agencies, agents and renovation firms in Warsaw and about 20 km around. For one monthly fee I plan, script, film, edit and publish a firm's Instagram reels, and every month we review the result against one goal we agreed together.

This repo holds my old site. It sells a "talking head video editor" for YouTubers, in yellow on black. That positioning is gone. Build the new site from scratch in this repo.

The site has one job: an owner who already knows my name books a free 15-minute audit. Its second job is to be the credibility check for someone who arrives from my Instagram, a DM, a referral, or after I walked into their office. It is not there to find editing gigs, attract other editors or sell one-off edits.

Done means: the Polish and English pages match the reference, the audit form reaches me, the checks in section 11 pass, and a draft pull request with a preview link is waiting for my review. Launch itself is my decision (section 12).

## 2. Who reads it

- **Agency owner (primary).** Boutique, owner-led agency, roughly 5 to 15 agents. Wants more listings, ideally exclusive, and agents with a visible personal brand. Fears wasted budget, looking awkward on camera and losing time.
- **Renovation firm owner (primary).** Often hands-on on site. Wants better enquiries, more trust and an easier time justifying the price. Fears marketing people who do not understand building, filming that disrupts a site, and sounding stiff.
- **Secondary.** English-speaking owners in Poland. Firms beyond 20 km who film themselves. Real estate, renovation and construction firms in the UK, USA, Canada, Australia and New Zealand who work with me remotely (English page only).
- **Not for.** Other editors, solo agents hunting cheap one-off edits, anyone who wants guaranteed viral views. The copy quietly filters them out.

Almost everyone arrives warm and on a phone. In a quick skim the page answers four questions in this order: is this for me, what do I get, what does it cost, what do I do next. The reference was designed at 390px and at 1440px with equal care. Build the phone layout first.

## 3. Fresh build, same repo

Do not port the old code. The positioning, every string, the design system and the way languages work all change. The old site also renders only in the browser, so anything that does not run JavaScript sees an empty page.

**Keep**

- The repo, its history, and whatever connects it to the domain. There is no deploy config in the repo, so find out how the site is deployed before you change any build setting. Keep `npm run build` and the `dist/` output so the host settings can stay as they are. If you cannot tell how it deploys, ask me.
- The media originals in `public/videos/` and `public/images/`. Move them to `media-src/archive/` (not served). They belong to the old positioning and do not appear on the new site, except the portrait.
- Five lessons the old site paid for:
  1. Self-hosted MP4 only. WebKit fails when a clipped container wraps an iframe.
  2. iOS Safari is the floor. If it works there, it ships.
  3. One video plays at a time across the whole page.
  4. Nothing heavy loads until the visitor asks for it.
  5. Before and after players have failed on iPhones before. Both attempts are in the history: the "split, not clip" slider on the branch `claude/portfolio-heading-portrait-fixes-1y1s5r` and the toggle that replaced it on the default branch. Read the comments in `src/sections/BeforeAfter.jsx` on both before you put video into 6.3.

**Drop**

React, Tailwind, Framer Motion, the splash intro, the canvas background, the custom cursor, magnetic buttons, tilt cards, the Calendly embed, the YouTube embed, links to X, the old Instagram handle `damian.montuje`, the yellow palette, the words "talking head" and "video editor", and the duplicate `color-raw.mp4` in the repo root.

**Rails**

- The repo has no `main`. Its default branch is `claude/video-editor-portfolio-0btgix`. Find out which branch the live site deploys from and tag its head `v1-talking-head`.
- Work on the branch `redesign-v2`. It already holds `design-reference/` and was cut from the default branch. If your session tells you to use a branch with another name, start that branch from `origin/redesign-v2` so the reference comes with it. Either way, open the pull request against the default branch, as a draft.
- Never push to the live branch, never deploy to production and never touch DNS or hosting settings without my explicit yes in this chat.
- Invent nothing: no testimonials, client names, logos, numbers, guarantees, prices, phone numbers or company details. A missing fact is a named gap in the config and a line in the launch checklist (section 12), never a guess.
- No third-party scripts, embeds, fonts, maps or trackers without asking me first.
- Secrets only in environment variables.
- `design-reference/` stays in the repo as documentation. It is never part of the build output.

## 4. Stack

- **Astro**, current stable release, static output, TypeScript strict. Check docs.astro.build for today's i18n, image and font APIs before relying on memory: they have changed across major versions. If something in the repo or the hosting makes Astro a poor fit, stop and tell me before building.
- No UI framework, no Tailwind, no animation library, no UI kit, no icon package. The reference needs none of them: its whole script is about 10 KB before compression.
- **CSS.** One `tokens.css` (5.1), a small base file, the rest scoped to components. Port the rules from `site.css`. Colours and fonts come only from tokens. Add a check that fails the build when a hex colour appears outside `tokens.css`. The phone frame and its stand-in slates use a few extra dark tones in `site.css`: give them token names.
- **JavaScript.** Plain TypeScript modules, one per interactive part, loaded only on pages that use them: `header`, `strip`, `timeline`, `compare`, `packages`, `radius`, `form`, `bar`. Port the logic from `site.js`. Every part enhances HTML that already reads and works without it.
- **Languages.** Polish is the default at `/`, English lives at `/en/`. Real pages and real links, no client-side toggle. The language link keeps the visitor on the same section (same `id` values in both languages: `process`, `work`, `packages`, `where`, `about`, `voices`, `faq`, `audit`).
- **Words.** `src/content/pl.ts` and `en.ts`, generated once from the two JSON files, behind one shared type so a missing string fails the build. No string is typed into a component.
- **Facts in one place.** `src/config/site.ts` holds every price, the travel radius, handles, URLs, the booking link, the contact email, the legal entity, the reply time and the feature flags. Copy that states a fact reads it from there.
- **Pages.** `/`, `/en/`, `/dziekuje/`, `/en/thank-you/`, `/polityka-prywatnosci/`, `/en/privacy/`, a 404 page, and `/styleguide/` in dev and preview builds only. Each page links to its counterpart in the other language. Reserve `/realizacje/` for case studies later. Do not build it now.
- **Form delivery.** Pick the simplest reliable option for the host you find (the host's own form handling, or a small server endpoint through the host's official Astro adapter). Tell me which account or keys I need to set up, in plain steps. Until that exists, 6.9 describes the fallback.
- **Later, not now.** A client portal with logins. Do not build it. Just do not choose anything that blocks adding server routes later.

## 5. The look

Master Control is my private HQ app, and every document my tools make wears the same look. The site is the third member of that family: near-black ground, Krem text, Szmaragd for the one thing a section is about, a soft halo behind it. Modern, premium, sharp. Practical in tone: closer to a well-run building site than a glossy agency.

### 5.0 The idea behind every component

My offer is a rhythm: one day of filming becomes reels every week. I am an editor by craft. So the site is drawn in the language of an editing timeline, and it reuses three objects everywhere.

- **The tile.** A Krem rectangle in 9:16 is one reel. It is the same object in the hero strip, the month timeline, the package board and the sample picker. Filled means delivered or included. An empty outline means not in this package.
- **The blocks.** A sand block is time I need from the client. A forest block is my work. A Krem block is something the client receives.
- **The playhead.** A thin Szmaragd line. In the hero it sweeps once across the month. In the timeline it is the marker the visitor moves. In the header it shows how far down the page they are.

Nothing is decoration for its own sake. If you ever need a new visual, build it from these three objects.

### 5.1 Tokens (copy exactly)

```css
:root {
  color-scheme: dark;

  /* type */
  --fd: "Inter Tight", Inter, system-ui, -apple-system, "Segoe UI", sans-serif; /* headlines, figures, names */
  --ft: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;                /* text, labels, buttons */

  /* surfaces */
  --bg: #040605;     /* page ground */
  --card: #090d0a;   /* panel */
  --card2: #0e1410;  /* inputs, quiet buttons, segmented controls */
  --card3: #151c17;  /* hover, bar tracks, idle picker tiles */
  --line: rgba(244, 236, 220, .07);   /* hairline */
  --line2: rgba(244, 236, 220, .13);  /* stronger hairline */

  /* text */
  --ink: #f4ecdc;    /* Krem */
  --mute: #b2ad9f;   /* supporting text */
  --dim: #8c897e;    /* the faintest tone that may carry words */

  /* brand */
  --acc: #11c074;         /* Szmaragd: the light */
  --acc-ink: #04140d;     /* text on Szmaragd and on sand */
  --deep: #123a2c;        /* Leśna zieleń: my work, shadows, glows */
  --deep-hi: #1a6247;     /* Leśna zieleń, lifted: the small role mark on dark ground */
  --sand: #d9b77e;        /* the client's part */
  --paper: #f4ecdc;       /* Krem as a surface: what the client receives */
  --paper-ink: #123a2c;   /* text on Krem */
  --paper-mute: #566f61;  /* supporting text on Krem */
  --paper-acc: #0a7446;   /* green marks on Krem */
  --red: #ff5a4e;         /* form errors only */

  --soft: color-mix(in srgb, var(--acc) 12%, transparent);
  --glow: color-mix(in srgb, var(--acc) 42%, transparent);

  /* shape and motion */
  --r: 22px;       /* panels, portrait */
  --r-in: 14px;    /* blocks inside a panel */
  --r-btn: 13px;   /* buttons, inputs */
  --r-clip: 10px;  /* timeline clips */
  --r-sm: 3px;
  --ease: cubic-bezier(.2, .7, .2, 1);
  --mast: 68px;    /* header height, also the scroll offset of every section */
}
```

### 5.2 Colour roles

- **Szmaragd is the light, not a paint.** It marks the one action (the audit button), the one lit phrase of a section, the playhead, the brand mark and the current state of a control. Never body text, never a large fill other than the button, never more than one lit phrase per section.
- **Three role colours, always solid fills, always with the same meaning.**
  - Sand with dark ink: what I need from the client ("Twoja część").
  - Leśna zieleń with Krem text: my work ("Moja część").
  - Krem with Leśna text: what the client receives ("Dostajesz"): plans, reels, reports. Krem is paper.
- Depth comes from luminance steps (`--bg`, `--card`, `--card2`, `--card3`) and hairlines, not from heavy borders or drop shadows.
- Never Szmaragd on Krem: the contrast is about 2 to 1. Green on Krem is `--paper-acc`.
- Red appears only in form errors, always with words.
- One theme. The site is dark by design and does not follow the system light setting.

### 5.3 Type

Inter Tight for headlines, figures and names. Inter for everything else. Self-host both as WOFF2, subset to Latin plus Polish, `font-display: swap`, with fallback metrics tuned so the swap does not shift the layout. Preload only the file the H1 uses. Test every weight with "Zażółć gęślą jaźń".

| Role | Font | Size | Tracking | Line height |
|---|---|---|---|---|
| H1, two sentences | Inter Tight 700 | clamp(42px, 7.6vw, 104px) | -0.036em | 0.98 |
| H2 | Inter Tight 700 | clamp(34px, 5.2vw, 64px) | -0.03em | 1.04 |
| H3, the sample sentence | Inter Tight 600 | clamp(22px, 2.5vw, 30px) | -0.02em | 1.16 |
| Price | Inter Tight 600 | clamp(42px, 4.6vw, 58px) | -0.035em | 1 |
| Hero figures | Inter Tight 600 | clamp(24px, 2.6vw, 32px) | -0.03em | 1 |
| Row, clip and step titles | Inter Tight 600 | 13.5px to 20px, as in `site.css` | -0.01em | 1.2 to 1.45 |
| Lead | Inter 400 | clamp(18px, 1.55vw, 20px) | 0 | 1.5 |
| Body | Inter 400 | 17px, 16px under 600px | 0 | 1.55 |
| Small text and labels | Inter 500 | 14px, never under 13px | 0 | 1.4 |
| Buttons | Inter 500, 600 on the audit button | 16px | 0 | 1 |

Headlines use `text-wrap: balance`, paragraphs `text-wrap: pretty`, numbers that change or line up use tabular figures. Sentence case everywhere.

### 5.4 The lit phrase

A headline is one or two short sentences, each on its own line. In the content files a headline with two parts has its second part lit: Szmaragd text, a text glow of 28px at 28 percent, and a soft elliptical wash of Szmaragd at 15 percent behind the words. A headline with one part stays plain Krem. Subtle, never neon. It must survive the phrase wrapping onto two lines on a phone, as it does in the reference at 320px.

### 5.5 Parts

All of these exist in `site.css`. Port them, do not redraw them.

- **Ground.** `--bg` with one forest light from the top right, painted on a fixed pseudo-element (never `background-attachment: fixed`, which stutters on phones).
- **Panel.** `--card` with a forest wash in its top right corner, a `--line` border and a 22px radius. At most one panel per section. Inside it use hairlines and space, not more boxes.
- **Buttons.** `.btn` is the quiet button. `.btn-acc` is the Szmaragd one and appears once per section at most, the header aside. Minimum height 48px. Press scales to .97.
- **Segmented control.** A row of options styled as one control: radio inputs for the package level and the example topics, two toggle buttons for the versions of a reel. The chosen option is Krem with forest text.
- **Role mark.** A block 8 by 13px with a 2.5px radius in the role colour, followed by its label. It replaces pills, badges and legends. The same mark in sand also flags a stand-in ("Przykład").
- **Rows.** A label column in Inter Tight 600, the value in `--mute`, split by `--line2` hairlines. Rows go wherever a grid of cards would otherwise go.
- **Tile.** 9:16, 6px radius, Krem with a two-digit number in forest ink, or an empty outline.
- **Steps.** Numbered, the numeral in Inter Tight 600 Szmaragd, only for things that happen in order.
- **Focus and selection.** A 2px Szmaragd outline with a 2px offset on `:focus-visible`. Selection is forest with Krem text.
- **Icons.** Inline SVG, 24px grid, 1.6px stroke, round caps, `currentColor`. The reference needs three: the menu, the plus of the FAQ and the arrow of a select.
- **Layout.** Content up to 1200px wide, side padding `clamp(20px, 4vw, 48px)`, section spacing `clamp(72px, 10vw, 136px)`. Sections are separated by space and one `--line` hairline, never by coloured bands. Breakpoints at 960px (two columns become one, links fold into the menu), 820px (phone bar on, header button off, package weeks become rows), 600px (phone type and padding) and 380px (small phones). The month timeline switches on the width of its own panel, at 1000px, with a container query.

### 5.6 Motion: the complete list

Nothing moves except what is listed here. Everything is finished at rest: no content waits for a scroll position to become visible.

1. Hero entrance: headline, copy and strip rise 14px and fade in over .62s with `--ease`, 80ms apart, once.
2. Hero strip: the playhead sweeps once over 2.6s when the strip is 60 percent in view. It replays when a mouse enters the panel.
3. Month timeline: one tour of the nine stages, 850ms each, when the panel is 55 percent in view. Any input from the visitor stops it for good.
4. Package change: the tiles of the chosen package fill one after another, 45ms apart, .5s each.
5. Before and after: the thin progress line in the phone. With a real video it shows real progress.
6. Hovers take .18s, presses .12s, the FAQ plus turns 45 degrees in .25s.
7. The header line follows the scroll position.

Under `prefers-reduced-motion` items 1 to 5 do not run and the page shows the finished state at once.

### 5.7 Never

Pills for labels. ALL CAPS labels. Middle dots as separators (use commas). Em dashes. Decorative arrows. Emoji. Gradient text. Glass cards. Stock photos or illustration packs. A row of three feature cards. A box around every block. A second accent colour. A light theme. Parallax, scroll hijacking, scroll-triggered reveals, intro animations, a custom cursor. Text under 13px. Anything that reads as a template.

## 6. The page

One page per language. Order: header, hero, month timeline, before and after, packages, where we film, about, client feedback, FAQ, audit, footer. Every section after the hero starts with a hairline. Headlines sit on the left, except in About, where the portrait does. Where a section has a lead, it sits to the right of the headline on wide screens and under it on narrow ones.

For each part below: the reference shows the look, this text says what must hold.

### 6.0 Header

- Sticky, 68px, `--bg` at 82 percent with a 14px backdrop blur and a hairline under it.
- Left: "DK" in Szmaragd, then "Damian Kaczor" over "Content Partner". It links to the top of the page.
- Right: five section links, the PL and EN links (each 36 by 44px, the current one in Szmaragd with a 2px underline), and the audit button.
- The hairline under the header carries the page playhead: a 1px Szmaragd line whose width is the scroll position.
- At 960px and below the links fold into a menu built on `details` and `summary`, so it opens without JavaScript. It closes after a link is chosen. At 820px and below the audit button leaves the header because the phone bar takes over (6.10).
- A skip link is the first focusable element.

### 6.1 Hero and the month strip

**Purpose.** Answer "is this for me" and "what do I get" before any scroll, and show the offer as one picture.

- A meta line: who it is for on the left, where I work on the right.
- The H1 in two sentences, the second one lit: "Jeden dzień nagrań." "Rolki co tydzień."
- Below, two columns. Left: the promise, the audit button (to `#audit`), a text link to the packages, and the price line with the price in Krem. Right: the month strip.
- **The month strip** is a panel with one row: a sand block labelled "Dzień nagrań", then four weeks, each with two numbered Krem tiles, 01 to 08. Under a hairline sit two figures with role marks: "1 dzień" with "Twojego czasu przed kamerą" and "8 rolek" with "w miesiącu, 2 co tydzień".
- **Behaviour.** At rest all eight tiles are filled. When the strip comes into view the tiles empty, a Szmaragd playhead sweeps from left to right, each tile fills as the line passes it and the figure counts from 0 to 8. Then it rests in the filled state again.
- **Without JavaScript or with reduced motion:** the finished strip, no sweep.
- **Phone.** The sand block becomes a full-width bar above the four weeks. Under 600px the line itself is hidden and the tiles still fill in order.
- **Access.** The strip is one image for assistive technology, with the sentence from `hero.strip_alt`. The two figures are real text.
- The H1 is the largest paint. There is no image and no video in the hero.

### 6.2 The month timeline

**Purpose.** Show how little the client has to do, and that the reels keep coming. This is the signature piece of the page.

- Headline in two sentences, the second lit: "Ty mówisz." "Resztą zajmuję się ja." The lead sits beside it.
- **Source HTML: the ledger.** One list item per stage, with the stage name and, for each role that has something in that stage, a role mark, a bold title and one sentence. The three stages at the start of the month carry a small "1 / 3", "2 / 3", "3 / 3". The four weeks are one item, "Tygodnie od 1 do 4", whose "Dostajesz" row ends with eight small tiles. This is what a narrow panel, a screen reader and a browser without JavaScript get, and it is complete.
- **Enhancement: the tracks.** When JavaScript runs and the panel is at least 1000px wide, the ledger is replaced by three tracks over nine stages.
  - Columns: a head column, then "Przed startem" (one stage), "Początek miesiąca" (three), "Tydzień 1" to "Tydzień 4", "Koniec miesiąca".
  - Rows: "Twoja część" in sand, "Moja część" in forest, "Dostajesz" in Krem. Each clip shows its title only.
  - In the four weeks the sand row holds one dashed, hatched ghost clip across all four ("Od Ciebie tylko szybkie akceptacje"), because my client's effort there is close to nothing. The forest row holds one clip across all four ("Montaż i publikacja"). The Krem row holds two numbered tiles per week.
  - The two "Dzień nagrań" clips are joined by a short tick: it is one event with two sides.
- **The inspector** under the tracks shows the stage in hand: its name, "Etap 4 z 9", and up to three cells (role mark, title, one sentence). A role with nothing in that stage leaves its cell empty. Its height is reserved so nothing jumps.
- **The playhead** sits in the gap before the stage in hand, so it never crosses a clip's words. The clips of that stage get a Krem ring.
- **Input.** A mouse moves the playhead by hovering. A finger moves it by pressing or dragging sideways, and vertical scrolling stays free. The keyboard reaches a visually hidden range input (label from `process.scrub`, value text is the stage name) and moves it with the arrow keys. Focus on that input shows on the playhead's head.
- **The tour** from 5.6 runs once, ends on stage 1 and never restarts.

### 6.3 Before and after: hold to compare

**Purpose.** Proof. The visitor feels the difference between raw footage and my edit with the gesture they already know from Instagram: press and hold.

- Headline in two sentences, the second lit: "To samo nagranie." "Dwie wersje." The lead explains the gesture.
- **Left: a phone.** A CSS frame, at most 300px wide, with a 9:16 screen. A tag in the screen's corner always names the version on show: "Mój montaż" as a dark tag, "Oryginał" as a Krem tag. A thin progress line sits at the bottom.
- **Right, top to bottom:**
  - A counter, "01 / 03".
  - One sentence about the sample, as an H3.
  - Two length bars, drawn to the same scale: "Oryginał 0:41" in a dim tone, "Mój montaż 0:29" in Krem, and the difference in words, "Krócej o 12 s".
  - "Co się zmieniło": three rows with a time, a title and a sentence.
  - A segmented switch, "Oryginał" and "Mój montaż", with the hint "Przytrzymaj, żeby zobaczyć oryginał".
  - The picker: one small 9:16 tile per sample. The current one is Krem with a Szmaragd ring.
- **Gesture.** Pressing and holding the screen shows the other version. Letting go brings back the resting version. The switch sets the resting version, so it is also the complete keyboard path. A finger waits 140ms before the flip, so scrolling past the phone never flashes. Vertical scroll stays free, and there is no text selection and no long-press menu on the screen.
- **Switching versions uses `visibility` only.** No opacity, transform, filter, mask or clip-path on or around the layers. That rule exists for iOS video and holds from day one.
- **With a real sample** (section 7 says when that happens):
  - Two videos are stacked in the screen: the edit, and the raw footage with `object-fit: contain` on a dark ground so horizontal footage shows its bars.
  - Nothing loads but the poster until the visitor presses play. The first press starts both videos inside the same tap handler, muted, as iOS requires. Only the version on show is audible, and sound is off until the visitor turns it on with a sound button.
  - A quick tap on the screen (under 200ms) toggles play and pause. A hold compares. The reference flips at once for a mouse because it has no video to pause. With video use the tap and hold split for every pointer.
  - While held, the raw video plays from the matching moment. Each sample carries `sync` pairs of [edit seconds, raw seconds] at its cuts. Map between them piece by piece. Without pairs, map in proportion to the two lengths.
  - The rows under "Co się zmieniło" become buttons that jump to their time.
  - Every sample has captions for the edit, and a transcript behind a "Transkrypcja" disclosure.
  - One video plays at a time across the page. Choosing another sample stops the current one.
- **Phone.** The phone frame comes first and is centred. Everything else follows in the order above.

### 6.4 Packages: the month board

**Purpose.** Answer "what does it cost" by letting the owner plan a month, not by comparing three cards.

- Headline: "Zaplanuj miesiąc." The lead says that one tile is one reel.
- **One panel.** Its top bar holds two segmented controls.
  - "Ile rolek miesięcznie?": "4 Start", "8 Partner", "12 Partner+". Partner is chosen on load.
  - "Przykładowe tematy dla:": "biura nieruchomości", "firmy remontowej".
- **Left column, the offer.**
  - The package name. Partner carries a Szmaragd role mark with "Polecany".
  - The rhythm in two lines: "2 rolki tygodniowo", "8 rolek w miesiącu".
  - The price: "3 000 zł" with "netto / miesiąc". Start and Partner+ show "Wycena indywidualna" in a smaller figure with "ustalamy przed nagraniami".
  - One button: "Zapytaj o pakiet Partner". It is the Szmaragd button for Partner and a quiet button for the other two. It goes to `#audit` and preselects that package in the form.
- **Right column, the board.**
  - Four weeks side by side. Each week has three tile slots.
  - Start fills one slot per week, Partner two, Partner+ three. Filled tiles are numbered through the month, 01 to 12. Empty slots stay as outlines: they show what the next level adds without a word.
  - Under each week sit that week's example topics for the chosen kind of firm, numbered like the tiles.
  - Under the weeks, rows of facts in two columns: "Nagrania", "Plan", "Montaż", "Raport", "Publikuję na".
- **Changing the level** swaps the offer, the tiles, the topics and the facts in place. The new tiles fill in as in 5.6. Reserve the panel's height so the page does not jump between levels.
- **Without JavaScript** the control bar is hidden and all three packages are shown one under another, each complete.
- Under the panel: the terms line, then "Dodatki" as rows with the name on the left and the price on the right.
- **Phone.** The offer comes first. Each week becomes a row: its tiles on the left, its topics on the right. Then the facts.
- Prices and reel counts come from the config. The example topics are examples and are labelled as such by the control.

### 6.5 Where we film: the radius

- Headline: "Gdzie nagrywamy?"
- **Left: three rows.** "Na miejscu" (Warszawa + 20 km), "Z dojazdem" (further than 20 km) and "Zdalnie" (the client films with my guide). Each has a small label, a title and a short text.
- **Right: a diagram, not a map.**
  - A disc for Warszawa.
  - A Szmaragd ring with its label set along the arc: "20 km od granic miasta, dojazd w cenie".
  - Seven towns as dots with names: Legionowo, Marki, Wołomin, Otwock, Piaseczno, Pruszków, Łomianki. Their positions are schematic, by compass direction.
  - A dashed outer ring labelled "dalej: stawka za kilometr".
  - A caption: "zdalnie: z dowolnego miejsca".
- **Behaviour.** Hovering or tapping a row lights its zone in the diagram and turns the row's title Szmaragd. "Na miejscu" is lit on load. The rows are not controls and take no tab stop: the diagram only illustrates what the text already says.
- **Access.** The diagram is one image with the description from `where.map.alt`.
- **Production changes.** Town names stay at 13px or more at every width from 320px (HTML labels placed by percentage over the SVG, or fewer towns on small phones). No map tiles and no third-party map, ever.
- The English page names the five countries in the remote row. The Polish page does not.

### 6.6 About

- A portrait on the left in a 4:5 frame with a forest ground and a caption. The text on the right: the label "O mnie", the headline "Z placu budowy" "przed kamerę." with the second part lit, one lead sentence, four rows ("Sprzedaż", "Remonty", "Języki", "Dyplom") and a closing paragraph.
- Use `assets/portrait.png` until I send a better photo. Serve it as AVIF or WebP with width and height set.
- On a phone the portrait comes first.

### 6.7 Client feedback

- Headline "Opinie klientów", then up to three quotes side by side, split by hairlines. Each quote is one sentence in Inter Tight, followed by a name and a firm.
- I have no client feedback to publish yet. The reference shows the slot with stand-in text and a sand "Przykład" mark so I can see the design. Section 7 says what production does.
- With one quote, set it wide and larger. With two, two columns.

### 6.8 FAQ

- Headline on the left, ten questions on the right.
- Native `details` elements that share one `name`, so opening one closes the others without script.
- The plus turns into a cross and goes Szmaragd on the open item.
- The answers to "Czy gwarantujesz wyświetlenia?" and "Czy potrzebujesz mojego hasła?" start with "Nie." Keep that first word.
- The English FAQ differs from the Polish one in question 9. That is intended.

### 6.9 Audit form

**Purpose.** The one conversion.

- **Left.** The label "Bezpłatny audyt, 15 minut", the headline "Spójrzmy na" "Twój profil." with the second part lit, the lead, and three numbered steps.
- **Right, a form in a panel**, in this order:
  - Imię i nazwisko (required)
  - Nazwa firmy (required)
  - Branża (required, select)
  - Gdzie pracujemy? (required, select)
  - Link do profilu lub @nazwa (optional)
  - Co chcesz osiągnąć? (required, with the example as placeholder)
  - Pakiet (select, starts on "Jeszcze nie wiem", preselected by the package buttons)
  - E-mail (required)
  - Telefon (optional)
  - The consent checkbox (required) with a link to the privacy policy
  - The button "Zgłaszam się na audyt", full width, Szmaragd
  - A status line, then "Wolisz napisać? Instagram @damian__kaczor"
- Optional fields say "opcjonalnie" in their label. Required fields are not starred: the optional ones are marked.
- Every field has a visible label, the right `autocomplete` and `inputmode`, and a 50px tall input with 16px text so iOS does not zoom.
- **Checks** run on submit, in the page language. Each wrong field gets its own message under it, tied with `aria-describedby`, and `aria-invalid`. Focus moves to the first wrong field. The status line is a live region. Nothing the visitor typed is ever lost.
- **Sending.** The button shows "Wysyłanie…" and is disabled. On success the visitor lands on the thank-you page. On failure the error text from the content files appears and the form keeps its data.
- **Spam.** A hidden honeypot field and a minimum fill time. No CAPTCHA.
- **Booking link.** If `bookingUrl` is set, the thank-you page offers "Wybierz termin". If not, the lead and step 2 use their `nobooking` wording and the thank-you page uses `thanks_nobooking` with my reply time.
- **Until form delivery exists,** show the left column as it is and put two direct links in the panel in place of the form: Instagram, and my email once I give it. Never ship a form that silently sends nothing. The reference's "To jest podgląd projektu" line belongs to the reference only.

### 6.10 Footer, phone bar, small pages

- **Footer.** "DK", the line with my name, role and address, links to Instagram and the privacy policy, and the company details. The bracketed stand-in for company details never ships: until I give the details, that line is absent and the launch guard names it.
- **Phone bar.** At 820px and below, a floating bar with "15 minut, online" and a small audit button. It appears once the hero's buttons have left the screen and hides while the audit section is on screen. Respect the safe area at the bottom of iPhones, and give the footer enough bottom padding that the bar never covers it.
- **Thank-you, privacy and 404 pages** use the same header and footer, one column of text, and the copy under `small` in the content files. The thank-you pages and the styleguide carry `noindex`.
- **`/styleguide/`** (dev and preview only) shows every token, every part from 5.5 and every component in each of its states, with stand-ins and with one fixture sample, so later sessions can check the look in one place.

## 7. Stand-ins, and how real material arrives

Two things on the page wait for other people: showcase reels need my clients' permission, and client feedback does not exist yet. The design is ready for both.

**Data.**

```ts
// src/content/samples.ts
export type Sample = {
  id: string;                        // "lazienka-mokotow"
  niche: 'agency' | 'renovation' | 'other';
  cleared: boolean;                  // written permission from everyone shown or named
  edit: { src: string; poster: string; seconds: number };
  raw:  { src: string; poster: string; seconds: number };
  sync?: [number, number][];         // [edit seconds, raw seconds] at the cuts
  sentence: { pl: string; en: string };
  moments: { at: number; title: { pl: string; en: string }; text: { pl: string; en: string } }[];  // three
  captions: { pl?: string; en?: string };     // VTT files for the edit
  transcript: { pl?: string; en?: string };
};
export const samples: Sample[] = [];   // empty today

// src/content/voices.ts
export type Voice = { quote: { pl?: string; en?: string }; name: string; firm: string; cleared: boolean };
export const voices: Voice[] = [];     // empty today
```

**Rules.**

- **Dev and preview builds** with no cleared sample show the three stand-in slates exactly as in the reference (the number, "Miejsce na rolkę", the mock caption, the "Przykład" mark, the example lengths and moments from the content files). With no cleared voice they show the feedback slot as in the reference.
- **The production build never shows a stand-in.** With no cleared sample, the before and after section and its link in the header and menu are left out, and the page closes up. With no cleared voice, the feedback section is left out. I can override this with one flag in the config (`showStandIns`) if I decide to launch with the slots visible.
- A sample or a voice with `cleared: false` is treated as absent in every build except the styleguide.
- One to three cleared samples fill the picker in order. More than three: the picker scrolls sideways inside its own row.
- The launch guard (section 11) reports both as "open, my decision", not as blockers.

**What I will hand you per reel:** the raw file and the finished file, both vertical if I have them; one sentence about what the edit changes for the viewer; three moments with their times; a captions file or my check of your transcript; and my confirmation that everyone shown said yes. Add the sample with one entry and one `npm run media` (section 9). Nothing else in the code should need to change.

## 8. Words

- Use the copy in the content files as written. Appendix A and B print it for reading. Where you need a string that is not there (field messages, the privacy policy), write it in the same voice and list every new string in the pull request for my review.
- Polish speaks to "Ty", with capitals on Ty, Twój, Ci, Ciebie. Short sentences, numbers, no buzzwords, no superlatives. The tone of a capable site manager, not a creative agency.
- Never "montażysta", "video editor" or "editor" as my title. I am a Content Partner in both languages.
- Talk about their clients, enquiries and listings, not editing techniques. Say "rolki", never "filmy". Filming is "nagrania" and the day is "dzień nagrań", never "dzień zdjęć" (an agent hears a photo session). "Opis" is the text under a reel, "okładka" its cover, "napisy" the words on screen. Say "pierwsze zdanie" where an editor would say hook, and "animowane grafiki" where an editor would say motion graphics.
- Never promise views, leads or revenue. Promise consistency, quality and a monthly review against one agreed goal.
- No em dashes and no middle dots anywhere I will read: site copy, comments, commits, pull request text. Write ranges in words: "od 2 do 4" or "1 lub 2" in Polish, "2 to 4" in English.
- Numbers: "3 000 zł netto" in Polish (a non-breaking space inside the number and before the unit), "3,000 PLN net" in English.
- Polish typography, done by a build-time helper: single-letter words (a, i, o, u, w, z) are tied to the next word with a non-breaking space, and numbers stay with their units (3 000 zł, 15 minut, 20 km). Polish quotation marks are „ and ”.
- English is British English and was written natively, not translated line by line. It serves two readers: English-speaking owners in Poland, and firms abroad who work with me remotely. That is why its hero line, its remote row and its FAQ 9 differ from the Polish page. Do not "align" them.
- Bracketed text in the content files, such as `[czas odpowiedzi]`, `[link]` and the company details line, marks a fact I still owe. It is filled from the config and never ships in brackets.

## 9. Media

- Originals live in `media-src/` and are never served. `media-src/samples/<id>/raw.mp4` and `edit.mp4` are the inputs for a sample.
- `npm run media` builds what the site serves into `public/media/` with ffmpeg: H.264 MP4 with faststart, `yuv420p`, at most 30 frames a second, AAC audio. The edit at 720 by 1280 and 540 by 960, the raw at 540 on its short side. WebP posters for both, taken from a frame I can name per sample. If ffmpeg is missing, install it or tell me.
- Budget: a 30 second clip is under 5 MB at 540p and under 9 MB at 720p. Serve 540p to phones and 720p to wide screens.
- No video bytes move before the visitor presses play. Posters load lazily, with width and height set.
- Captions and transcripts: I export subtitle files from my editor, or you transcribe from the audio and I check the result. Nothing is published with unchecked captions.
- Images: AVIF or WebP with width and height set. The portrait is the only photograph on the page.
- If I send my own phone frame (`phone-mockup.svg`), swap it in for the CSS frame. Until then the CSS frame is the design.

## 10. Search, speed, access, privacy

- **Search.** A title and description per language (in the content files under `meta`). Canonical URLs on `https://www.damiankaczor.com`. `hreflang` for pl, en and x-default. JSON-LD for Person (Damian Kaczor, Content Partner, Polish and English) and for the service (area served: Warsaw and 20 km around). Sitemap and robots.txt. One Open Graph image per language in the house look: the H1 on the dark ground with the lit phrase and the eight tiles. A favicon from the "DK" mark. Polish target phrases: "rolki dla biur nieruchomości", "rolki dla firm remontowych", "nagrywanie rolek Warszawa". They are already in the copy. Never stuff them.
- **Speed.** Lighthouse mobile 95 or better in all four categories on the home page in both languages. Largest paint under 2.5s on a mid-range phone, no layout shift, script on the home page under 15 KB compressed, styles under 15 KB compressed, fonts under 150 KB on first view.
- **Access.** WCAG 2.2 AA. A skip link. A full keyboard path through the menu, the month marker, the version switch, the sample picker, the package controls, the FAQ and the form. Visible focus. Text contrast of at least 4.5 to 1 (the tokens pass when used as described). State is never shown by colour alone. Anything a finger presses is at least 44px tall and 36px wide. Reduced motion honoured. No sideways scroll at 320px. The page reads correctly with styles and scripts off.
- **Privacy.** No cookies, no trackers, no fonts or scripts from other servers, so no cookie banner. If I want numbers later it will be a cookieless tool that counts one thing: audit forms sent. The form collects personal data, so the privacy policy page is required: draft it in plain language in both languages, with named gaps for the data controller, and mark it "needs review by my accountant or lawyer".
- **Browsers.** Current and previous versions of Safari (iOS and macOS), Chrome, Firefox, Edge and Samsung Internet. The design uses `color-mix`, container queries, `:has`, `text-wrap` and exclusive `details`. Each one must fail soft: check what the oldest browser on this list does and add a plain fallback where the page would otherwise break.

## 11. How to work

1. **Look first.** Open the reference and use it as section 0 says. Read the repo, find the deploy setup, then post a short plan and only the questions that block you. Do not wait on anything section 12 already covers.
2. **Foundation.** Scaffold, tokens, fonts, base styles, header, footer, language routing, the content and config files, and `/styleguide/` with every part from 5.5.
3. **The Polish home page,** section by section in page order, phone first, with stand-ins.
4. **Parity check.** Write `npm run parity`: a script that opens the reference and your build side by side in a real browser and saves one image per section at 390px and 1440px, reference on the left, build on the right. Fix what differs. What still differs after that, list with the reason.
5. **Stop and show me.** Send the parity images, the preview link and your list of differences. Wait for my yes. This is the only planned stop.
6. **Everything else.** The English page, the small pages, form delivery, the media script with one fixture sample in the styleguide, search tags, the production rules of section 7.
7. **Check your own work** before you call anything done. Run the build. Open the pages in a real browser. Run the parity script in both languages. Check 320, 390, 768, 1024, 1440 and 1920px for sideways scroll. Run Lighthouse and an accessibility scan. Walk the page with the keyboard only, with JavaScript off, and with reduced motion on. Fix what you find and say what you could not test.
8. **Hand over** as a draft pull request with: what you built, the parity images, every decision you made on my behalf, every new string for my review, the launch checklist, and a short list of what I should test on my iPhone from the preview link. The hold gesture, the month marker and the form come first on that list.

Also write:

- `CLAUDE.md`: the rules of sections 5 and 8 in short form, the commands, where facts and copy live, how to add a sample and a client quote, and the line "the look is ported from design-reference, do not restyle".
- `LAUNCH-CHECKLIST.md`: section 12, kept up to date.
- A launch guard: the production build fails with a plain list while any launch blocker is open (form delivery, legal details, privacy policy review, any bracketed stand-in left in the output). Preview builds only warn.

Small commits, one per part. I am not a developer: explain anything I must click or set up in plain steps. If a frontend design skill is available to you, use it for craft and review, never to change the palette, the type or a component.

## 12. What I still owe you (launch checklist)

Build with named gaps. None of these may be guessed.

1. Where the site is hosted, and my yes before any build setting changes.
2. The legal entity for the footer and the privacy policy, confirmed with my accountant, and whether prices show "+ VAT".
3. The email that receives audit requests, and the form delivery account you ask me to set up.
4. A booking link for the 15-minute audit, or my decision to arrange calls by reply. Either way, the reply time I can promise on the thank-you page.
5. Showcase reels: for each one the raw and the finished file, a sentence, three moments, captions, and permission from everyone shown. Until then section 7 decides what the page shows.
6. Client feedback: real quotes with a name, a firm and permission.
7. A better portrait, or my OK to keep the cut-out.
8. Remote pricing. In Poland the filming cost comes off the quote. For firms abroad I have not settled the price. Until I do, the English page states no remote price.
9. Final package names. Start, Partner and Partner+ are working names.
10. Prices for Start, Partner+ and the add-ons, if I decide to publish them.
11. My review of all English copy and of every new string in either language.
12. My test of the preview on my own iPhone.
13. My decision to launch with or without the before and after section and the feedback section, if they are still empty.

## Appendix A. Polish copy (use as written)

This is `design-reference/content/pl.json` printed for reading. The keys are the same. If this appendix and the file ever differ, the file wins.

- A headline with two parts (`h1`, `h2`, shown here split by a bar) has its second part lit. A headline with one part stays plain.
- A bar between values separates the items of a list, for example a title and its sentence.
- `{n}` and `{m}` are filled by the page. Text in square brackets is a fact I still owe (section 8).
- `(none)` means that role has nothing in that stage of the month.

### lang

- pl

### meta

- `title`: Rolki dla biur nieruchomości i firm remontowych w Warszawie | Damian Kaczor
- `desc`: Nagrywanie rolek w Warszawie i do 20 km od granic miasta albo zdalnie. Plan, scenariusze, nagrania, montaż, publikacja i raport. Partner: 8 rolek za 3 000 zł netto. Bezpłatny audyt, 15 minut.

### skip

- Przejdź do treści

### role

- Content Partner

### nav

  1. process | Jak to działa
  2. work | Realizacje
  3. packages | Pakiety
  4. about | O mnie
  5. faq | FAQ

### menu

- Menu

### cta

- Bezpłatny audyt

### hero

- `who`: Rolki dla biur nieruchomości i firm remontowych
- `where`: Warszawa + 20 km i zdalnie
- `h1`: Jeden dzień nagrań. | Rolki co tydzień.
- `promise`: Układam plan, piszę scenariusze, nagrywam i montuję. Potem publikuję rolki, a po miesiącu sprawdzamy, z czym zwrócili się do Ciebie klienci.
- `cta`: Umów bezpłatny audyt
- `link`: Zobacz pakiety
- `price`: Partner, 8 rolek miesięcznie, | 3 000 zł netto
- `shoot`: Dzień nagrań
- `week`: Tydzień
- `fig1`: 1 dzień | Twojego czasu przed kamerą
- `fig2`: 8 rolek | w miesiącu, 2 co tydzień
- `strip_alt`: Jeden dzień nagrań na początku miesiąca, potem dwie rolki w każdym z czterech tygodni.

### process

- `h2`: Ty mówisz. | Resztą zajmuję się ja.
- `lead`: Tak wygląda miesiąc w pakiecie Partner. Od Ciebie: jedna rozmowa, akceptacja planu, jeden dzień nagrań i przegląd na koniec miesiąca. Gotowe rolki wychodzą co tydzień.
- `tracks`:
  - `you`: Twoja część
  - `me`: Moja część
  - `get`: Dostajesz
- `short`:
  - `you`: Ty
  - `me`: Ja
  - `get`: Dostajesz
- `groups`:
  1. Przed startem | 1
  2. Początek miesiąca | 3
  3. Tydzień 1 | 1
  4. Tydzień 2 | 1
  5. Tydzień 3 | 1
  6. Tydzień 4 | 1
  7. Koniec miesiąca | 1
- `phases`:
  1.
    - `when`: Przed startem
    - `you`: Bezpłatny audyt | 15 minut online.
    - `me`: Oglądam profil | Ustalam, do kogo mają trafić rolki.
    - `get`: Kierunek | Wiesz, do kogo mówimy.
  2.
    - `when`: Początek miesiąca
    - `you`: Rozmowa | Opowiadasz o pytaniach, które słyszysz od klientów.
    - `me`: Wybieram tematy | Biorę je z pytań Twoich klientów.
    - `get`: (none)
  3.
    - `when`: Początek miesiąca
    - `you`: Akceptacja | Zatwierdzasz tematy i scenariusze.
    - `me`: Piszę scenariusze | Pierwsze zdania i krótki plan każdej rolki.
    - `get`: Plan miesiąca | Do akceptacji przed nagraniem.
  4.
    - `when`: Początek miesiąca
    - `you`: Dzień nagrań | Uczysz się tylko pierwszego zdania.
    - `me`: Dzień nagrań | Przywożę sprzęt i światło, prowadzę nagranie.
    - `get`: (none)
  5.
    - `when`: Tydzień 1
    - `week`: 1
  6.
    - `when`: Tydzień 2
    - `week`: 2
  7.
    - `when`: Tydzień 3
    - `week`: 3
  8.
    - `when`: Tydzień 4
    - `week`: 4
  9.
    - `when`: Koniec miesiąca
    - `you`: Przegląd | Sprawdzamy wspólny cel.
    - `me`: Raport | Co zadziałało, a co nie.
    - `get`: Raport i plan | Na kolejny miesiąc.
- `week_you`: Szybkie akceptacje | Od Ciebie tylko krótkie „tak” przed publikacją.
- `week_me`: Montaż i publikacja | Napisy, muzyka, grafiki, okładki, opisy i posty.
- `week_get`: 2 rolki | Wychodzą w tym tygodniu.
- `weeks_label`: Tygodnie od 1 do 4
- `weeks_get`: 8 rolek | Po 2 w każdym tygodniu.
- `ghost`: Od Ciebie tylko szybkie akceptacje
- `scrub`: Etap miesiąca
- `hint`: Przesuń znacznik, żeby zobaczyć każdy etap.
- `step_of`: Etap {n} z {m}
- `note`: Partner: 8 rolek w miesiącu, 2 tygodniowo. W pakiecie Start nagrania trwają do 3 godzin.

### work

- `h2`: To samo nagranie. | Dwie wersje.
- `lead`: Przytrzymaj rolkę, żeby zobaczyć oryginał. Puść, a wróci mój montaż.
- `raw`: Oryginał
- `edit`: Mój montaż
- `hold`: Przytrzymaj, żeby zobaczyć oryginał
- `switch`: Która wersja
- `shorter`: Krócej o {n} s
- `moments`: Co się zmieniło
- `transcript`: Transkrypcja
- `pick`: Wybierz rolkę
- `reel`: Rolka
- `example`: Przykład
- `slate`: Miejsce na rolkę
- `slate_cap`: Tu wejdą | napisy
- `slate_raw`: Surowe nagranie, bez montażu
- `samples`:
  1.
    - `sentence`: Tutaj pojawi się jedno zdanie o tym, co montaż zmienia dla widza.
    - `raw_len`: 41
    - `edit_len`: 29
    - `moments`:
      1. 00:00 | Początek | Najmocniejsze zdanie trafia na sam początek rolki.
      2. 00:07 | Grafika | Liczba, o której mowa, pojawia się na ekranie.
      3. 00:15 | Pauzy | Znikają przerwy między zdaniami.
  2.
    - `sentence`: Drugie miejsce na rolkę: najlepiej z branży nieruchomości.
    - `raw_len`: 52
    - `edit_len`: 34
    - `moments`:
      1. 00:00 | Początek | Pytanie klienta otwiera rolkę zamiast powitania.
      2. 00:09 | Napisy | Kluczowe słowo dostaje kolor marki.
      3. 00:21 | Zakończenie | Wezwanie do kontaktu pada przed ostatnią radą.
  3.
    - `sentence`: Trzecie miejsce na rolkę: najlepiej z remontu.
    - `raw_len`: 38
    - `edit_len`: 27
    - `moments`:
      1. 00:00 | Początek | Najpierw efekt, potem droga do niego.
      2. 00:06 | Przebitka | Widać pracę, o której mowa.
      3. 00:18 | Dźwięk | Muzyka ustępuje, kiedy pada cena.

### packages

- `h2`: Zaplanuj miesiąc.
- `lead`: Wybierz, ile rolek ma wychodzić co tydzień. Jedna kratka to jedna rolka.
- `control`: Ile rolek miesięcznie?
- `badge`: Polecany
- `niche_label`: Przykładowe tematy dla:
- `niches`:
  1. agency | biura nieruchomości
  2. renovation | firmy remontowej
- `week`: Tydzień
- `publish`: Publikuję na
- `row_labels`: Nagrania | Plan | Montaż | Raport
- `items`:
  1.
    - `key`: start
    - `name`: Start
    - `n`: 4
    - `per`: 1
    - `rhythm`: 1 rolka tygodniowo
    - `total`: 4 rolki w miesiącu
    - `price`: Wycena indywidualna
    - `price_note`: ustalamy przed nagraniami
    - `is_price`: no
    - `cta`: Zapytaj o pakiet Start
    - `rows`: Krótka sesja, do 3 godzin | Pierwsze zdania i krótkie scenariusze | Napisy, efekty dźwiękowe, muzyka i kolor | Ustalamy w ofercie
    - `channels`: Instagram
  2.
    - `key`: partner
    - `name`: Partner
    - `n`: 8
    - `per`: 2
    - `rhythm`: 2 rolki tygodniowo
    - `total`: 8 rolek w miesiącu
    - `price`: 3 000 zł
    - `price_note`: netto / miesiąc
    - `is_price`: yes
    - `cta`: Zapytaj o pakiet Partner
    - `rows`: Jeden dzień nagrań | Rozmowa co miesiąc, wspólny cel i scenariusze | Jak w pakiecie Start, plus 1 lub 2 animowane grafiki na rolkę | Raport co miesiąc
    - `channels`: Instagram, Facebook
  3.
    - `key`: plus
    - `name`: Partner+
    - `n`: 12
    - `per`: 3
    - `rhythm`: 3 rolki tygodniowo
    - `total`: 12 rolek w miesiącu
    - `price`: Wycena indywidualna
    - `price_note`: ustalamy przed nagraniami
    - `is_price`: no
    - `cta`: Zapytaj o pakiet Partner+
    - `rows`:
      1. Jeden dzień nagrań
      2. Jak w pakiecie Partner, plus kwartalny przegląd strategii
      3. Jak w pakiecie Partner, plus od 2 do 4 rolek z historią i animowanymi grafikami
      4. Raport, relacje z dnia nagrań i przegląd profilu
    - `channels`: Instagram, Facebook, TikTok, YouTube Shorts
- `topics`:
  - `agency`:
    1. Jak ustalić cenę ofertową?
    2. Jak wygląda pierwsza wycena?
    3. Skąd różnica w cenie podobnych mieszkań?
    4. Co daje umowa na wyłączność?
    5. Jak przygotowuję mieszkanie do prezentacji
    6. Które zdjęcie otwiera ogłoszenie?
    7. Co kupujący zauważa w pierwszej minucie?
    8. Jak przekazuję uwagi po prezentacji
    9. O której godzinie warto pokazać mieszkanie?
    10. Kiedy zmienić cenę ofertową?
    11. O co zapytać po pierwszych prezentacjach?
    12. Co po otrzymaniu oferty od kupującego?
  - `renovation`:
    1. Co kryją płytki pod prysznicem?
    2. Co obejmuje wycena łazienki?
    3. Poznaj osobę, która układa płytki
    4. Ta sama łazienka przed remontem i po nim
    5. Po co fotografujemy ukryte prace?
    6. Od czego zależy cena montażu?
    7. Kiedy wybrać odpływ prysznicowy?
    8. Co sprawdzamy przed położeniem płytek?
    9. Jak ekipa planuje małą łazienkę?
    10. Co sprawdzić przy odbiorze?
    11. Co wpływa na termin zakończenia prac?
    12. Co przygotować do pierwszej wyceny?
- `terms`: Rozliczamy się co miesiąc, bez długoterminowej umowy. Dojazd do 20 km od granic Warszawy w cenie.
- `addons_h`: Dodatki
- `addons`:
  1. Montaż rolki z Twoich nagrań | 200 zł netto za rolkę
  2. Dodatkowa rolka z tego samego dnia nagrań | Wycena indywidualna
  3. Dodatkowy agent, cztery rolki na tej samej sesji | Wycena indywidualna
  4. Spacer po nieruchomości z gimbalem, od 60 do 90 sekund | Wycena indywidualna
  5. Dodatkowy dzień nagrań przy ponad 12 rolkach | Wycena indywidualna
  6. Dojazd powyżej 20 km od granic Warszawy | Stawka za kilometr ustalana z góry

### where

- `h2`: Gdzie nagrywamy?
- `rows`:
  1. site | Na miejscu | Warszawa + 20 km | Przywożę sprzęt i prowadzę nagranie. Dojazd do 20 km od granic Warszawy jest w cenie.
  2. travel | Z dojazdem | Dalej niż 20 km | Podaj lokalizację. Przed rezerwacją potwierdzę w ofercie stawkę za kilometr.
  3. remote | Zdalnie | Nagrywasz z moją pomocą | Dostajesz instrukcję nagrań, 15 minut konsultacji i uwagi do pierwszej próby. Pliki przesyłasz przez wspólny folder. Plan, montaż, publikacja i raport zostają po mojej stronie.
- `map`:
  - `city`: Warszawa
  - `ring`: 20 km od granic miasta, dojazd w cenie
  - `far`: dalej: stawka za kilometr
  - `remote`: zdalnie: z dowolnego miejsca
  - `alt`: Schemat: Warszawa w środku, pierścień 20 km od granic miasta z dojazdem w cenie, dalej stawka za kilometr, poza tym współpraca zdalna.

### about

- `label`: O mnie
- `h2`: Z placu budowy | przed kamerę.
- `p1`: Nazywam się Damian Kaczor. Pochodzę z Polski, 20 lat spędziłem w Wielkiej Brytanii i wróciłem do Warszawy.
- `rows`:
  1. Sprzedaż | 5 lat na budowach: okna i drzwi dla architektów, wykonawców i inwestorów prywatnych
  2. Remonty | Koordynuję je sam, więc znam branżę od środka
  3. Języki | Polski i angielski, oba ojczyste
  4. Dyplom | MSc, King's College London
- `p2`: Wiem, jaka jest różnica między pustym pokojem na rzucie a pokojem, w którym pracują trzy ekipy. Pomagam Ci ubrać Twoje doświadczenie w słowa i pokazać je tak, żeby zrozumiał je kolejny klient.
- `caption`: Damian Kaczor, Warszawa i Londyn
- `portrait_alt`: Damian Kaczor
- `portrait_ph`: Miejsce na portret

### voices

- `h2`: Opinie klientów
- `slot`: Miejsce na opinię klienta: jedno zdanie o efekcie, imię i firma.

### faq

- `h2`: Pytania o współpracę
- `items`:
  1. Nie umiem mówić do kamery. Co wtedy? | Prowadzę Cię podczas nagrań. Uczysz się pierwszego zdania, a resztę układamy w rozmowie.
  2. Ile mojego czasu to zajmie? | Jedna rozmowa, jeden dzień nagrań w miesiącu i krótkie akceptacje. W pakiecie Start sesja trwa do trzech godzin.
  3. Czy muszę uczyć się scenariusza? | Tylko pierwszego zdania. Dalej odpowiadasz na moje pytania własnymi słowami.
  4. Czy gwarantujesz wyświetlenia? | Nie. Co miesiąc sprawdzamy wspólnie ustalony cel. Liczba wyświetleń, zapytań czy sprzedaży zależy także od czynników poza rolką.
  5. Jak się rozliczamy? | Co miesiąc, bez długoterminowej umowy. Okres wypowiedzenia, harmonogram płatności i dane do faktury poznasz w pisemnej ofercie przed podpisaniem umowy.
  6. Ile poprawek obejmuje pakiet? | Liczbę rund poprawek i terminy akceptacji ustalamy w ofercie.
  7. Czy potrzebujesz mojego hasła? | Nie. Dostęp nadajesz przez Meta Business Suite. Zachowujesz kontrolę i w każdej chwili możesz go odebrać.
  8. A muzyka? | Dobieram utwory z licencją na publikację na uzgodnionych kanałach. Użycie rolki w płatnej reklamie może wymagać osobnych praw.
  9. Jestem dalej niż 20 km od Warszawy. Co wtedy? | Możemy ustalić dopłatę za dojazd albo pracować zdalnie: Ty nagrywasz, a ja Cię prowadzę.
  10. Czy współpraca może być po angielsku? | Tak. Od pierwszej rozmowy po gotową rolkę pracuję po polsku lub po angielsku, w obu językach na poziomie ojczystym.

### audit

- `label`: Bezpłatny audyt, 15 minut
- `h2`: Spójrzmy na | Twój profil.
- `lead`: Opisz swoją firmę i jeden cel, który chcesz osiągnąć dzięki rolkom. Po wysłaniu formularza wybierzesz termin rozmowy online. Jeśli zdecydujemy się na współpracę, otrzymasz pisemną ofertę.
- `lead_nobooking`: Opisz swoją firmę i jeden cel, który chcesz osiągnąć dzięki rolkom. Po wysłaniu formularza odezwę się i ustalimy termin rozmowy online. Jeśli zdecydujemy się na współpracę, otrzymasz pisemną ofertę.
- `steps`:
  1. Twój profil | Opisz firmę w formularzu.
  2. 15 minut online | Wybierz termin i omówimy jeden cel.
  3. Pisemna oferta | Jeśli obie strony chcą współpracować.
- `step2_nobooking`: Ustalimy termin i omówimy jeden cel.
- `f`:
  - `name`: Imię i nazwisko
  - `company`: Nazwa firmy
  - `industry`: Branża
  - `industry_opts`: Wybierz opcję | Biuro nieruchomości | Firma remontowa | Inna branża
  - `ig`: Link do profilu lub @nazwa
  - `optional`: opcjonalnie
  - `location`: Gdzie pracujemy?
  - `location_opts`: Wybierz opcję | Warszawa + 20 km | Dalej, nagrania na miejscu | Współpraca zdalna
  - `goal`: Co chcesz osiągnąć?
  - `goal_ph`: Np. więcej rozmów z właścicielami mieszkań
  - `package`: Pakiet
  - `package_opts`: Jeszcze nie wiem | Start | Partner | Partner+
  - `email`: E-mail
  - `phone`: Telefon
  - `consent`: Zgadzam się na kontakt w sprawie zapytania i potwierdzam zapoznanie się z  | polityką prywatności | .
  - `submit`: Zgłaszam się na audyt
  - `sending`: Wysyłanie…
  - `error`: Nie udało się wysłać zgłoszenia. Spróbuj ponownie. Wpisane dane są nadal w formularzu.
  - `required`: Uzupełnij to pole.
  - `email_bad`: Wpisz poprawny adres e-mail.
  - `consent_bad`: Zaznacz zgodę, żebym mógł odpisać.
  - `demo`: To jest podgląd projektu: formularz niczego nie wysyła.
- `alt`: Wolisz napisać? | Instagram @damian__kaczor

### footer

- `line`: Damian Kaczor, Content Partner, www.damiankaczor.com
- `privacy`: Polityka prywatności
- `instagram`: Instagram
- `legal`: [Dane firmy: do uzupełnienia]

### bar

- 15 minut, online

### small

- `thanks_h`: Dziękuję. | Mam Twoje zgłoszenie.
- `thanks_booking`: Wybierz termin 15-minutowej rozmowy online.
- `thanks_btn`: Wybierz termin
- `thanks_nobooking`: Odezwę się w ciągu [czas odpowiedzi] i ustalimy termin rozmowy.
- `home`: Wróć na stronę główną
- `nf_h`: Tej strony tu nie ma.
- `nf_p`: Adres mógł się zmienić. Wszystko, czego szukasz, jest na stronie głównej.
- `mail_subject`: Mam Twoje zgłoszenie na bezpłatny audyt
- `mail_body`: Dziękuję za zgłoszenie. Obejrzę Twój profil przed rozmową. Jeśli nie wybrałeś jeszcze terminu, zrobisz to tutaj: [link]. Damian Kaczor, Content Partner

## Appendix B. English copy (use as written)

This is `design-reference/content/en.json` printed for reading. Same keys, same rules as Appendix A. British English, written natively. Treat it as final unless I change it in review.

### lang

- en

### meta

- `title`: Reels for real estate agencies and renovation firms in Warsaw | Damian Kaczor
- `desc`: I plan, film, edit and publish reels for real estate agencies and renovation firms. On site in Warsaw and up to 20 km beyond the city limits, or remotely. Partner: 8 reels a month for 3,000 PLN net. Free 15-minute audit.

### skip

- Skip to content

### role

- Content Partner

### nav

  1. process | How it works
  2. work | Work
  3. packages | Packages
  4. about | About
  5. faq | FAQ

### menu

- Menu

### cta

- Free audit

### hero

- `who`: Reels for real estate agencies and renovation firms
- `where`: Warsaw + 20 km, remote everywhere else
- `h1`: One shoot day. | Reels every week.
- `promise`: I plan the month, write the scripts, film and edit. Then I publish the reels, and at the end of the month we look at what your clients came to you about.
- `cta`: Book a free audit
- `link`: See packages
- `price`: Partner, 8 reels a month, | 3,000 PLN net
- `shoot`: Shoot day
- `week`: Week
- `fig1`: 1 day | of your time on camera
- `fig2`: 8 reels | a month, 2 every week
- `strip_alt`: One shoot day at the start of the month, then two reels in each of four weeks.

### process

- `h2`: You talk. | I handle the rest.
- `lead`: This is a month on the Partner package. From you: one conversation, a yes to the plan, one shoot day and a review at the end of the month. Finished reels go out every week.
- `tracks`:
  - `you`: Your part
  - `me`: My part
  - `get`: You get
- `short`:
  - `you`: You
  - `me`: Me
  - `get`: You get
- `groups`:
  1. Before we start | 1
  2. Start of the month | 3
  3. Week 1 | 1
  4. Week 2 | 1
  5. Week 3 | 1
  6. Week 4 | 1
  7. End of the month | 1
- `phases`:
  1.
    - `when`: Before we start
    - `you`: Free audit | 15 minutes online.
    - `me`: I study your profile | And work out who the reels should reach.
    - `get`: Direction | You know who we are talking to.
  2.
    - `when`: Start of the month
    - `you`: Conversation | You tell me the questions your clients keep asking.
    - `me`: I pick the topics | Straight from those questions.
    - `get`: (none)
  3.
    - `when`: Start of the month
    - `you`: Approval | You sign off the topics and scripts.
    - `me`: I write the scripts | Opening lines and a short plan for each reel.
    - `get`: Monthly plan | Yours to approve before we film.
  4.
    - `when`: Start of the month
    - `you`: Shoot day | You only learn the first line.
    - `me`: Shoot day | I bring the kit and the lights, and direct.
    - `get`: (none)
  5.
    - `when`: Week 1
    - `week`: 1
  6.
    - `when`: Week 2
    - `week`: 2
  7.
    - `when`: Week 3
    - `week`: 3
  8.
    - `when`: Week 4
    - `week`: 4
  9.
    - `when`: End of the month
    - `you`: Review | We check the goal we agreed.
    - `me`: Report | What worked and what did not.
    - `get`: Report and plan | For the month ahead.
- `week_you`: Quick approvals | A short yes from you before each reel goes out.
- `week_me`: Editing and publishing | Captions, music, graphics, covers, descriptions and posts.
- `week_get`: 2 reels | Out this week.
- `weeks_label`: Weeks 1 to 4
- `weeks_get`: 8 reels | 2 in each week.
- `ghost`: From you, only quick approvals
- `scrub`: Stage of the month
- `hint`: Move the marker to see each stage.
- `step_of`: Stage {n} of {m}
- `note`: Partner: 8 reels a month, 2 a week. On Start, filming takes up to 3 hours.

### work

- `h2`: The same footage. | Two versions.
- `lead`: Press and hold a reel to see the original. Let go and my edit comes back.
- `raw`: Original
- `edit`: My edit
- `hold`: Hold to see the original
- `switch`: Which version
- `shorter`: {n} s shorter
- `moments`: What changed
- `transcript`: Transcript
- `pick`: Choose a reel
- `reel`: Reel
- `example`: Example
- `slate`: Space for a reel
- `slate_cap`: Captions | go here
- `slate_raw`: Raw footage, unedited
- `samples`:
  1.
    - `sentence`: One sentence will go here on what the edit changes for the viewer.
    - `raw_len`: 41
    - `edit_len`: 29
    - `moments`:
      1. 00:00 | Opening | The strongest line moves to the very start.
      2. 00:07 | Graphic | The number being discussed appears on screen.
      3. 00:15 | Pauses | The gaps between sentences are gone.
  2.
    - `sentence`: A second space for a reel, ideally from real estate.
    - `raw_len`: 52
    - `edit_len`: 34
    - `moments`:
      1. 00:00 | Opening | A client's question opens the reel in place of a greeting.
      2. 00:09 | Captions | The key word takes the brand colour.
      3. 00:21 | Ending | The call to get in touch comes before the last tip.
  3.
    - `sentence`: A third space for a reel, ideally from a renovation.
    - `raw_len`: 38
    - `edit_len`: 27
    - `moments`:
      1. 00:00 | Opening | The result first, then how we got there.
      2. 00:06 | Cutaway | You see the work being talked about.
      3. 00:18 | Sound | The music steps back when the price is said.

### packages

- `h2`: Plan your month.
- `lead`: Choose how many reels go out each week. One tile is one reel.
- `control`: How many reels a month?
- `badge`: Recommended
- `niche_label`: Example topics for:
- `niches`:
  1. agency | a real estate agency
  2. renovation | a renovation firm
- `week`: Week
- `publish`: I publish on
- `row_labels`: Filming | Planning | Editing | Report
- `items`:
  1.
    - `key`: start
    - `name`: Start
    - `n`: 4
    - `per`: 1
    - `rhythm`: 1 reel a week
    - `total`: 4 reels a month
    - `price`: Custom quote
    - `price_note`: agreed before we film
    - `is_price`: no
    - `cta`: Ask about Start
    - `rows`: A short session, up to 3 hours | Opening lines and short scripts | Captions, sound effects, music and colour | Agreed in the offer
    - `channels`: Instagram
  2.
    - `key`: partner
    - `name`: Partner
    - `n`: 8
    - `per`: 2
    - `rhythm`: 2 reels a week
    - `total`: 8 reels a month
    - `price`: 3,000 PLN
    - `price_note`: net / month
    - `is_price`: yes
    - `cta`: Ask about Partner
    - `rows`:
      1. One shoot day
      2. A monthly conversation, one shared goal and scripts
      3. Everything in Start, plus 1 or 2 animated graphics per reel
      4. A report every month
    - `channels`: Instagram, Facebook
  3.
    - `key`: plus
    - `name`: Partner+
    - `n`: 12
    - `per`: 3
    - `rhythm`: 3 reels a week
    - `total`: 12 reels a month
    - `price`: Custom quote
    - `price_note`: agreed before we film
    - `is_price`: no
    - `cta`: Ask about Partner+
    - `rows`:
      1. One shoot day
      2. Everything in Partner, plus a quarterly strategy review
      3. Everything in Partner, plus 2 to 4 story-led reels with animated graphics
      4. A report, stories from the shoot day and a profile review
    - `channels`: Instagram, Facebook, TikTok, YouTube Shorts
- `topics`:
  - `agency`:
    1. How do you set the asking price?
    2. What does a first valuation look like?
    3. Why do similar flats sell for different prices?
    4. What does a sole agency agreement give you?
    5. How I prepare a flat for viewings
    6. Which photo opens the listing?
    7. What does a buyer notice in the first minute?
    8. How I pass on feedback after a viewing
    9. What time of day shows a flat at its best?
    10. When should you change the asking price?
    11. What to ask after the first viewings
    12. What happens once a buyer makes an offer?
  - `renovation`:
    1. What is hiding under the shower tiles?
    2. What does a bathroom quote include?
    3. Meet the person who lays your tiles
    4. The same bathroom, before and after
    5. Why we photograph the work you will never see
    6. What decides the price of fitting?
    7. When is a shower drain the right choice?
    8. What we check before the tiles go down
    9. How the team plans a small bathroom
    10. What to check at handover
    11. What affects the finish date?
    12. What to have ready for a first quote
- `terms`: We settle monthly, with no long-term contract. Travel up to 20 km beyond Warsaw's city limits is included.
- `addons_h`: Add-ons
- `addons`:
  1. Editing a reel from your own footage | 200 PLN net per reel
  2. An extra reel from the same shoot day | Custom quote
  3. An extra agent, four reels in the same session | Custom quote
  4. A gimbal walk-through of a property, 60 to 90 seconds | Custom quote
  5. An extra shoot day for more than 12 reels | Custom quote
  6. Travel more than 20 km beyond Warsaw's city limits | A per-kilometre rate agreed up front

### where

- `h2`: Where we film
- `rows`:
  1. site | On site | Warsaw + 20 km | I bring the kit and run the shoot. Travel up to 20 km beyond the city limits is included.
  2. travel | With travel | Further than 20 km | Tell me where you are. I confirm the per-kilometre rate in the offer before you book.
  3. remote | Remote | You film, I guide you | You get a filming guide, a 15-minute setup call and notes on your first take. Footage reaches me through a shared folder. Planning, editing, publishing and the report stay with me. This is how I work with real estate, renovation and construction firms in the UK, USA, Canada, Australia and New Zealand.
- `map`:
  - `city`: Warsaw
  - `ring`: 20 km beyond the city limits, travel included
  - `far`: further: a per-kilometre rate
  - `remote`: remote: from anywhere
  - `alt`: Diagram: Warsaw in the middle, a ring 20 km beyond the city limits with travel included, a per-kilometre rate beyond it, and remote work everywhere else.

### about

- `label`: About
- `h2`: From the building site | to the camera.
- `p1`: I'm Damian Kaczor. I was born in Poland, spent 20 years in the UK and came back to Warsaw.
- `rows`:
  1. Sales | 5 years on building sites, selling windows and doors to architects, contractors and private investors
  2. Renovations | I coordinate them myself, so I know the trade from the inside
  3. Languages | Polish and English, both native
  4. Degree | MSc, King's College London
- `p2`: I know the difference between an empty room on a floor plan and a room with three crews working in it. I help you put your experience into words and show it so that your next client understands it.
- `caption`: Damian Kaczor, Warsaw and London
- `portrait_alt`: Damian Kaczor
- `portrait_ph`: Space for a portrait

### voices

- `h2`: Client feedback
- `slot`: Space for a client's words: one sentence on the result, a name and a firm.

### faq

- `h2`: Questions about working together
- `items`:
  1. I'm no good at talking to a camera. What then? | I guide you through the shoot. You learn the first line, and we shape the rest in conversation.
  2. How much of my time will it take? | One conversation, one shoot day a month and a few quick approvals. On Start the session takes up to three hours.
  3. Do I have to learn a script? | Only the first line. After that you answer my questions in your own words.
  4. Do you guarantee views? | No. Each month we check the one goal we agreed together. Views, enquiries and sales also depend on things outside the reel.
  5. How do we settle up? | Monthly, with no long-term contract. The notice period, the payment schedule and the invoice details are in the written offer you get before signing.
  6. How many rounds of changes are included? | We set the number of rounds and the approval deadlines in the offer.
  7. Do you need my password? | No. You give access through Meta Business Suite. You stay in control and can remove it at any time.
  8. What about music? | I choose tracks licensed for publishing on the channels we agree. Using a reel in paid advertising may need separate rights.
  9. I'm more than 20 km from Warsaw, or not in Poland at all. What then? | Near Warsaw we can agree a travel charge. Anywhere else we work remotely: you film with my guide, and I plan, script, edit and publish.
  10. Can everything be done in English? | Yes. From the first call to the finished reel I work in English or Polish, both at native level.

### audit

- `label`: Free audit, 15 minutes
- `h2`: Let's look at | your profile.
- `lead`: Tell me about your firm and the one goal you want reels to reach. After you send the form you pick a time for an online call. If we decide to work together, you get a written offer.
- `lead_nobooking`: Tell me about your firm and the one goal you want reels to reach. After you send the form I will get in touch to set up an online call. If we decide to work together, you get a written offer.
- `steps`:
  1. Your profile | Describe your firm in the form.
  2. 15 minutes online | Pick a time and we talk through one goal.
  3. A written offer | If we both want to work together.
- `step2_nobooking`: We set a time and talk through one goal.
- `f`:
  - `name`: Full name
  - `company`: Company name
  - `industry`: Industry
  - `industry_opts`: Choose an option | Real estate agency | Renovation firm | Other
  - `ig`: Profile link or @handle
  - `optional`: optional
  - `location`: Where do we work?
  - `location_opts`: Choose an option | Warsaw + 20 km | Further away, filming on site | Remote
  - `goal`: What do you want to achieve?
  - `goal_ph`: E.g. more conversations with flat owners
  - `package`: Package
  - `package_opts`: Not sure yet | Start | Partner | Partner+
  - `email`: Email
  - `phone`: Phone
  - `consent`: I agree to be contacted about this enquiry and confirm I have read the  | privacy policy | .
  - `submit`: Request my audit
  - `sending`: Sending…
  - `error`: Your request could not be sent. Please try again. Everything you typed is still in the form.
  - `required`: Please fill this in.
  - `email_bad`: Enter a valid email address.
  - `consent_bad`: Tick the box so I can reply.
  - `demo`: This is a design preview: the form sends nothing.
- `alt`: Prefer to write? | Instagram @damian__kaczor

### footer

- `line`: Damian Kaczor, Content Partner, www.damiankaczor.com
- `privacy`: Privacy policy
- `instagram`: Instagram
- `legal`: [Company details: to be added]

### bar

- 15 minutes, online

### small

- `thanks_h`: Thank you. | Your request is in.
- `thanks_booking`: Pick a time for the 15-minute online call.
- `thanks_btn`: Pick a time
- `thanks_nobooking`: I will reply within [reply time] and we will set up the call.
- `home`: Back to the home page
- `nf_h`: This page is not here.
- `nf_p`: The address may have changed. Everything you need is on the home page.
- `mail_subject`: Your free audit request is in
- `mail_body`: Thank you for getting in touch. I will look at your profile before we talk. If you have not picked a time yet, you can do it here: [link]. Damian Kaczor, Content Partner

Start with step 1 of section 11.
