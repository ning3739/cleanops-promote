---
name: CleanOps — cleanops.nz
description: The board on the wall — the public site, drawn in the product's own whiteboard language.
colors:
  wall: "oklch(0.925 0.004 250)"
  frame: "oklch(0.86 0.006 250)"
  board: "#ffffff"
  board-well: "oklch(0.965 0.003 250)"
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
  panel: "oklch(0.18 0.005 250)"
  panel-ink: "oklch(0.99 0 0)"
typography:
  display:
    fontFamily: "Hanken Grotesk Variable, Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.55rem + 4.9vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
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
  wall: "24px"
  frame: "8px"
  pad: "48px"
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
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-inverse:
    backgroundColor: "{colors.panel-ink}"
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
    backgroundColor: "{colors.board-well}"
    textColor: "{colors.ink}"
    size: "32px"
  tile-in-progress:
    backgroundColor: "{colors.marker-blue-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
---

# Design System: cleanops.nz

## Overview

**Creative North Star: "The Board on the Wall"**

The office app is the whiteboard a cleaning company already runs on, made exact (`cleanops-web/DESIGN.md`, "The
Whiteboard Roster"); the field app is the same board in a pocket. This site is that board hung on a wall for a visitor
to walk up to. The page is an aluminium wall. On it hangs one framed white board, and everything the site says is
written on that board: under strips of black tape, between hairlines, in one typeface. The first thing a visitor sees
on the home page is the week's roster itself, drawn in HTML with the product's own tiles, and it moves the way a job
moves.

The site is a Persuade surface for an owner who reads it on a phone in the evening and on a laptop later
(`PRODUCT.md`). It persuades by showing: the roster, one job's line from quote to paid, and real captures of the
product. It refuses the category's default of a gradient hero, rounded cards in a three-column grid, an eyebrow over
every heading and sections that fade in as you scroll.

The values come from the product. `scripts/tokens.json` is the office app's own token file, and builds
`src/styles/tokens.css` (`npm run tokens`); `src/styles.css` adds only the site's display sizes and its page
skeleton. A literal colour in a component is a bug, with three exceptions that are fixed on purpose: the phone body,
the film player (it always stands on black) and third-party marks. The frontmatter gives the light theme.

**Key Characteristics:**
- One framed board per page on an aluminium wall; the header and footer sit on the wall, not on the board.
- Zero radius everywhere. The only round things are other people's: the phone, the store badges, the Xero mark.
- Two rules: 2px tape opens a section, 1px line separates rows.
- A job tile's edge is its state, with the product's names for the states.
- Black is the voice: headings, the primary button, where you are. Blue is for links, selection, focus and "in
  progress".
- One typeface, Hanken Grotesk, at 800 for anything read from across the room.
- Flat: no shadows but a magnet's pixel of lift, no gradients, no blur. The one drawn object is the phone (see
  Screens): it is a photograph's stand-in, not a surface.
- A black panel appears twice at most on a page: under the film, and for the closing call.

## Colors

The product's palette, unchanged: near-neutral greys with a faint cool cast (hue 250), tape black, and marker inks
that each have one job. Every colour is OKLCH.

### Primary
- **Tape Black** (`ink` / `tape`, oklch(0.18 0.005 250)): text, headings, the primary button, the current nav item,
  every 2px rule, a tick on the board.
- **Marker Blue** (`brand`, oklch(0.49 0.2 262)): links, the focus ring, text selection, a job in progress, the step
  a diagram is at, and the progress line of anything playing. It answers the pointer: a black button turns blue on
  hover.

### Secondary
- **Marker Red** (`bad`): to review, nobody going. Only inside a tile, a legend or a tag that reports that state.
- **Marker Green** (`ok`): approved, paid; and a payment coming back from Xero on the system map.
- **Waiting Amber** (`warn`): waiting on a person to confirm; the draft notice on the legal pages.

### Tertiary
- **Magnet Yellow** (`accent`, oklch(0.86 0.15 92)): a filled shape on black only — ticks on the panel, the film's
  start button and scrubber, the record being touched inside the CleanOps node. Never text on white, never a state.
- **The magnets** (`avatar-1…8`): a person's square, in their own colour, wherever they appear on the drawn roster.

### Neutral
- **Wall** (`bg`): the page ground, the header rail, the footer.
- **Frame** (`frame`): the 8px border of the board (6px on phones) and the hairline under the rail.
- **Board** (`surface`): the one white surface.
- **Well** (`surface-sunken`): the ground a screenshot stands on, an icon's square, a hover.
- **Line** / **Strong Line**: row dividers; the border of a screenshot and of anything dashed.
- **Muted Ink** (`ink-muted`): leads, captions and labels. There is no lighter text than this.
- **Panel** (`brand-panel`): tape wide enough to write on. Its text is `brand-panel-ink`; its quiet text is that at
  76%.

### Dark theme
Light, dark and follow-the-system, chosen in the header and remembered (`cleanops-theme` in localStorage, applied as
`<html data-theme>`). Each token has a dark value and the roles stay put: the wall is
oklch(0.14 0.004 250), the board oklch(0.2 0.004 250), tape oklch(0.85 0.004 250), and the inks lighten. The current
nav item flips to near-white with dark text. The black panel becomes oklch(0.25 0.006 250), a step above the board,
so it still reads as a panel. Product screenshots stay light in both themes: they are photographs of the product.
Marks with a light and a dark file (Powered by AWS, Powered by Stripe) swap.

### Named Rules
**The One Job Rule.** As in the product: each ink means one thing. Colour that reports no state is decoration, and
the site has none.

**The Black Button Rule.** The primary action is black. There is one per view; its partner is a blue text link with
a chevron (`.more`), not a second button.

**The Panel Rule.** Only the film and the closing call stand on black. If a third thing wants the panel, it is not
more important than those two.

## Typography

**Font:** Hanken Grotesk Variable, self-hosted (`@fontsource-variable/hanken-grotesk`), for everything.

**Character:** A marker has one line weight; you press harder for a heading. Headings are 800 with tight tracking
and `text-wrap: balance`; body is 400 at 17px with `text-wrap: pretty`.

### Hierarchy
- **Display** (800, clamp 44–72px, line-height 1, -0.03em): the home page's headline, once.
- **Page title** (800, clamp 36–56px, 1.02, -0.03em): the `h1` of every other page, and the closing call.
- **Section title** (800, clamp 26–34px, 1.12, -0.02em): the `h2` under each strip of tape.
- **Figure** (800, 48px, -0.03em, tabular): a price. 34px in the home page's price table, 22px in a ledger of figures.
- **Lead** (400, 19px/28px, muted): the sentence under a headline or section title. At most 56ch.
- **Body** (400, 17px/26px): prose. **Row** (16px/24px) inside ruled rows and tables.
- **Label** (700, 12px/16px, muted): a ledger's keys, table heads, step numbers, the footer's column heads.

### Named Rules
**The No Eyebrow Rule.** No small capitals above a heading. A section is announced by its tape and its title. A step
number (`02`) is allowed where steps really are numbered.

**The Tabular Rule.** Money, times and step numbers use tabular figures.

**The Weight Rule.** Emphasis in a sentence is 700 in ink (`.rows strong`), never colour.

## Layout

**The skeleton** (`src/styles.css`, "The wall" and "The board"):

| Part | Class | Rule |
|---|---|---|
| Header | `.rail` | Sticky, 68px (60px on phones), on the wall. Logo, four links, theme, Sign in, the black trial button. Below 960px the links fold into a `<details>` menu that works before any script loads. |
| Board | `.board` | `min(1640px, 100% − 2 × wall)`, an 8px frame, white. One per page. |
| Section | `.sec` | Inset by `--pad`, opened by 2px tape, title tight under the tape (24px), space below (80px). |
| Footer | `.footer` | On the wall, closed by tape. |

`--wall` is 24 / 16 / 8px, `--pad` 48 / 32 / 20px and `--frame-w` 8 / 8 / 6px at desktop / below 1024 / below 768.

**Three ways to lay out a section**, so that consecutive sections do not repeat:
- `.sec-head`: the title on the left, its sentence on the right, the content full width below.
- `.sec-row`: the title in a 300px margin column, the way a person's name sits beside their row on the roster.
- `.split` / `.stage`: copy on the left, a screenshot in a well on the right.

Lists are ruled rows (`.rows`, `.facts`, `.checks`, `.faq`), tables (`.price-table`, `.comparison-table`) or columns
between hairlines (`.plans`, `.ledger`). Nothing is a card: no box has a border on all four sides unless it is a job
tile, a diagram node, a button or a screenshot.

**Breakpoints:** 1179 (the hero stacks), 1100, 959 (menu), 899 (two columns become one), 767 (phone), 639
(screenshots enlarge), 374 and 359 (the rail tightens; the wordmark stays for screen readers only). Every page works
at 320px with no sideways scroll.

## Elevation & Depth

None. The board is flat and things are pinned to it. Depth comes from three grounds: wall, board, well.

- `shadow-magnet` (0 1px 2px): a magnet's lift. The only shadow in content.
- A screenshot has a 1px strong-line border and no shadow.
- The phone is the exception: it is an object standing in front of the board, so it has a metal band, light on its
  glass and the shadow it casts. Nothing else borrows any of the three.
- The sticky rail is separated by a 1px line in the frame colour, not a shadow.

## Shapes

Square. Icons are lucide, redrawn by one rule in `styles.css`: 1.75px stroke, square line ends, mitred corners,
squared rectangles. An icon never stands alone as decoration; it sits in a **glyph** (a 32px well) beside a row, or
inline in a link or button.

The mark is a ring with one square corner (`src/components/logo.tsx`, `public/favicon.svg`); the wordmark is the
typeface at 800. The app icon and favicons are the mark in white on tape black.

## Components

### Buttons (`src/components/button.tsx`, `.btn`)
Primary: black, white type, 48px on a page and 40px in the rail; blue on hover; moves 1px down when pressed.
Secondary: white with a tape border. Ghost: text only, for Sign in. On the panel: white (`btn-inverse`, yellow on
hover) and an outlined partner. A text link with a chevron (`.more`) is the second action anywhere.

### Tiles, magnets and the legend (`.tile`, `.magnet`, `.legend`)
The product's own pieces, with the product's edges: confirmed is a 1px tape box; waiting to confirm is dashed on an
amber wash; in progress is 2px blue on the blue wash; to review is 2px red; approved has no edge on a green wash;
nobody going is 2px dashed red. Padding makes up for the edge's weight, so a tile does not move when its state
changes. A dashed edge always means "not settled yet", on a tile and on a diagram node alike.

### The roster (`hero-board.tsx`) and the six edges
The home page's hero is this week's roster for the demo company, drawn. Under it, six steps show one job's tile in
each state, in order; the strip plays through, the tile on the roster changes with it, and the step it is at is
marked with 6px of tape along its top.

### Ledger line (`.ledger`)
Labels over values between a tape rule and a line: one job read across one row. It carries, on `/product`, the job that the whole page hangs from (`.jobline`); each stage of that page shows the cell it
writes (`.stage-cell`).

### Ruled rows (`.rows`, `.facts`, `.checks`, `.also`)
A bold lead and one plain sentence, with a glyph or a tick. A **tick** is a filled 20px square: tape on the board,
yellow on the panel.

### Tags (`.tag`, `.plan-tag`)
22px, square, 12px/700. Pro is blue on the blue wash, Business is white on tape; state tags use the state's ink on
its wash.

### Parts, strip and map (`routes/index.tsx`, `hero-board.tsx`, `system-map.tsx`)
The home page says one thing at a time and nothing on it plays by itself but the phones. Its **roster** is there to be
tried: a job that has not started is dragged onto another person or day (tapped and then placed on a touch screen,
moved with the arrow keys from the keyboard), waits for that cleaner, and a moment later is confirmed; a line under
the title says what to try and then what the move did, with Reset. Started and finished jobs do not move, and nothing
moves into a past day. A carried tile has the magnet's pixel of lift; the cell it is over is dashed in marker blue. Its three **parts** (`.part`: the office, the cleaner, the money) are the product page's stage: words
and three ticked facts beside a well with one real screen. The explainers that play are on `/product`: the **strip** of
the six edges a job tile can have, under Scheduling, and the **map**, where each party is a tile that reads by its
edge, joined to CleanOps by 2px wires; the wire in use is dashed and its dashes walk the way the work goes.

### Screens (`src/components/screens.tsx`, `src/content/screens.ts`)
- **Desktop capture** (`.desktop-shot`): pinned flat with a 1px border, on a well. No browser chrome, no tilt, no
  shadow. Below 640px it is drawn at 160% and cut on the right, so the left half stays legible.
- **Phone** (`Device`, `src/styles/device.css`): an iPhone and an Android phone drawn to the devices' proportions and
  sized in container units: the metal band with its antenna lines and buttons, the glass border, the Dynamic Island or
  the punch-hole camera, a soft light across the glass and the shadow under it. The colours are the hardware's and the
  same in both themes. Inside it plays a recording of the field app (`PhoneClip`: muted, looping, playing only while
  on screen, a still poster under reduced motion) or holds a still (`PhoneShot`). Where the two stand side by side
  each is labelled, iPhone and Android, and they never show the same clip.
- **Pair** (`.pair`): a desktop capture with the phone that answers it standing in front. Both sit on the well's
  floor, so the taller one sets the height and nothing hangs outside.
- Every capture has alt text that says what is on it. Crops are made from captures, never redrawn.

### The black panel (`.panel`, `.film`, `.closing`) and the film player (`demo-video.tsx`)
The panel runs the full width of the board. The player is the picture, a yellow start button with the length, then
square controls that appear on movement; while they are away, a 3px yellow line shows where the film is.

### Prices (`.price-table`, `.plans`, `.comparison-table`)
The home page has a ruled table, one row per plan. `/pricing` has three columns between hairlines under one tape
rule, a monthly/yearly switch whose chosen side is tape, and a comparison table. Every figure comes from
`src/content/plans.json`.

### Legal (`components/legal.tsx`)
One column of 68ch at 17px/28px; each `h2` under a 1px tape rule; square bullets.

## Motion

Motion shows a state changing. It never introduces content.

- **No scroll-reveal.** Everything is on the page when it arrives.
- **Feedback:** 120ms on colour, 160ms on edges, chevrons and disclosure icons, all on
  `cubic-bezier(0.2, 0, 0, 1)`. A FAQ answer opens over 200ms where the browser can interpolate its height.
- **Things that play:** the six edges (2.3s a state), the flow rail (7s a step) and the system map (3.4s a step).
  Each has a pause button, plays only while on screen, and stops for good once the visitor chooses a step. The flow
  and the map also pause under the pointer and show their timing as a blue line. None plays for a visitor who asked
  for reduced motion; all animation is then cut to nothing.
- The billing switch slides its tape (Motion, 200ms). The film starts only when asked.

## Do's and Don'ts

### Do:
- Start a section with tape and a title that says one true thing.
- Show the product: the roster, a tile, a ledger line, a real capture.
- Use the product's words for states: Confirmed, Waiting to confirm, In progress, To review, Approved, Nobody going.
- Keep one black button per view and make its partner a text link.
- Give every icon a square well or a sentence to sit in.
- Check 1440, 768 and 390 in light and dark before a change ships.

### Don't:
- Round a corner, add a shadow, or draw a gradient (the phone is the one drawn object; see Screens).
- Put a border around a group of text to make it a card, or lay three of them in a row.
- Use blue, red, green or amber for anything but its meaning; or yellow anywhere but on black.
- Add an eyebrow, a badge that says "New", a statistic the product cannot back, or a logo that was not given.
- Fade or slide content in as the page scrolls.
- Put a third thing on the black panel.
- Alter a third-party mark, or frame a capture in a drawn browser window.
