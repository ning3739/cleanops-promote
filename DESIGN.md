---
name: CleanOps — cleanops.nz
description: Five Inks — one job run in five colours, quote to paid, in the product's own language.
colors:
  aluminium: "oklch(0.925 0.004 250)"
  closing-ground: "oklch(0.14 0.004 250)"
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
  button-inverse:
    backgroundColor: "{colors.ink-inverse}"
    textColor: "{colors.ink}"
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
  window:
    backgroundColor: "{colors.sheet}"
    borderColor: "{colors.frame}"
    borderWidth: "7px"

---

# Design System: cleanops.nz

## Overview

**Five Inks.** The site is drawn in the product's own language (cleanops-web `DESIGN.md`, "The Whiteboard
Roster"): white board, black tape, marker inks, a square magnet per person. Here the inks are turned up: a job has
five steps, each step has one colour, and that colour is used at full strength.

The home page opens on white with the line as large as the window allows, over **the run**: five full-height
columns, quote (tape black), roster (magnet yellow), on site (blue), review (red), paid (green), each with one
piece of the product at its foot. Pressing Approve in the review column sends the invoice in the paid column.
Every other page opens on the ink of the step it belongs to: product on black, help on yellow, the app on blue,
the 404 on red, pricing on green, legal text on black. Every inner opening is one height (560px from 900px wide, 440px
below) with its words centred; the app page's phones leave the opening below 900px.

Under the run the home page keeps the colours: each part of the job is a full-width **band** in its step's ink
(roster yellow, on site blue, review red, paid green, the film on black) with a heading at page size and one real
piece of the product. Inner pages do the same: the product page runs its first five steps in the five inks and
alternates tape black with white after that; the app, pricing and help pages put their main lists on a band.
The white sheet is kept for what must be read closely: plans and prices, questions, the system map, legal text. No footage, no stock photography as page chrome.

Copy is short: headings of two lines at most, one sentence under them, two- or three-word buttons. No label above
a heading. No claim that is not in `PRODUCT.md`.

## Colors

All colours are tokens generated from `scripts/tokens.json` (`npm run tokens`); never hand-edit
`src/styles/tokens.css`, never write a raw colour in a component.

- **Aluminium** `--bg`, edge `--frame`: only the wells that hold a screen on the white sheet. The rail and
  footer are white.
- **Board white** `--surface`: the sheet and the product window.
- **Tape black** `--ink` / `--tape`: text, 2px rules, the primary button, the current nav item, the closing panel.
- **Marker inks, one job each:** blue `--brand` in progress, links, focus; red `--bad` needs someone or to review;
  green `--ok` done, approved, paid; amber `--warn` waiting. A marker ink is never decoration.
- **Magnet yellow** `--accent`: filled shapes only (ticks on the closing panel, the play button).
- **Person magnets** `--avatar-1…8-surface`: one colour per person.

**The five inks** (`--run-quote`, `--run-roster`, `--run-site`, `--run-review`, `--run-paid` in
`src/styles/page.css`) are fixed in both themes. Text on them is white, or tape black on yellow.

On the sheet a marker ink still means one state only. Plan tags and other labels that are not a job state are
neutral (`--surface-sunken` or tape), never blue.

### Dark theme

Same tokens, dark values; the theme switch is in the footer. The closing panel is tape black in both themes
(`data-theme="dark"`).

## Typography

One family, Hanken Grotesk, with tabular figures for times, counts and money.

| Role | Size | Weight | Used for |
|---|---|---|---|
| Display | 44–152px, 0.88, -0.05em | 900 | Home h1 only |
| Page title | 44–96px, 0.94, -0.04em | 900 | Other h1s |
| Band title | 40–88px, 0.94, -0.04em | 900 | h2 in a band |
| Section title | 30–48px, 1, -0.035em | 900 | h2 on the sheet |
| Closing title | 40–88px, 0.94, -0.04em | 900 | Closing h2, same as a band |
| Lead | 19/28 | 400 | The one sentence under a title |
| Body | 17/26 | 400 | Rows, facts, legal text (max 68ch) |
| Label | 12/16 | 700 | Tags |

## Layout

- Measure 1400px, side padding `--pad`; `--gut` centres content.
- **The opening** (`components/opening.tsx`, `.open`, `tone`): full width, on the page's ink. Art beside the
  words from 900px when a page has something to show (the app's phones).
- **Bands** (`.band[data-tone]`): full width, 88px above and 96px below, words beside the product piece
  (`.band.stage`) or a heading row over a wide piece (`.band-head`). Text, ticks, rules and links take the
  band's own pair (`--band`, `--on`). `.band-rows` stacks the heading over rows or a table; `.band-ink` sets the
  inks by hand on yellow, where the dark theme cannot be used.
- **The run** (`components/job-run.tsx`, `.run`): five equal columns from 1280px; below that five bands, words left and
  the product piece right; below 600px stacked.
- **The sheet** (`.sheet`): the board. Sections (`.sec`) start with a 2px tape rule, not a box. `.sec-row` puts
  the heading in a margin column; `.stage` puts words beside one product piece in an aluminium well.
- Breakpoints: full nav from 768px, two columns from 900px, the run in columns from 1280px. No sideways scroll at
  375px.

## Elevation & Depth

Flat. Shadows only under a run card (it stands on its column) and under magnets (`--shadow-magnet`).

## Shapes

Zero radius everywhere. 2px tape rules for structure, 1px lines between rows, dashed for what is not settled.
Icons are lucide at 1.75px with square caps.

## Components

- **Rail** (`site-header.tsx`): white, logo, Product / Pricing / CleanOps app / Help, Sign in, black "Start free trial".
  Current page under tape. Below 768px a `<details>` menu that works without script.
- **Buttons** (`button.tsx`): primary is tape black, one per view. Hover is magnet yellow everywhere. Secondary is outlined.
  Inverse on the closing panel.
- **Run card** (`.run-card`): a white piece of the product on a column, all five the same size: the quote with its
  GST lines, the cleaner's day, the timer and checklist, the review with photos, the invoice. The run is played by
  hand: each card has one move (Accept, Confirm, Finish job, Approve, Pay now) and only the card whose turn it is
  (`data-phase="now"`) carries the button; cards to come are quiet, cards behind are ticked; Again resets. From
  1280px the card whose turn it is stands up off its column, tilted 2 degrees. Demo data is Sparkle Cleaning,
  JOB-0213.
- **Logo engraving** (`LogoEngraving` in `logo.tsx`): the mark drawn large as a hairline outline filled with fine
  45-degree hatching. In the footer it stands at the right foot, cut off by the page. In an inner page's opening
  it is always there at 30% and lit under the pointer like a torch (`.open-mark`); the home opening has none.
- **Tiles, magnets, roster** (`hero-board.tsx`): a tile's edge is its state; jobs can be dragged.
- **Screens** (`screens.tsx`): real captures and phone clips; in an aluminium well on the sheet, straight on
  the ink in a band.
- **Rows, facts, tags, tables**: ruled rows with a 32px glyph; ticks are 20px tape squares; tags are 22px squares
  on the ink's wash.
- **Closing** (`marketing.tsx`): centred on tape black; one title, three ticks, one button, text links to the
  next places. Never links to the page it is on.
- **Footer** (`site-footer.tsx`): white, under a tape rule: logo, links, store badges, the theme switch.

## Motion

Nothing snaps: 300–600ms, a soft ease-out, `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease`); hovers 300ms, a card
standing up or a state changing 500–600ms. The one authored moment is the run: the card whose turn it is
stands up (600ms, no bounce) as the job is handed along. A card that leads somewhere (`.next-card`, the closing panel) lifts under
the pointer, the logo engraving shows in its top corner and its arrow comes in; nothing else on a page moves
on hover. Everything stops under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- Show a real or working piece of the product in every section.
- Use full-strength colour only in an opening, the run and a band; on the sheet an ink names one state.
- Start a white section with a 2px tape rule; straight after colour, start it with space instead.
- Write links in ink, underlined (`.more`, `.watch`); blue is not a link colour here.
- Keep every `data-cta`, anchor and route.

### Don't:

- No footage or stock photos as page openings.
- No rounded corners, gradients, glass or card grids.
- No label above a heading.
- No second primary button in one view.
- No price typed by hand; plans come from `src/content/plans.json`.
