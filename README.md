# CleanOps marketing site

The public site at `cleanops.nz`: home, pricing, the field app page, help, privacy and terms. It is a static site built
with TanStack Start, prerendered at build time and served from Cloudflare Workers. The first page a visitor opens is
its prerendered HTML; after that, links between pages go through the router (`SiteLink` in `src/components/site-link.tsx`)
and change the page in place, with every page's code fetched as soon as its link is on screen. A tab left open across
a deploy that asks for code the new build no longer has loads that page in full instead (`src/router.tsx`). It shares the product's design tokens
and font, not its components (design guide §0.4 in `cleanops/docs/CleanOps-界面设计指南.md`).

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
| Screens and the recording | `public/screens/*.webp`, `public/media/how-it-works.webm`, listed in `src/content/screens.ts` |
| Colours, radii, type | `scripts/tokens.json` → `src/styles/tokens.css` (`npm run tokens`) |
| The iPhone frame around phone captures | `.iphone*` in `src/styles.css` |
| The share image (`public/og.png`) | `scripts/og.html`, rendered with `node scripts/og.mjs` after the Today capture changes |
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

`public/media/how-it-works.mp4` (111 s, 1080p) follows one job of the demo company from quote to paid, as real screen
recordings of CleanOps and a Xero demo organisation, not mock-ups: the office sends a quote for a weekly clean, the
customer accepts it on their phone, it becomes a recurring job, a Friday is dragged onto Ana's schedule, Ana works
through it in the field app, the office approves it and issues the GST invoice to Xero, the customer gets the invoice
email, opens Xero's online invoice from Pay now to pay by card, the payment comes back as paid, the hours go to Xero
Payroll as timesheets, the customer reports a problem from their portal and the office books unbilled rework. A closing
run of three-second shots, each tagged with its plan, shows billing periods, the profit report, assets, the live map and
public holidays on the schedule. The field app appears as phone captures. The captions say only what the picture shows.

The phones are drawn in `story.html` to iPhone 17 proportions (buttons, Dynamic Island, status bar). Apple's own bezel
files are not used: their licence covers mock-ups of apps that run only on Apple systems, and CleanOps runs on Android
and the web too.

**Setting up.** Copy the seeded demo database (`createdb -T`) so the takes can be recorded again from the same start,
and run the API, a Celery worker and beat (all queues) and `cleanops-web` against it, as "Screenshots and the
recording" describes, plus:

- `CLEANOPS_POSTMARK__SANDBOX=true`, so the quote and invoice emails are accepted and never delivered.
- `CLEANOPS_XERO__REDIRECT_URI=http://localhost:8000/api/v1/xero/callback`, with that address added to the Xero app's
  redirect URIs.
- The company on an active plan, so the sidebar does not say "Business trial" (in the demo database only: set its
  `subscription` row to `ACTIVE` with a placeholder `stripe_subscription_id`, which the table requires, and clear the
  cached entitlements in Redis).
- Connected to Xero's Demo Company from Settings, Xero, and the payroll pay items and employees matched there. In the
  Demo Company: rename it Sparkle Cleaning, remove the "Demo Co." logo from the Standard branding theme, set a GST
  number, and connect a card payment service (Stripe) to the Standard theme under Online payments, so the online
  invoice offers card payment.
- NZ public holidays loaded (`uv run python scripts/load_public_holidays.py --from 2026 --to 2027`), so the schedule
  marks them.
- `VITE_MAP_KEY` in `cleanops-web`'s environment, so the live map draws its tiles.

**Recording.** `scripts/film/takes.spec.ts` records the takes: copy it into `cleanops-web/e2e/` and run each take on
its own (`TAKE=…`) as its header says, in this order, because each one changes what the next finds. Between takes:

1. `quote` sends Q-0001. Then sign the customer's link for it exactly as the quote email does
   (`sign_link(LinkPurpose.QUOTE_ACCEPT, …)` in `app/services/quotes.py`, with the quote's organisation, id, contact
   and `sent_at` in microseconds) and pass the quote page's address as `QUOTE_LINK` to `accept`.
2. After `accept`, book the recurring jobs (`celery -A app.workers.celery call cleanops.recurring.generate_jobs`), then
   record `booked` and `review` (approving the job drafts its invoice through the worker).
3. `invoice` issues the draft. Once the worker has sent it to Xero, pass its number as `INVOICE` to `inxero`, and its
   `xero_online_invoice_url` (on the `invoice` row) as `ONLINE_INVOICE` to `online`.
4. Record the payment against the invoice in Xero, run `cleanops.xero.poll_paid_status` the same way, then record
   `paid` with the same `INVOICE`.
5. `schedule` drags the next unassigned Harbour View Friday (`JOB`) onto Ana. `email` shows the invoice email: render it
   with the backend's `invoice` email template and the invoice's own values (as `send_invoice_email` in
   `app/services/invoices/issue.py` builds them) into a file, and pass it as `EMAIL`, with its subject as `SUBJECT`.
6. `payroll` exports the last ended weekly period to Xero Payroll.
7. Mint a portal link for Harbour View's contact (POST `/api/v1/portal-links` as the admin) and pass it as `PORTAL` to
   `portal`, which reports a problem; then `rework` (with `ISSUE`, the new issue's number) books the rework.
8. The closing run: `billing`, `profit`, `assets` and `holidays`, then `map` within ten minutes of putting Ana on duty
   with fresh positions (`gps.start_session` and `gps.record_pings` as her, as the demo seed does).

The takes hide the same development chrome as the screenshots and log the pointer's path (`track.js`) rather than
drawing it, so the storyboard can draw it exactly on target and smooth at every frame.

**Editing.** Turn each take into a seekable clip in `scripts/film/a/` (not in git, like the other captures):
`ffmpeg -f concat -safe 0 -i list.txt -vf "fps=30,format=yuv420p" -c:v libx264 -crf 16 -g 1 -an rec-<take>.mp4` from
inside the take's folder, and copy its `track.js` beside it as `rec-<take>-track.js`. `scripts/film/story.html` lays
the takes, the phone captures and the opening and end cards on one timeline (Web Animations API, with each video
seeked to the same moment) and `scripts/film/render.mjs` screenshots it frame by frame and encodes it with ffmpeg.
Open the storyboard in a browser and call `seek(seconds)` in the console to check a moment. The poster is the opening
card at 1.8 s.

The music is "Upbeat Happy Corporate" by kornevmusic, from Pixabay under the Pixabay Content License (commercial use,
no attribution required): pixabay.com/music/corporate-upbeat-happy-corporate-487426. The film starts when the visitor
presses "Watch the overview", with native playback controls. Its caption track identifies the instrumental soundtrack;
there is no spoken dialogue.

## Screenshots and the recording

Every screen on the site is the real product, captured from the development seed (Sparkle Cleaning,
`cleanops/scripts/seed_development.py`): the office web app with Playwright, and the field app from the iOS Simulator.
The invoice, quote, schedule, recurring job, billing periods, hours exports, profit report, issues and live map screens, and the customer's phone
screens (the quote page, the invoice email, Xero's page for paying by card and the customer portal), come from the same
Xero-connected demo as the film (see "The film"). The customer's phone screens are the page at 402 points wide under a
drawn status bar and Dynamic Island, so they sit in the site's phone frame like the simulator captures. Captures remove
only development chrome — the trial banner, the "Development" badge and the Expo tools button. Photos in the demo are
grey placeholders; use real job photos when a customer agrees to it.

To capture again: seed a separate database, run the API (with `CLEANOPS_DATABASE__URL` pointing at it), a Celery
worker for `cleanops.default,cleanops.billing` (approval drafts the invoice through it), and `cleanops-web` with
`API_INTERNAL_URL=http://localhost:8000 CLOUDFLARE_INCLUDE_PROCESS_ENV=true` — its own `.env` points at production. Sign
in as the seed's e2e admin, which has a fixed authenticator secret. The recording approves a job, so record last.
Save desktop captures at 1600×1000 and phone captures at 603×1311, as WebP.
