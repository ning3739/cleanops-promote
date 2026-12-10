---
name: CleanOps — cleanops.nz
description: One take — the public site as one film of one job, from the quote to the payment, and the sheet under it.
colors:
  film-ground: "oklch(0.925 0.004 250)"
  film-ink: "oklch(0.18 0.005 250)"
  film-muted: "oklch(0.36 0.01 250)"
  film-blue: "oklch(0.49 0.2 262)"
  film-red: "oklch(0.52 0.2 27)"
  film-green: "oklch(0.48 0.13 150)"
  closing-ground: "oklch(0.115 0.006 250)"
  footer-ground: "oklch(0.925 0.004 250)"
  frame: "oklch(0.86 0.006 250)"
  sheet: "#ffffff"
  sheet-well: "oklch(0.925 0.004 250)"
  ink: "oklch(0.18 0.005 250)"
  ink-muted: "oklch(0.46 0.01 250)"
  ink-inverse: "oklch(0.99 0 0)"
  tape: "oklch(0.18 0.005 250)"
  line: "oklch(0.9 0.004 250)"
  line-strong: "oklch(0.58 0.008 250)"
  marker-blue: "oklch(0.49 0.2 262)"
  marker-blue-hover: "oklch(0.42 0.19 262)"
  marker-blue-wash: "oklch(0.955 0.025 262)"
  marker-red: "oklch(0.52 0.2 27)"
  marker-green: "oklch(0.48 0.13 150)"
  waiting-amber: "oklch(0.49 0.12 62)"
  magnet-yellow: "oklch(0.86 0.15 92)"
typography:
  display:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.3rem + 5.4vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  page-title:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.7vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  section-title:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 1.35rem + 1.1vw, 2.125rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: "48px"
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: "28px"
  body:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "26px"
  row:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  label:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: "16px"
rounded:
  sm: "0px"
  md: "0px"
  lg: "0px"
  pill: "0px"
spacing:
  pad: "48px"
  measure: "1400px"
  rail: "68px"
  line-gap: "22px"
  margin-col: "300px"
  section-top: "24px"
  section-bottom: "80px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-inverse}"
    rounded: "{rounded.md}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.marker-blue}"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-on-film:
    backgroundColor: "{colors.film-ink}"
    textColor: "{colors.film-ground}"
    rounded: "{rounded.md}"
    height: "48px"
  nav-item-current:
    backgroundColor: "{colors.tape}"
    textColor: "{colors.ink-inverse}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  tick:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-inverse}"
    size: "20px"
  glyph:
    backgroundColor: "{colors.sheet-well}"
    textColor: "{colors.ink}"
    size: "32px"
  tile-in-progress:
    backgroundColor: "{colors.marker-blue-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  film:
    backgroundColor: "{colors.film-ground}"
    textColor: "{colors.film-ink}"
  line-in-progress:
    backgroundColor: "{colors.film-blue}"
    width: "2px"
---

# Design System: cleanops.nz

## Overview

**Creative North Star: "One Take"**

The site is one film of one job. A cleaning company's work is physical: a house, a mop, a mirror. So the site opens
on that work, filmed, and stays on it. Behind a story page real footage is pinned to the window and dissolves from
scene to scene; in front of it stand the product's real screens; in front of those, the words. One line runs down the
page and is drawn as the page scrolls. The line is the job (JOB-0213, Kauri Dental, from the development seed): it
takes the colour of the job's state and only ever travels downwards. It starts in the margin beside the opening
words, crosses the footage once in one long curve, and from there goes behind each screen in turn: in front of the
footage, behind the screens, so the depths hang on one thread. When the job is paid, the sheet rises over the film:
one opaque surface with who is behind it and the questions asked first, with the line down its margin to the trial
button, where it stops.

The site is a Persuade surface for an owner who reads it on a phone in the evening and on a laptop later
(`PRODUCT.md`). It persuades by showing: the work, the roster, one job's line from quote to paid, and real captures of
the product. It refuses the category's default of a gradient hero, rounded cards in a three-column grid, an eyebrow
over every heading and sections that fade in as you scroll.

The values come from the product. `scripts/tokens.json` is the office app's own token file, and builds
`src/styles/tokens.css` (`npm run tokens`). `src/styles.css` is the sheet and everything shared;
`src/styles/film.css` is the film, with its own tokens (`--film-*`), which follow the theme. A literal colour in a
component is a bug, with four exceptions that are fixed on purpose: the closing call (night in both themes), the
phone body, the film player and third-party marks. The frontmatter gives the light theme.

**Key Characteristics:**
- Three planes, always in this order: footage (far), a real screen (middle), words and the line (near).
- One line on every page, from the top of the page to the trial button: one stroke, one weight, never doubling
  back. Its colour is a job state; what it passes behind is in front of it.
- Every page opens the same way: on film. The home page is a film of five scenes; every other page opens on a film
  of one scene (`Opening`), a still of the footage behind its title. Footage moves on the home page only, and only where the window is wide
  enough to have it behind the words (900px and up): on one column each scene opens on its own picture instead, a
  still frame above the words, and the words stand on plain ground. Every page ends on night, at the closing call. Between them is the
  sheet.
- Each page has one job and says a thing once. Home tells the story of one job. `/product` is the reference: nine
  steps. `/pricing` is the only place with the plans, their prices and what each adds. `/app` is for the cleaner:
  install and use. `/help` has every question and the contact. A fact that belongs to another page is a link to it,
  not a second copy: no price table, plan extras or full FAQ on the home page, and the overview film plays in one
  place, the home page's last scene.
- Zero radius everywhere. The only round things are other people's: the phone, the store badges, the Xero mark.
- Two rules on the sheet: a 2px rule opens a section and reaches out to the line; a 1px line separates rows.
- A job's state is said in the product's words: Quote accepted, Confirmed, In progress, To review, Approved, Paid.
- One typeface, Hanken Grotesk, at 800 for anything read from across the room.
- Footage sets the scene and nothing else. The people in it are not named, quoted, captioned or presented as staff
  or customers (`PRODUCT.md`).

## Colors

Two themes that look different at a glance, and inside each one a ladder of grounds with a clear step between
neighbours, so every layer can be told from the one behind it. Every colour is OKLCH.

| Layer | By day | By night |
|---|---|---|
| Ground: the veil over the footage, the rail, the job strip, a well on the sheet | 0.925 (the wall grey), footage bright under it | 0.115, footage dimmed under it |
| Screens standing on the ground | white, with a 1px ring and the film shadow | 0.20, with a 1px light ring |
| Sheet | white | 0.20 |
| Closing call | 0.115 (night, in both themes) | 0.115 |
| Footer | 0.925 | 0.245 |

Neighbours are never the same tone: white screens and the white sheet stand on grey by day; the sheet, the closing
call and the footer alternate by night.

### The film (`src/styles/film.css`)
- **Film Ground** (`--film-ground`): by day oklch(0.925 0.004 250), by night oklch(0.115 0.006 250). The rail, the
  veil over the footage, the job strip, and the wells on the sheet (`.stage-art`, `.phone-row`).
- **Film Ink** (`--film-ink`) and **Film Muted** (`--film-muted`): type on the film; ink by day (0.18 / 0.36), white
  by night (0.97 / 0.82). Nothing on footage is lighter in weight or lower in contrast than muted.
- **State inks**: blue (`--film-blue`) in progress, red (`--film-red`) to review, green (`--film-green`) approved
  and paid, each in a day and a night value. They colour the line, the station's label and the status cell, and
  nothing else.
- **The grade and the veil**: `--film-grade*` say how the footage is graded (brightened by day, dimmed by night) and
  `--veil-*` how much of the ground lies over it, heaviest where the words stand. Change the look of the film there,
  never in a rule.
- `.on-film` (and `.rail`, `.panel`) re-declares the sheet's tokens with film values, so a button, link, tick, rule
  or tag on the film is the same component as on the sheet. `.panel` takes the night values in both themes.

### The sheet (`scripts/tokens.json`)
- **Ink** (`ink` / `tape`, oklch(0.18 0.005 250)): text, headings, the primary button, every 2px rule, the line.
- **Marker Blue** (`brand`): links, the focus ring, text selection, a job in progress. A black button turns blue on
  hover.
- **Marker Red** (`bad`), **Marker Green** (`ok`), **Waiting Amber** (`warn`): states only, inside a tile, a legend
  or a tag that reports that state.
- **Magnet Yellow** (`accent`): the film player's start button and scrubber. Never text, never a state.
- **The magnets** (`avatar-1…8`): a person's square on the drawn roster.
- **Sheet** (`surface`), **Well** (the film's ground, cut into the sheet: what a screenshot stands on), **Line** /
  **Strong Line**, **Glyph ground** (`surface-sunken`),
  **Muted Ink** (`ink-muted`; there is no lighter text than this).
- **Footer ground** (`--film-footer`): `bg` by day, `surface-sunken` by night, so it never matches the closing call above
  it.

### Dark theme
Light, dark and follow-the-system, chosen in the rail and remembered (`cleanops-theme` in localStorage, applied as
`<html data-theme>`). The film changes with it: by day bright footage under a grey wash with the words in ink, by night dimmed footage
under black with the words in white. The sheet takes the tokens' dark values (oklch(0.2 0.004 250)), a clear step
lighter than the film's night ground (0.115), so the sheet still reads as a surface over the film. Product screenshots stay
as captured in both themes. Marks with a light and a dark file swap.

### Named Rules
**The State Colour Rule.** Blue, red, green and amber each mean one job state, on the film and on the sheet. The
line is the only decoration the site has, and it is coloured by the same rule.

**The One Button Rule.** One filled button per view: film-ink on the film, ink on the sheet. Its partner is a text
link with a chevron (`.more`) or the watch link, not a second filled button.

**The Veil Rule.** Text never sits on bare footage. The backdrop carries a fixed veil (darker on the left, where the
words stand, and at both ends), and the footage is dimmed again when a screen is in the middle of the window. Body
text on the film keeps 4.5:1 against the brightest frame under the veil.

## Typography

**Font:** Hanken Grotesk Variable, self-hosted (`@fontsource-variable/hanken-grotesk`), for everything.

Headings are 800 with tight tracking and `text-wrap: balance`; body is 400 at 17px with `text-wrap: pretty`.

### Hierarchy
- **Display** (800, clamp 44–84px, line-height 0.98, -0.035em): the home page's headline, once.
- **Page title** (800, clamp 36–56px, 1.02, -0.03em): a scene's heading, the `h1` of every other page, the closing
  call.
- **Section title** (800, clamp 26–34px, 1.12, -0.02em): the `h2` under each rule on the sheet.
- **Figure** (800, 48px, -0.03em, tabular): a price.
- **Lead** (400, 19px/28px, muted): the sentence under a heading. At most 30em.
- **Body** (400, 17px/26px). **Row** (16px/24px) inside ruled rows and tables.
- **Station** (15px/22px, tabular; the state in 700): where the job is, beside its square on the line.
- **Label** (700, 12px/16px, muted): the keys of the job strip, table heads.

### Named Rules
**The No Eyebrow Rule.** Nothing small sits above a heading. A scene's station and a step's number come after the
words they belong to, on the line.

**The Tabular Rule.** Money, times and step numbers use tabular figures.

**The Weight Rule.** Emphasis in a sentence is 700 in ink, never colour.

## Layout

| Part | Class | Rule |
|---|---|---|
| Rail | `.rail` | Sticky, 68px (60px on phones), film ground at 86% over a blur: grey by day, black by night. The page's opening runs under it. Below 960px the links fold into a `<details>` menu that works before any script loads. |
| Film | `.film` | Full width. A pinned backdrop, the line, the scenes, then the job strip and the pause button pinned to the foot of the window. |
| Scene | `.scene` | Two columns: words (5) and one screen (7); one column below 900px, words first. At least 92svh with 12svh above and 14svh below: a scene is about one window, and the next one's heading is already in view. The scene under the opening has 17svh above, where the line crosses. The opening scene (`.scene-hero`) is exactly one window. |
| Opening | `Opening` → `.film-opening .scene-lead` | How every page but the home page starts: a film of one scene in one frame (`.scene-brief`). 64svh; the title starts at the same height on every page (the rail plus 13svh; below 900px, under the opening's picture), with one sentence and at most one row of actions under it, and at most one thing to its right (the two phones on `/app`), which stands whole inside the frame. `/help`'s contact is its row of actions, under the words. The 404, with nothing under it, is the whole window. The job's square sits on the line beside the title. |
| Sheet | `.sheet`, `.rise` | The opaque surface. `.rise` is the sheet under a film: it is pulled up one window so it covers the pinned footage as it arrives. |
| Section | `.sec` | Inset by `--gut`, opened by a 2px rule that reaches the line, title tight under the rule (24px), space below (80px). |
| Closing | `.panel.closing` | Film ground again, on every page. The line comes down the margin and stops at the one thing the page asks for: the trial on `/`, `/product` and `/pricing`, the store badges on `/app`, the email on `/help` and the legal pages. A title, up to three ticks, the action, and two places to go next (`.closing-sides`: two columns of one height, so their rules start on one line and their links end on one line). |
| Footer | `.footer` | On the footer ground, closed by a rule. It stands in front of the pinned footage (`z-index: 2`), which reaches one window past the film. |

`--gut` is the page's side margin: `--pad` (48 / 32 / 20px at desktop / below 1024 / below 768) or half of what is
left beyond a 1400px measure, whichever is larger. The line runs `--line-gap` (22px; 11px on phones) outside it.

**Three ways to lay out a section of the sheet**, so that consecutive sections do not repeat: `.sec-head` (title
left, sentence right, content below), `.sec-row` (title in a 300px margin column), `.split` / `.stage` (copy beside a
screenshot in a well). Lists are ruled rows, tables, or columns between hairlines. Nothing is a card: no box has a
border on all four sides unless it is a job tile, a diagram node, a button or a screenshot.

**Breakpoints:** 1179 (the job strip keeps three cells), 1100, 959 (menu), 899 (scenes and stages become one
column; the footage leaves the background and each scene gets its picture above its words), 767 (phone), 639, 374 and 359. Every page works at 320px with no
sideways scroll.

## Elevation & Depth

Depth is the idea, and it has exactly three planes.

- **Far: the footage.** Pinned (`.backdrop`, sticky), slightly desaturated, under the veil. When a scene's screen
  reaches the middle of the window the footage falls back (`data-focus="near"`: dimmed and desaturated, further on
  touch screens). Footage is never blurred. Below 900px there is no far plane: the ground is plain and the picture
  is in the flow (`.scene-plate`).
- **Middle: the screen.** A real capture, the drawn roster on its white plane (`.plane`) or a phone. It casts
  `--shadow-film` onto the footage and has no border on the film: the shadow is its edge. Above 900px it drifts up
  to 36px against the words as the page scrolls.
- **Near: the words.** On film tokens, over the veil.
- **The line ties them.** It is drawn in front of the footage and behind every scene, so each screen it reaches
  covers it: occlusion says where it is, not weight. It is 2px everywhere.

On the sheet nothing has a shadow but a magnet's pixel of lift (`shadow-magnet`) and the phone. The sheet itself
casts one shadow upward onto the film as it rises. Blur is used once: behind the rail, so the page does not
read through it. Footage is never blurred.

## Shapes

Square. Icons are lucide, redrawn by one rule in `styles.css`: 1.75px stroke, square line ends, mitred corners. An
icon sits in a **glyph** (a 32px well) beside a row, or inline in a link or button. The line's stations are 11px
squares, and so is its tip. The line itself is the one curve the site draws, and only on the film: long S-curves
with upright ends, never a corner, never a loop, never upwards.

The mark is a ring with one square corner (`src/components/logo.tsx`, `public/favicon.svg`); the wordmark is the
typeface at 800.

## Components

### The film (`src/components/film.tsx`, `src/content/film.ts`, `src/styles/film.css`)
- **`Film`**: the backdrop (one plate per scene: a poster image and a muted, looping video in WebM and MP4), the
  line, its scenes, and the footage's pause button. Only the plate on screen plays.
- **`Opening`**: a film of one scene, for the top of a page. `plate` picks the footage, shown as a still (`Film`'s
  `still`: no video is loaded and there is no pause button); every page passes `brief`.
- **`Closing`** (`marketing.tsx`): the last panel. Left alone it asks for the trial; `title`, `ticks`, `action` and
  `sides` let a page end on its own action.
- **`Scene`**: its footage (`plate`), the job's state while it plays (`state`), and how far in the focus pull starts
  (`focusFrom`). Holds `SceneCopy` (words, on film tokens) and `SceneObject` (the screen the line goes behind;
  `thread` says how far across it, `threadTo` which piece of a screen made of several).
- **`Station`**: a square in the state's colour, the state in the product's words, and what was written to the job.
  It is the last thing in the copy, never above the heading. Where the line is in the margin beside it (the first
  scene, and every scene on one column) the square sits on the line.
- **`JobStrip`**: the job's line pinned to the foot of the window; each scene writes its cells, and cells the job
  has not reached hold a dash. Three cells (job, customer, status) below 1180px. It repeats the scenes, so it is
  hidden from screen readers.
- **The line** is one SVG path for the whole film, measured from the layout: down the margin through the first
  scene, then (above 900px) one curve across the footage, clear of the next heading, and behind each following
  screen, in at its top and out at its foot. Below 900px it stays in the margin. Where it will go is a faint rule;
  what is drawn follows the scroll, with its tip 60% of the way down the window. Each stretch keeps the colour of
  the state it was drawn in, and one state hands over to the next across 140px. With no script nothing is hidden:
  a plain rule down the margin stands in for the line.
- **Footage** (`public/media/film/`): five clips of ten seconds or less, 1080p from 1440p or 1080p originals, no
  sound, each under 3MB, from Pexels (Pexels License; sources in `src/content/film.ts`). Four show people cleaning
  bright, modern homes of the kind found in New Zealand and Australia; the roster's is a real weatherboard house in
  South Auckland. A cleaner must be visible in the cleaning scenes. New footage must be at least 1080p at source,
  daylit and neutral in colour so the five sit together, and must not show another country's signage, sockets or
  uniforms. Footage is never upscaled or blurred.
- **Stills** (`public/media/film/*-still.webp`): a page's opening shows a photograph, not the clip's poster: the
  clip's sharpest frame with the cleaner in view, saved at the original's full width (2560px; the roster's 1920px)
  with a 1600px copy, served by `srcset`. On an opening the ground is even under the words (`--veil-open-1`, to
  43rem) and falls away beside them (`--veil-open-3`, `-4`), and the foot is not faded, so the photograph is clear
  and meets the sheet on a clean edge; below 900px the picture is not behind the words at all (next item).
- **One column** (below 900px): words would cover the footage from edge to edge, so nothing is behind them. Each
  scene, and each page's opening, starts with its picture (`.scene-plate`: the still, whole, 16:9, edge to edge,
  unveiled, the 1600px copy), then the words on plain film ground, then the screen. No clip is downloaded or played
  and there is no pause button for footage. The opening's picture gives way on a short window so the title, its
  sentence and the first action are in the first view. The job strip waits for the second scene. Do not put words
  on a picture here.
  Every line of an opening keeps 4.5:1 against the lightest and darkest thing behind it, in both themes, at 390,
  768 and 1440px; measure again when a picture changes. Each
  picture has its own `object-position` (`.plate[data-plate-id]`) so a narrow window keeps the cleaner in frame.

### Buttons (`src/components/button.tsx`, `.btn`)
Primary: ink with inverse type (film-ink with dark type on the film), 48px on a page and 40px in the rail; blue on
hover; 1px down when pressed. Secondary: sheet with an ink border. Ghost: text only, for Sign in. A text link with a
chevron (`.more`) is the second action anywhere.

### Tiles, magnets and the roster (`.tile`, `.magnet`, `hero-board.tsx`)
The product's own pieces, with the product's edges: confirmed is a 1px box; waiting to confirm is dashed on an amber
wash; in progress is 2px blue on the blue wash; to review is 2px red; approved has no edge on a green wash; nobody
going is 2px dashed red. The home page's opening scene stands this week's roster in front of the footage, there to
be tried: a job that has not started is dragged onto another person or day (tapped and placed on a touch screen,
moved with the arrow keys from the keyboard). Under Scheduling on `/product`, six steps show one job's tile in each
state.

### Job line and steps bar (`.jobline`, `.steps-nav`)
On `/product` the sheet opens with the job as one line of words: its facts in a row, separated by middots, the state
last in its own colour. No cells, no labels, no avatar. Directly under it, the nine steps are one bar that stays
under the rail while the steps go by, the step being read marked with 3px of ink; below 1100px the bar is one row
that scrolls sideways and keeps the current step in view. Never stack two ruled grids. Each step ends with its
station: its number, its name and the fact it writes; the three steps past one job say which plans have them.

### Ruled rows, tags, prices, legal
`.rows`, `.facts`, `.checks`: a bold lead and one plain sentence, with a glyph or a tick (a filled 20px
square). Tags are 22px, square, 12px/700. Prices are on `/pricing` only, three columns between hairlines; the home
page says the lowest price once, under its trial button. Every figure comes from `src/content/plans.json`. Legal text is one column of 68ch.

### Screens (`src/components/screens.tsx`, `src/content/screens.ts`)
- **Desktop capture** (`.desktop-shot`): flat, no browser chrome, no tilt. On the sheet it has a 1px border and
  stands on a well; on the film it has the film shadow instead.
- **Phone** (`Device`, `src/styles/device.css`): an iPhone and an Android phone drawn to the devices' proportions.
  Inside it plays a recording of the field app (`PhoneClip`: muted, looping, only while on screen, with its own
  pause button beside the phone's name, a still poster under reduced motion) or holds a still (`PhoneShot`).
- **Pair** (`.pair`): a desktop capture with the phone that answers it standing in front.
- Every capture has alt text that says what is on it. Crops are made from captures, never redrawn.

### The film player (`demo-video.tsx`)
The recorded overview: the picture, a yellow start button with the length, then square controls that appear on
movement. It starts only when asked. It is the screen of the home page's last scene, and plays nowhere else.

## Motion

One authored motion: the page is a camera move, and scroll is the camera. Nothing takes scroll over, nothing is
hidden until a script runs, and no content fades or slides in.

- **Driven by scroll** (`film.tsx`): the line being drawn, the screen's drift, the station's state, the job strip's
  cells, which footage is on screen. What is drawn does not jump to the scroll position, it closes on it (a time
  constant of 130ms), so a wheel's steps arrive as one movement. A frame reads nothing from the page: layout is
  measured once, and again when the page's size changes.
- **Dissolve:** footage crossfades over 900ms; the focus pull takes 800ms; the tip and the station change colour
  over 400ms. All on `cubic-bezier(0.2, 0, 0, 1)`.
- **Feedback:** 120ms on colour, 160ms on edges and disclosure icons.
- **Things that play:** the home page's footage (900px and up) and the phone clips (each with a pause button, playing only while on screen),
  and on `/product` the six edges and the system map (each with a pause button). The overview film starts only when
  asked.
- **Reduced motion or Save-Data:** no footage plays (posters only) and no clip plays; the line is fully drawn and
  has no tip; nothing eases or drifts; the pause button is not shown because nothing moves.

## Do's and Don'ts

### Do:
- Give every scene three things: footage of the work, one real screen, and the job's state at that point.
- Take the line behind the screen, once per scene, and keep it clear of every word.
- Open every page with `Opening` in the one frame, the title at the same height, and show a phone whole, with its
  name and its pause button under it.
- Give each page one job, and link to the page that owns a fact instead of repeating it.
- Keep moving footage for the home page's film; behind another page's title it is a still.
- Use the product's words for states, and only the seed's facts for the job (11:00–13:00, Ana Field, 15 of 15,
  6 photos, NZ$172.50 incl. GST).
- Keep one filled button per view and make its partner a text link.
- End every page at the closing call, where the line stops.
- Check 1440, 768 and 390 in light and dark, and once with reduced motion, before a change ships.

### Don't:
- Round a corner, or draw a gradient that is not the veil over footage or the line handing over from one state's
  colour to the next.
- Put text on bare footage, or footage behind the sheet.
- Name, quote or caption a person in the footage, or mix footage from another shoot into the film.
- Add a fourth plane, a second line, or a curve on the sheet. Do not thicken the line, give it a shadow, loop it
  round anything or run it back up the page.
- Crop a phone in a well, or leave a scene's worth of empty footage between two scenes.
- Repeat a section on two pages (prices, plan extras, the FAQ, the overview film), or say one fact twice on a page.
- Use blue, red, green or amber for anything but a job state.
- Add an eyebrow, a badge that says "New", a statistic the product cannot back, or a logo that was not given.
- Fade or slide content in as the page scrolls, or take the scroll away from the visitor.
- Autoplay anything without a pause button, or play anything under reduced motion.
- Alter a third-party mark, or frame a capture in a drawn browser window.
