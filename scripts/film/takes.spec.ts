import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { type CDPSession, type Locator, type Page, test } from "@playwright/test";
import { signInAsAdmin } from "./helpers";

// The film's screen recordings: one job through the office app, driven at a person's pace and captured with Chrome's
// own screencast (1440×900). README, "The film". Copy this file into cleanops-web/e2e/ and run it there against a
// freshly seeded demo company; the takes change data in order (assign, approve, invoice), so they run as one test.
//   E2E_BASE_URL=http://localhost:5173 OUT=/tmp/takes PHOTO=photo.png npx playwright test e2e/takes.spec.ts
// TAKE=schedule|review|invoice|tour records one; PROBE=1 also saves a screenshot and the buttons at each step.
const out = process.env.OUT as string;
const PHOTO = readFileSync(process.env.PHOTO as string);
const PROBE = process.env.PROBE === "1";
test.use({ channel: "chrome", headless: true, viewport: { width: 1440, height: 900 }, colorScheme: "light" });

// The demo environment's own furniture taken away: the trial banner, the Development badge and the Xero-not-connected
// notices a real, connected customer would not see. The pointer is not drawn here: each take logs where it was
// (track.js) and the storyboard draws it, so it sits exactly where the click lands and moves smoothly between frames.
const prepare = () => {
	const own = (e: Element) => Array.from(e.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
	const tidy = () => {
		for (const e of Array.from(document.querySelectorAll("body *"))) {
			const t = own(e);
			if (/days left in your Business trial/.test(t) || /^Xero is disconnected/.test(t) || /^Xero isn.t connected/.test(t)) {
				let el: Element = e;
				while (el.parentElement && el.parentElement.getBoundingClientRect().height < 110 && el.parentElement !== document.body) el = el.parentElement;
				(el as HTMLElement).style.display = "none";
			}
			if (t === "Development" && e.tagName === "SPAN") (e as HTMLElement).style.display = "none";
		}
	};
	const start = () => {
		// The drag image a person sees under the pointer; headless Chrome draws none.
		let ghost: HTMLElement | null = null;
		let grab = { x: 0, y: 0 };
		addEventListener("dragstart", (e) => {
			const from = e.target as HTMLElement;
			const r = from.getBoundingClientRect();
			grab = { x: e.clientX - r.left, y: e.clientY - r.top };
			ghost = from.cloneNode(true) as HTMLElement;
			ghost.style.cssText += `;position:fixed;left:0;top:0;width:${r.width}px;height:${r.height}px;margin:0;opacity:.75;pointer-events:none;z-index:2147483646;transform:translate(${r.left}px,${r.top}px)`;
			document.documentElement.appendChild(ghost);
		}, true);
		addEventListener("dragover", (e) => { if (ghost && (e.clientX || e.clientY)) ghost.style.transform = `translate(${e.clientX - grab.x}px,${e.clientY - grab.y}px)`; }, true);
		for (const kind of ["drop", "dragend"]) addEventListener(kind, () => { ghost?.remove(); ghost = null; }, true);
		tidy();
		new MutationObserver(tidy).observe(document.body, { childList: true, subtree: true, characterData: true });
	};
	if (document.body) start();
	else addEventListener("DOMContentLoaded", start);
};

// Where the pointer is, logged against the same clock as the screencast's frames (seconds since the epoch).
let pointer = { x: 1300, y: 860 };
let pressed = false;
const track: { t: number; x: number; y: number; down: boolean }[] = [];
const mark = () => track.push({ t: Date.now() / 1000, x: Math.round(pointer.x * 10) / 10, y: Math.round(pointer.y * 10) / 10, down: pressed });

// Chrome's own screencast: every repaint as a JPEG with its timestamp, and list.txt, an ffmpeg concat list that holds
// each frame for as long as it was on screen (README, "The film", turns it into a clip). track.js is the pointer's path
// in the clip's own seconds, for the storyboard.
class Recorder {
	frames: { ts: number; data: string }[] = [];
	constructor(private cdp: CDPSession) {
		cdp.on("Page.screencastFrame", (f) => {
			this.frames.push({ ts: f.metadata.timestamp ?? Date.now() / 1000, data: f.data });
			void cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
		});
	}
	async start() {
		this.frames = [];
		track.length = 0;
		mark();
		await this.cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 2880, maxHeight: 1800, everyNthFrame: 1 });
	}
	async stop(name: string) {
		await this.cdp.send("Page.stopScreencast");
		const dir = `${out}/${name}`;
		rmSync(dir, { recursive: true, force: true });
		mkdirSync(dir, { recursive: true });
		const list: string[] = [];
		this.frames.forEach((f, i) => {
			const file = `f${String(i).padStart(5, "0")}.jpg`;
			writeFileSync(`${dir}/${file}`, Buffer.from(f.data, "base64"));
			const next = this.frames[i + 1]?.ts ?? f.ts + 0.5;
			list.push(`file '${file}'`, `duration ${(next - f.ts).toFixed(4)}`);
		});
		list.push(`file 'f${String(this.frames.length - 1).padStart(5, "0")}.jpg'`);
		writeFileSync(`${dir}/list.txt`, `${list.join("\n")}\n`);
		mark();
		const t0 = this.frames[0].ts;
		const path = track.map((p) => [Math.max(0, Math.round((p.t - t0) * 1000) / 1000), p.x, p.y, p.down ? 1 : 0]);
		writeFileSync(`${dir}/track.js`, `(window.TRACKS ??= {})[${JSON.stringify(name)}] = ${JSON.stringify(path)};\n`);
	}
}

// Unhurried pointer moves, as a person makes them: eased, on a slight curve, ending exactly on the target.
async function glide(page: Page, x: number, y: number, ms = 700) {
	const duration = ms * 1.4;
	const from = { ...pointer };
	const dx = x - from.x;
	const dy = y - from.y;
	const bend = Math.min(40, Math.hypot(dx, dy) * 0.06);
	const start = Date.now();
	for (;;) {
		const t = Math.min(1, (Date.now() - start) / duration);
		const e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
		const arc = Math.sin(Math.PI * e) * bend;
		const len = Math.hypot(dx, dy) || 1;
		pointer = { x: from.x + dx * e - (dy / len) * arc, y: from.y + dy * e + (dx / len) * arc };
		await page.mouse.move(pointer.x, pointer.y);
		mark();
		if (t === 1) break;
		await page.waitForTimeout(8);
	}
	pointer = { x, y };
}
async function press(page: Page) {
	pressed = true;
	mark();
	await page.mouse.down();
}
async function release(page: Page) {
	await page.mouse.up();
	pressed = false;
	mark();
}
async function centre(target: Locator) {
	const b = await target.boundingBox({ timeout: 10_000 });
	if (!b) throw new Error(`no box for ${target}`);
	return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
}
async function clickOn(page: Page, target: Locator, ms = 700) {
	const c = await centre(target);
	await glide(page, c.x, c.y, ms);
	await page.waitForTimeout(180);
	await press(page);
	await page.waitForTimeout(90);
	await release(page);
}
const pause = (page: Page, ms: number) => page.waitForTimeout(ms);
let shot = 0;
async function probe(page: Page, label: string) {
	if (!PROBE) return;
	await page.waitForTimeout(600);
	const name = `${String(shot++).padStart(2, "0")}-${label}`;
	await page.screenshot({ path: `${out}/probe/${name}.png`, scale: "css" });
	const buttons = await page.locator("button:visible, a:visible").evaluateAll((els) => els.map((e) => (e.getAttribute("aria-label") ?? e.textContent ?? "").trim().slice(0, 50)).filter(Boolean));
	writeFileSync(`${out}/probe/${name}.txt`, `${page.url()}\n${buttons.join(" | ")}`);
}
async function settle(page: Page) {
	await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
	await page.waitForTimeout(300);
}

test("takes", async ({ page }) => {
	test.setTimeout(600_000);
	mkdirSync(`${out}/probe`, { recursive: true });
	await signInAsAdmin(page);
	await page.addInitScript(prepare);
	await page.route(/amazonaws\.com/, (route) => route.fulfill({ status: 200, contentType: "image/png", body: PHOTO }));
	await page.clock.install({ time: new Date("2026-12-04T07:30:00+13:00") });
	const rec = new Recorder(await page.context().newCDPSession(page));
	const only = process.env.TAKE;

	// Take 1: next week's schedule; the job nobody is on goes to Ravi.
	if (!only || only === "schedule") {
		await page.goto("/schedule");
		await settle(page);
		await page.mouse.move(pointer.x, pointer.y);
		await rec.start();
		await pause(page, 500);
		await clickOn(page, page.getByRole("button", { name: "Next week" }), 700);
		await settle(page);
		await probe(page, "next-week");
		await pause(page, 400);
		const card = page.getByRole("button", { name: /JOB-0070/ }).filter({ visible: true }).first();
		await probe(page, "before-drag");
		const from = await centre(card);
		const ravi = await centre(page.getByText("Ravi Patel", { exact: true }).filter({ visible: true }).first());
		await glide(page, from.x, from.y, 700);
		await pause(page, 250);
		await press(page);
		await glide(page, from.x + 6, from.y + 6, 120);
		await glide(page, from.x, ravi.y, 1100);
		await pause(page, 200);
		await release(page);
		await settle(page);
		await probe(page, "after-drag");
		await pause(page, 1800);
		await rec.stop("schedule");
	}

	// Take 2: Ana's finished job at Harbour View, checked and approved.
	if (!only || only === "review") {
		await page.goto("/");
		await settle(page);
		const hide = page.getByRole("button", { name: "Hide setup" });
		if (await hide.isVisible()) { await hide.click(); await settle(page); }
		await page.mouse.move(pointer.x, pointer.y);
		await rec.start();
		await pause(page, 600);
		await probe(page, "today");
		await clickOn(page, page.getByRole("link", { name: /to approve/ }).first(), 700);
		await settle(page);
		await probe(page, "to-review-list");
		await clickOn(page, page.getByText("JOB-0003", { exact: true }).filter({ visible: true }).first(), 650);
		await settle(page);
		await probe(page, "job-0003");
		await clickOn(page, page.getByRole("button", { name: "Confirm" }).first(), 750);
		await settle(page);
		await probe(page, "extra-confirmed");
		await clickOn(page, page.getByRole("link", { name: "Review", exact: true }).or(page.getByRole("button", { name: "Review", exact: true })).first(), 750);
		await settle(page);
		await probe(page, "review-page");
		await pause(page, 900);
		await clickOn(page, page.getByRole("button", { name: "Approve", exact: true }).first(), 900);
		await settle(page);
		await probe(page, "approved");
		await pause(page, 1500);
		await rec.stop("review");
	}

	// Take 3: the approved job goes on an invoice and out to the customer.
	if (!only || only === "invoice") {
		await page.goto("/invoices/unbilled");
		await settle(page);
		await page.mouse.move(pointer.x, pointer.y);
		await rec.start();
		await pause(page, 600);
		await probe(page, "unbilled");
		await clickOn(page, page.getByRole("button", { name: /Draft one invoice/ }).first(), 900);
		await settle(page);
		await probe(page, "after-create");
		await clickOn(page, page.getByRole("button", { name: "Issue invoice" }).first(), 900);
		await page.getByText("Sent", { exact: true }).first().waitFor({ timeout: 15_000 });
		await settle(page);
		await probe(page, "issue-clicked");
		const dialog = page.getByRole("dialog");
		if (await dialog.isVisible()) {
			await clickOn(page, dialog.getByRole("button").filter({ hasText: /Issue|Send/ }).last(), 900);
			await settle(page);
			await probe(page, "issued");
		}
		await pause(page, 2000);
		await rec.stop("invoice");
	}

	// Take 4: the rest of the business, one click each.
	if (!only || only === "tour") {
		await page.goto("/quotes");
		await settle(page);
		await page.mouse.move(pointer.x, pointer.y);
		await rec.start();
		await pause(page, 900);
		for (const name of ["Service issues", "Recurring jobs", "Assets"]) {
			await clickOn(page, page.getByRole("link", { name, exact: true }).first(), 650);
			await settle(page);
			await probe(page, `tour-${name}`);
			await pause(page, 600);
		}
		await rec.stop("tour");
	}
});
