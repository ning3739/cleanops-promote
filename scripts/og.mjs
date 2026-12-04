// Renders scripts/og.html to public/og.png (1200×630), the image shown when a link to the site is shared. Drawn at twice
// the size and scaled down, so the screen in it stays sharp. Needs Playwright (from cleanops-web, as the film does).
//   node scripts/og.mjs
// PLAYWRIGHT_CHANNEL=chrome uses the installed Chrome when Playwright's own browser is not downloaded.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const here = new URL(".", import.meta.url).pathname;
const require = createRequire(join(process.env.PLAYWRIGHT_FROM ?? `${here}../../cleanops-web`, "package.json"));
const { chromium } = require("playwright");

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.goto(`file://${here}og.html`);
await page.evaluate(() => document.fonts.ready);
await page.waitForLoadState("networkidle");
const big = join(tmpdir(), "cleanops-og@2x.png");
await page.screenshot({ path: big });
await browser.close();
execFileSync("sips", ["-z", "630", "1200", big, "--out", join(here, "../public/og.png")], { stdio: "ignore" });
