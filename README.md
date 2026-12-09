# CleanOps marketing site

The public site at `cleanops.nz`: home, pricing, the field app page, help, privacy and terms. It is a static site built
with TanStack Start, prerendered at build time and served from Cloudflare Workers. The first page a visitor opens is
its prerendered HTML; after that, links between pages go through the router (`SiteLink` in `src/components/site-link.tsx`)
and change the page in place, with every page's code fetched as soon as its link is on screen. A tab left open across
a deploy that asks for code the new build no longer has loads that page in full instead (`src/router.tsx`).

The site is drawn in the product's own language, the Whiteboard Roster: an aluminium wall, one framed white board per
page, black tape, square corners, and job tiles whose edge is their state. `DESIGN.md` is the record of that look and
`PRODUCT.md` of who the site is for and what it may claim. It shares the product's design tokens and font (Hanken
Grotesk), not its components.

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # prerenders every page into dist/
npm run preview        # serve the build (restart it after every build)
npm run check          # Biome
npm run typecheck
```

## Where things live

| What | Where |
|---|---|
| Company name, NZBN, support email, store links | `src/site.ts` — search for `PLACEHOLDER` before launch |
| Prices and plan features | `src/content/plans.json`, generated; never type a price into a page |
| FAQ | `src/content/faq.ts` |
| Screens and the film | `public/screens/*.webp`, `public/media/how-it-works*`, listed in `src/content/screens.ts` |
| Colours, radii, type | `scripts/tokens.json`, the office app's own file → `src/styles/tokens.css` (`npm run tokens`). The site's display sizes and page skeleton are in `src/styles.css` |
| The roster drawn on the home page | `src/components/hero-board.tsx` |
| The iPhone and the Android phone the field app is shown on | `src/styles/device.css`, drawn by `Device` in `src/components/screens.tsx`; the storyboard uses the same file |
| The field app's recordings | `public/media/app/`, cut by `scripts/film/phone-clips.sh`, listed as `fieldClips` in `src/content/screens.ts` |
| The share image (`public/og.png`) | `scripts/og.html`, rendered with `node scripts/og.mjs` after the schedule crop (`crop-schedule.webp`) changes |
| Favicons and the touch icon | `public/favicon.svg` is the mark; the PNG and ICO files are the mark in white on tape black |
| App Store and Google Play badges | `public/badges/`, the stores’ official files, unaltered |
| Photographs of cleaning work | `public/photos/`, from Unsplash (Unsplash License); credits in `src/content/photos.ts`. They set the scene only — never name or quote the people in them as customers |

## Prices come from the backend

`npm run sync-plans` reads the launch catalogue in `cleanops/app/services/subscriptions/plans.py` (the sibling
checkout, or `CLEANOPS_API_DIR`) and writes `src/content/plans.json`. `npm run check-plans` fails when the two differ;
run it locally when changing plans, with the backend checkout available. The comparison ignores JSON whitespace.
The pricing page, the comparison table, the FAQ and the JSON-LD offers all render from that file. Hosted CI does not
have access to the private backend repository and therefore does not check upstream catalogue changes.

## Deployment and CI/CD

Production: <https://cleanops.nz>. Repository: <https://github.com/ning3739/cleanops-promote>.
The Cloudflare Worker is `cleanops-promote`, in account `5ba1ad835c592acfaf24023a9271752c`.
`wrangler.jsonc` binds only `cleanops.nz`; `app.cleanops.nz` and mail DNS records are managed separately.

- Pull requests and pushes to `main` run `.github/workflows/ci.yml`: Node 24, `npm ci`, type checking, lint,
  production build, a smoke test of the built Worker in local preview, and a Wrangler deployment dry run.
- A successful CI run for a push to `main` starts `.github/workflows/deploy.yml`. It checks out that exact commit,
  builds it, checks all seven pages and key assets in local Worker preview, then deploys it to Cloudflare.
- Production runs are serialized. A superseded commit is skipped before deployment. Pull requests never deploy.
- The **Deploy to Cloudflare** workflow also supports manual runs on `main`, including the same checks.
- Revert a bad commit on `main` to trigger a checked deployment of the reverted code.

GitHub configuration (repository settings or the `production` environment):

| Type | Name | Value |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | Dedicated Cloudflare deployment token; never commit it |
| Variable | `CLOUDFLARE_ACCOUNT_ID` | `5ba1ad835c592acfaf24023a9271752c` |

Use the Cloudflare **Edit Cloudflare Workers** token template, scoped to the `ningli3739` account and the
`cleanops.nz` zone. It must allow Workers Scripts editing, Workers Routes editing and Zone reading; a DNS-only
token cannot publish Workers. Store the token in GitHub Actions secrets, not a workflow file or `.env` committed to Git.
See [Cloudflare's GitHub Actions guide](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)
and [custom domain guide](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

The public domain only serves traffic from New Zealand. From a New Zealand network, run
`npm run smoke -- https://cleanops.nz` to verify the live domain after a release.

For a local deployment from a New Zealand network with a suitable token already in the environment:

```bash
npm run typecheck
npm run lint
npm run deploy
npm run smoke -- https://cleanops.nz
```

## Before launch

- `src/site.ts`: the NZBN (a real one has 13 digits) and the legal company name. `stores.live` is `true`, so the
  `/app` page shows no "coming soon" note. The Play link uses the package `com.ning3739.cleanopsmobile`, the same as
  `cleanops-mobile/app.json` and `cleanops-web/src/shared/env.ts`; it opens once the app is in production on
  Google Play.
- Privacy and terms are plain-language drafts written from the product's rules. Have them reviewed, then set
  `legalReviewed` and `legalUpdated` in `src/site.ts`; until then both pages show a draft notice.
- Confirm the Cloudflare deployment token has Worker and zone permissions before the first publish.

## The film

`public/media/how-it-works.mp4` (102 s, 1080p) says what CleanOps is in its first six seconds and then follows one job
of the demo company from quote to paid, in real screen recordings, not mock-ups. The opening card names the product,
who it is for and what it covers, over the schedule being dragged and the field app running on an iPhone and an
Android phone. Then, numbered as the site numbers them: the office sends a quote for a weekly clean and the customer
accepts it on their phone; it becomes a recurring job; a job is dragged onto a person on the week's board and the
cleaner confirms it in the app; the clean itself, shown on both phones at once (today's jobs, the checklist, photos,
hours); the office checks it and approves; the GST invoice goes out with Pay now, is paid on Xero's page and shows as
paid; the hours go to payroll; the customer reports a problem from their portal and the office books unbilled rework.
A closing run of short shots, each tagged with its plan, shows billing periods, the profit report, assets and the live
map, and the end card asks for the free trial. The captions say only what the picture shows, and every scene that
needs a plan above Starter carries the plan's tag.

The phones are the site's own (`src/styles/device.css`): an iPhone and an Android phone drawn in CSS to the devices'
proportions. Apple's own bezel files are not used: their licence covers mock-ups of apps that run only on Apple
systems, and CleanOps runs on Android and the web too. The field app's footage is the recordings described in "The
field app's recordings"; the customer's pages (the quote, the portal, the invoice email, Xero's payment page) are web
pages recorded at 402 points wide under a drawn status bar.

**Setting up.** Two copies of the seeded demo database (`createdb -T`), so the takes can be recorded again from the
same start:

- **The film copy**, not connected to Xero, for everything but two takes. Run the API, a Celery worker and beat (all
  queues) and `cleanops-web` against it, as "Screenshots and the recording" describes, with
  `CLEANOPS_POSTMARK__SANDBOX=true` (the quote email is accepted and never delivered) and its own Celery broker
  (`CLEANOPS_REDIS__DATABASE_BROKER` set to a Redis database nothing else uses), so its worker never takes another
  environment's tasks. Put the company on an active plan, so the sidebar does not say "Business trial" (in the copy
  only: set its `subscription` row to `ACTIVE` with a placeholder `stripe_subscription_id`, which the table requires,
  and clear the cached entitlements in Redis). `VITE_MAP_KEY` in `cleanops-web`'s environment draws the live map's
  tiles.
- **The Xero copy**, connected to Xero's Demo Company with an invoice that has been issued and paid there and a payroll
  period exported, for `paid` and `payroll`. Run only the API against it, with no worker and no beat, so nothing is
  written to Xero while recording. To build it from nothing: connect from Settings, Xero
  (`CLEANOPS_XERO__REDIRECT_URI=http://localhost:8000/api/v1/xero/callback`, with that address in the Xero app's
  redirect URIs), match the payroll pay items and employees, and in the Demo Company rename it Sparkle Cleaning, remove
  the "Demo Co." logo from the Standard branding theme, set a GST number and connect a card payment service to the
  Standard theme, so the online invoice offers card payment; then approve a job, issue its invoice, record the payment
  in Xero and run `cleanops.xero.poll_paid_status`, and export a weekly period to Xero Payroll.

**Recording.** `scripts/film/takes.spec.ts` records the takes: copy it into `cleanops-web/e2e/` and run each take on
its own (`TAKE=…`) as its header says, in this order on the film copy, because each one changes what the next finds:

1. `schedule` drags an unassigned job (`JOB`) onto a person (`PERSON`) on the week's board.
2. `quote` sends Q-0001. Then sign the customer's link for it exactly as the quote email does
   (`sign_link(LinkPurpose.QUOTE_ACCEPT, …)` in `app/services/quotes.py`, with the quote's organisation, id, contact
   and `sent_at` in microseconds) and pass the quote page's address as `QUOTE_LINK` to `accept`.
3. After `accept`, book the recurring jobs (`celery -A app.workers.celery call cleanops.recurring.generate_jobs`, on
   the film copy's own broker), then record `booked`.
4. `review` opens a job that is waiting for review (`JOB`) and approves it. `PHOTO` is the photograph its photo
   requests show, so pass a real photo of a cleaned room, not a placeholder.
5. Mint a portal link for the customer's contact (POST `/api/v1/portal-links` as the admin) and pass it as `PORTAL` to
   `portal`, which reports a problem; then `rework` (with `ISSUE`, the new issue's number) books the rework.
6. The closing run: `billing`, `profit` and `assets`, then `map` within ten minutes of giving a cleaner on duty fresh
   positions (`gps.record_pings` as her; positions live in Redis, so rows in the database are not enough).
7. On the Xero copy: `paid` (with `INVOICE`, the paid invoice's number) and `payroll`.

`email` and `online` show the invoice email in the customer's mail app and Xero's page for paying by card. Neither
needs the app running: `email` needs the email rendered with the backend's `invoice` template and the invoice's own
values (as `send_invoice_email` in `app/services/invoices/issue.py` builds them) as `EMAIL`, with its subject as
`SUBJECT` and the invoice's number as `INVOICE`; record it again whenever the backend's email layout changes
(`app/integrations/email/templates/_layout/`), and save the same page under the drawn status bar as
`public/screens/invoice-email.webp`. `online` needs the invoice's `xero_online_invoice_url` as `ONLINE_INVOICE`; it
is Xero's own page, recorded once against the Xero copy's invoice and kept.

The takes hide the same development chrome as the screenshots and log the pointer's path (`track.js`) rather than
drawing it, so the storyboard can draw it exactly on target and smooth at every frame.

**Editing.** Turn each take into a seekable clip in `scripts/film/a/` (not in git, like the other captures):
`ffmpeg -f concat -safe 0 -i list.txt -vf "fps=30,format=yuv420p" -c:v libx264 -crf 16 -g 1 -an rec-<take>.mp4` from
inside the take's folder, and copy its `track.js` beside it as `rec-<take>-track.js`. `scripts/film/story.html` lays
the takes, the field app's clips and the opening and end cards on one timeline (Web Animations API, with each video
seeked to the same moment) and `scripts/film/render.mjs` screenshots it frame by frame and encodes it with ffmpeg in
four versions. Open the storyboard in a browser and call `seek(seconds)` in the console to check a moment. Every clip
has to start at time zero and have every frame a keyframe, or a seek before its first frame never draws and the render
waits five seconds a frame; both commands above see to that. The poster is the opening card at 2.6 s, 1600×900: the
iPhone on the job page just before it scrolls, captured only once every clip has landed on its frame
(an earlier poster caught the screen mid-slide); after a
new cut, set `seconds` and `published` in `src/content/screens.ts` and the end time in
`public/media/how-it-works.en.vtt`.

The music is "Upbeat Happy Corporate" by kornevmusic, from Pixabay under the Pixabay Content License (commercial use,
no attribution required): pixabay.com/music/corporate-upbeat-happy-corporate-487426. The cuts to the recurring job
(15.2 s) and to the office's review (47.2 s) sit on the track's drop and breakdown. This cut reuses the previous
film's soundtrack, shortened with a three-second fade (`render.mjs … --mixed`); with the original file, render without
`--mixed`. The film starts when the visitor presses "Watch the overview". Its caption track identifies the
instrumental soundtrack; there is no spoken dialogue.

## The field app's recordings

The field app is shown moving, on both systems: six moments (today's jobs, a job, the checklist, photos, the week,
hours) recorded on the iOS Simulator and on an Android emulator from the same demo company, each a clip of six to
sixteen seconds that loops. The site plays them inside the drawn phones (`PhoneClip` in `src/components/screens.tsx`,
registered as `fieldClips` in `src/content/screens.ts`); the film uses the same footage.

To record again: build the development app from `cleanops-mobile` for each system, point it at a local API on a copy
of the demo database (never production), sign in as a seeded cleaner and walk through the six moments in one take per
system (`xcrun simctl io booted recordVideo --codec h264 take.mov`; `adb shell screenrecord` on the emulator, which
stops at three minutes; a moment can be taken again on its own, as a further take). Record one system at a time; the
simulator and the emulator together need more memory than a small Mac has. Record in the app's light appearance, with
the emulator's status bar in SystemUI demo mode. Put the takes in `scripts/film/a/phone-raw/` and run
`scripts/film/phone-clips.sh`, whose table says where each moment starts and ends in each take: a moment is its
gestures joined, with the waits between them left out, so a slow simulator does not show. The script first writes each
take out at a steady frame rate (a simulator writes a frame only when the screen changes) and cuts from that. If a
moment's cut changes, check where the film enters that clip (`play(...)` and the `moments` table in
`scripts/film/story.html`) and render the film again. The script writes the film's masters
(`scripts/film/a/phone-<system>-<moment>.mp4`, every frame a keyframe) and the site's clips and posters
(`public/media/app/<system>-<moment>.mp4` and `.webp`, 600×1304 for the iPhone and 540×1212 for Android, a few hundred
kilobytes each). The status bar is the system's own.

## Screenshots and the recording

Every screen on the site is the real product, captured from the development seed (Sparkle Cleaning,
`cleanops/scripts/seed_development.py`): the office web app with Playwright, and the field app from the iOS Simulator and an Android emulator.
The invoice, quote, schedule, recurring job, billing periods, hours exports, profit report, issues and live map screens, and the customer's phone
screens (the quote page, the invoice email, Xero's page for paying by card and the customer portal), come from the same
Xero-connected demo as the film (see "The film"). The customer's phone screens are the page at 402 points wide under a
drawn status bar and Dynamic Island, so they sit in the site's phone frame like the simulator captures. Captures remove
only development chrome — the trial banner, the "Development" badge and the Expo tools button. Photos in the seed are
grey placeholders, so the review capture shows photographs attached to a job in the demo database; use real job photos
when a customer agrees to it.

To capture again: seed a separate database, run the API (with `CLEANOPS_DATABASE__URL` pointing at it), a Celery
worker for `cleanops.default,cleanops.billing` (approval drafts the invoice through it), and `cleanops-web` pointed at
that API. `cleanops-web` reads `API_INTERNAL_URL` from its `.dev.vars`, which wins over the process environment, so
run it from a copy of the checkout with its own `.dev.vars` rather than changing the shared one. Sign in as the seed's
e2e admin, which has a fixed authenticator secret. The recording approves a job, so record last.
Save desktop captures at 1600×1000 and phone captures at 603×1311, as WebP; crops (`crop-*`, `feat-*`) are cut from a
1600-wide capture and are 1362 wide. Captures are always the light theme, in both themes of the site.

The screens were last captured in December 2026, in the Whiteboard Roster look, and the film was recorded again in
the same week. The field app's five still screens are the store screenshots from `cleanops-mobile/docs/store/raw/`,
resized; where a page shows the field app in a phone it plays a recording instead (see "The field app's recordings").
The invoice email was taken again on 9 December 2026, when the backend's emails moved to the same look; Xero's
payment page is Xero's own and was kept. The field app's stills and recordings were taken again the same day from
version 2.0.4 of the app (rounded tiles, the system's own tab bar and controls), and the film was rendered again with
them.