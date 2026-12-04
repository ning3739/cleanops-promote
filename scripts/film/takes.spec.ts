import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { type CDPSession, type Locator, type Page, test } from "@playwright/test";
import { signInAsAdmin } from "./helpers";

// The film's screen recordings, driven at a person's pace and captured with Chrome's own screencast. README, "The film".
// Copy this file into cleanops-web/e2e/ and run it there against a freshly seeded demo company connected to a Xero demo
// organisation. Each take is its own run (TAKE=…), in this order, because each one changes what the next one finds; the
// steps between them that are not filmed (signing the customer's link, booking the recurring jobs, reading the online
// invoice's address, the invoice email, the portal link, putting Ana on duty) are in README, "The film".
//   E2E_BASE_URL=http://localhost:5173 OUT=/tmp/takes PHOTO=photo.png TAKE=quote npx playwright test e2e/takes.spec.ts
// Office takes are 1440×900: quote, booked, schedule (JOB), review, invoice, inxero and paid (INVOICE, its number), payroll,
// rework (ISSUE), and the closing run: billing, profit, assets, map, holidays. Phone takes are 402×874 at 3×: accept
// (QUOTE_LINK, the customer's quote page), email (EMAIL, SUBJECT, INVOICE), online (ONLINE_INVOICE, Xero's page for the
// invoice) and portal (PORTAL, the customer's portal link).
// PROBE=1 also saves a screenshot and the buttons at each step.
const out = process.env.OUT as string;
const PHOTO = readFileSync(process.env.PHOTO as string);
const PROBE = process.env.PROBE === "1";
const TAKE = process.env.TAKE as string;
test.use({ channel: "chrome", headless: true, colorScheme: "light" });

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
		const t0 = this.frames[0]?.ts ?? 0;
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


// A slow, eased scroll, as a thumb or a wheel would make it (window or the page's own scroller).
async function scrollTo(page: Page, y: number, ms = 900) {
	await page.evaluate(
		async ({ y, ms }) => {
			const el = document.scrollingElement as HTMLElement;
			const from = el.scrollTop;
			const start = performance.now();
			await new Promise<void>((done) => {
				const step = (now: number) => {
					const t = Math.min(1, (now - start) / ms);
					const e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
					el.scrollTop = from + (y - from) * e;
					if (t < 1) requestAnimationFrame(step);
					else done();
				};
				requestAnimationFrame(step);
			});
		},
		{ y, ms },
	);
}

async function office(page: Page) {
	await page.setViewportSize({ width: 1440, height: 900 });
	await signInAsAdmin(page);
	await page.addInitScript(prepare);
	await page.route(/amazonaws\.com/, (route) => route.fulfill({ status: 200, contentType: "image/png", body: PHOTO }));
	mkdirSync(`${out}/probe`, { recursive: true });
	return new Recorder(await page.context().newCDPSession(page));
}
async function begin(page: Page, rec: Recorder, path: string) {
	await page.goto(path);
	await settle(page);
	await page.mouse.move(pointer.x, pointer.y);
	await rec.start();
	await pause(page, 600);
}

// The closing run of shorter shots, one feature each.
const montage = ["billing", "profit", "assets", "map", "holidays"];

test.describe("office", () => {
	test.skip(!["quote", "booked", "schedule", "review", "invoice", "inxero", "paid", "payroll", "rework", ...montage].includes(TAKE));
	test.use({ viewport: { width: 1440, height: 900 } });

	test("take", async ({ page }) => {
		test.setTimeout(300_000);
		const rec = await office(page);

		// Mere sends Harbour View the quote for a weekly clean. Before filming: the draft's line becomes weekly on Fridays
		// and its note says so.
		if (TAKE === "quote") {
			await page.goto("/quotes");
			await settle(page);
			await page.getByRole("link", { name: "Q-0001" }).click();
			await settle(page);
			const oneOff = page.getByText("One-off", { exact: true }).first();
			if (await oneOff.isVisible()) {
				await oneOff.click();
				await page.locator("select:visible").filter({ has: page.locator("option", { hasText: "One-off" }) }).first().selectOption({ label: "Weekly" });
				await page.getByLabel("Fri", { exact: true }).check();
				await page.keyboard.press("Escape");
			}
			const note = page.getByRole("textbox", { name: /Note to the customer/ });
			await note.fill("A weekly clean of the lobby and entrance, every Friday.");
			await note.blur();
			await page.waitForTimeout(2500);
			await page.reload();
			await settle(page);
			await page.mouse.move(pointer.x, pointer.y);
			await rec.start();
			await pause(page, 900);
			await probe(page, "quote-draft");
			await clickOn(page, page.getByRole("button", { name: "Send", exact: true }), 800);
			await settle(page);
			await probe(page, "send-dialog");
			await pause(page, 500);
			await clickOn(page, page.getByRole("button", { name: "Send quote" }), 800);
			await page.getByText("Sent", { exact: true }).first().waitFor({ timeout: 20_000 });
			await settle(page);
			await probe(page, "sent");
			await pause(page, 1600);
			await rec.stop("quote");
		}

		// The accepted quote is a recurring job, and its Fridays are already booked.
		if (TAKE === "booked") {
			await page.goto("/quotes");
			await settle(page);
			await page.getByRole("link", { name: "Q-0001" }).click();
			await settle(page);
			await page.mouse.move(pointer.x, pointer.y);
			await rec.start();
			await pause(page, 1200);
			await probe(page, "accepted");
			await clickOn(page, page.getByRole("link", { name: "Recurring jobs", exact: true }), 900);
			await settle(page);
			await probe(page, "recurring-list");
			await pause(page, 500);
			await clickOn(page, page.getByText("Harbour View Ltd", { exact: true }).filter({ visible: true }).first(), 800);
			await settle(page);
			await probe(page, "recurring");
			await pause(page, 2600);
			await rec.stop("booked");
		}

		// Two weeks on, the Friday clean nobody is on yet goes to Ana, dragged onto her row.
		if (TAKE === "schedule") {
			await begin(page, rec, "/schedule");
			for (const n of [0, 1]) {
				await clickOn(page, page.getByRole("button", { name: "Next week" }), n ? 400 : 800);
				await settle(page);
				await pause(page, 350);
			}
			await probe(page, "week");
			const card = page.getByRole("button", { name: new RegExp(process.env.JOB ?? "JOB-0077") }).filter({ visible: true }).first();
			const from = await centre(card);
			const ana = await centre(page.getByText("Ana Field", { exact: true }).filter({ visible: true }).first());
			await glide(page, from.x, from.y, 800);
			await pause(page, 250);
			await press(page);
			await glide(page, from.x + 6, from.y + 6, 120);
			await glide(page, from.x, ana.y, 1000);
			await pause(page, 200);
			await release(page);
			await settle(page);
			await probe(page, "dropped");
			await pause(page, 2000);
			await rec.stop("schedule");
		}

		// Ana's finished job at Harbour View: the extra she added confirmed, the job checked and approved.
		if (TAKE === "review") {
			await page.goto("/");
			await settle(page);
			const hide = page.getByRole("button", { name: "Hide setup" });
			if (await hide.isVisible()) {
				await hide.click();
				await settle(page);
			}
			await page.goto("/jobs/requests");
			await page.goto("/");
			await settle(page);
			await page.mouse.move(pointer.x, pointer.y);
			await rec.start();
			await pause(page, 500);
			await clickOn(page, page.getByRole("link", { name: /to approve/ }).first(), 700);
			await settle(page);
			await clickOn(page, page.getByText("JOB-0003", { exact: true }).filter({ visible: true }).first(), 650);
			await settle(page);
			await probe(page, "job-0003");
			await clickOn(page, page.getByRole("button", { name: "Confirm" }).first(), 750);
			await settle(page);
			await clickOn(page, page.getByRole("link", { name: "Review", exact: true }).or(page.getByRole("button", { name: "Review", exact: true })).first(), 750);
			await settle(page);
			await probe(page, "review-page");
			await pause(page, 900);
			await clickOn(page, page.getByRole("button", { name: "Approve", exact: true }).first(), 900);
			await settle(page);
			await probe(page, "approved");
			await pause(page, 1400);
			await rec.stop("review");
		}

		// The approved job and its extra on one GST invoice, drafted when the job was approved, issued, and pushed to Xero with its Pay now link.
		if (TAKE === "invoice") {
			// Approving drafted the invoice already (customers billed per job).
			await begin(page, rec, "/invoices");
			await probe(page, "invoices");
			await clickOn(page, page.getByText("NZ$224.25").filter({ visible: true }).first(), 900);
			await settle(page);
			await probe(page, "draft");
			await clickOn(page, page.getByRole("button", { name: "Issue invoice" }).first(), 900);
			await settle(page);
			const dialog = page.getByRole("dialog");
			if (await dialog.isVisible()) {
				await probe(page, "issue-dialog");
				await clickOn(page, dialog.getByRole("button").filter({ hasText: /Issue|Send/ }).last(), 900);
				await settle(page);
			}
			await probe(page, "issued");
			await pause(page, 2400);
			await rec.stop("invoice");
		}

		// A minute later: Xero has the invoice, its Pay now link is on it, and the email has gone with the link.
		if (TAKE === "inxero") {
			await begin(page, rec, "/invoices");
			await probe(page, "invoices-after");
			await clickOn(page, page.getByText(process.env.INVOICE as string, { exact: true }).filter({ visible: true }).first(), 900);
			await settle(page);
			await probe(page, "in-xero");
			await pause(page, 2600);
			await rec.stop("inxero");
		}

		// Paid in Xero, and CleanOps shows it.
		if (TAKE === "paid") {
			await begin(page, rec, "/invoices");
			await probe(page, "invoices");
			await clickOn(page, page.getByText(process.env.INVOICE as string, { exact: true }).filter({ visible: true }).first(), 900);
			await settle(page);
			await probe(page, "paid");
			await pause(page, 2200);
			await rec.stop("paid");
		}

		// The last week's approved hours, checked and sent to Xero Payroll as timesheets.
		if (TAKE === "payroll") {
			await begin(page, rec, "/hours?tab=exports");
			const selects = page.locator("select:visible");
			await clickOn(page, selects.nth(0), 700);
			await selects.nth(0).selectOption({ label: "Weekly (from Xero)" });
			await pause(page, 300);
			const periods = await selects.nth(1).locator("option").allTextContents();
			await clickOn(page, selects.nth(1), 600);
			await selects.nth(1).selectOption({ label: periods.filter((t) => !/not ended/.test(t)).pop() as string });
			await pause(page, 300);
			await clickOn(page, selects.nth(2), 600);
			await selects.nth(2).selectOption({ label: "Xero timesheets" });
			await pause(page, 300);
			await clickOn(page, page.getByRole("button", { name: "Check export" }), 700);
			await settle(page);
			await probe(page, "checked");
			await pause(page, 1200);
			await clickOn(page, page.getByRole("button", { name: "Export to Xero" }), 800);
			await settle(page);
			const dialog = page.getByRole("dialog");
			if (await dialog.isVisible()) {
				await probe(page, "export-dialog");
				await clickOn(page, dialog.getByRole("button").filter({ hasText: /Export|Send/ }).last(), 800);
			}
			await page.getByText(/Pushed|Sent to Xero|In Xero/).first().waitFor({ timeout: 60_000 }).catch(() => {});
			await settle(page);
			await probe(page, "exported");
			await pause(page, 1800);
			await rec.stop("payroll");
		}

		// Customers billed per period: one invoice for each week, fortnight or month.
		if (TAKE === "billing") {
			await begin(page, rec, "/billing-periods");
			await clickOn(page, page.getByText("All", { exact: true }).filter({ visible: true }).first(), 700);
			await settle(page);
			await pause(page, 500);
			await glide(page, ...(Object.values(await centre(page.getByText("Invoiced", { exact: true }).filter({ visible: true }).last())) as [number, number]), 900);
			await probe(page, "billing");
			await pause(page, 1600);
			await rec.stop("billing");
		}

		// What each job made, from its approved labour.
		if (TAKE === "profit") {
			await begin(page, rec, "/reports");
			await clickOn(page, page.getByText("Labour and profit", { exact: true }).filter({ visible: true }).first(), 800);
			await settle(page);
			await pause(page, 800);
			await glide(page, 760, 600, 900);
			await probe(page, "profit");
			await pause(page, 1400);
			await rec.stop("profit");
		}

		// Vans and gear, and what is due on them.
		if (TAKE === "assets") {
			await begin(page, rec, "/assets");
			await glide(page, ...(Object.values(await centre(page.getByText("Overdue", { exact: true }).filter({ visible: true }).first())) as [number, number]), 800);
			await pause(page, 600);
			await glide(page, ...(Object.values(await centre(page.getByText("Van 1", { exact: true }).filter({ visible: true }).last())) as [number, number]), 900);
			await probe(page, "assets");
			await pause(page, 1400);
			await rec.stop("assets");
		}

		// Who is on duty and where they were last seen. Before filming: someone on duty with a fresh position.
		if (TAKE === "map") {
			await page.goto("/map");
			await settle(page);
			await page.waitForTimeout(5000);
			await page.mouse.move(pointer.x, pointer.y);
			await rec.start();
			await pause(page, 700);
			await glide(page, ...(Object.values(await centre(page.getByText("Ana Field", { exact: true }).filter({ visible: true }).first())) as [number, number]), 800);
			await pause(page, 600);
			await glide(page, ...(Object.values(await centre(page.locator(".maplibregl-marker").first())) as [number, number]), 1000);
			await pause(page, 600);
			await probe(page, "map");
			await pause(page, 1400);
			await rec.stop("map");
		}

		// Public holidays on the schedule: Christmas week.
		if (TAKE === "holidays") {
			await page.goto("/schedule");
			await settle(page);
			for (let n = 0; n < Number(process.env.WEEKS ?? 3); n++) {
				await page.getByRole("button", { name: "Next week" }).click();
				await settle(page);
			}
			await page.mouse.move(pointer.x, pointer.y);
			await rec.start();
			await pause(page, 700);
			await glide(page, ...(Object.values(await centre(page.getByText(/^Fri 25/).filter({ visible: true }).first())) as [number, number]), 900);
			await pause(page, 700);
			await probe(page, "holidays");
			await pause(page, 1400);
			await rec.stop("holidays");
		}

		// The complaint from the customer's portal, taken on and fixed with rework.
		if (TAKE === "rework") {
			await page.goto("/issues");
			await settle(page);
			await page.getByText(process.env.ISSUE ?? "SI-0001", { exact: true }).filter({ visible: true }).first().click();
			await settle(page);
			await page.mouse.move(pointer.x, pointer.y);
			await rec.start();
			await pause(page, 900);
			await probe(page, "issue");
			await clickOn(page, page.getByRole("button", { name: "Take it on" }), 800);
			await settle(page);
			await probe(page, "taken");
			await clickOn(page, page.getByRole("button", { name: /Schedule rework/ }).first(), 800);
			await settle(page);
			await probe(page, "rework-dialog");
			const dialog = page.getByRole("dialog");
			if (await dialog.isVisible()) {
				await clickOn(page, dialog.getByRole("button").filter({ hasText: /Schedule|Create|Book/ }).last(), 900);
				await settle(page);
			}
			await probe(page, "rework-booked");
			await pause(page, 2000);
			await rec.stop("rework");
		}
	});
});

test.describe("phone", () => {
	test.skip(!["accept", "email", "online", "portal"].includes(TAKE));
	test.use({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });

	test("take", async ({ page }) => {
		test.setTimeout(180_000);
		mkdirSync(`${out}/probe`, { recursive: true });
		const rec = new Recorder(await page.context().newCDPSession(page));
		pointer = { x: 330, y: 760 };

		// The customer opens the quote from the email on their phone and accepts it: no login.
		if (TAKE === "accept") {
			await page.goto(process.env.QUOTE_LINK as string);
			await settle(page);
			await rec.start();
			await pause(page, 1300);
			await scrollTo(page, 260, 1100);
			await pause(page, 700);
			await probe(page, "quote");
			await clickOn(page, page.getByRole("button", { name: "Accept quote" }).last(), 500);
			await settle(page);
			await probe(page, "accepted");
			await pause(page, 1800);
			await rec.stop("accept");
		}

		// The invoice email as the customer opens it: the email itself (EMAIL, rendered by the backend's own template) under a
		// plain message header, then Pay now.
		if (TAKE === "email") {
			const body = readFileSync(process.env.EMAIL as string, "utf8");
			writeFileSync(`${out}/mail.html`, `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>
				body{margin:0;font:15px/1.35 -apple-system,system-ui,sans-serif;color:#111;background:#fff}
				.bar{display:flex;justify-content:space-between;padding:12px 16px;color:#0a7a8f;font-size:16px}
				.head{padding:4px 16px 12px;border-bottom:1px solid #e5e7eb}.subj{font-size:19px;font-weight:600;margin:0 0 12px}
				.from{display:flex;gap:10px;align-items:center}.av{width:38px;height:38px;border-radius:50%;background:#0e7490;color:#fff;display:grid;place-items:center;font-weight:600;font-size:14px}
				.who b{display:block}.who span,.time{color:#6b7280;font-size:13px}.time{margin-left:auto}
				.att{display:inline-flex;gap:8px;align-items:center;margin-top:12px;padding:8px 12px;border:1px solid #e5e7eb;border-radius:10px;font-size:13px}
				.att i{font-style:normal;background:#dc2626;color:#fff;border-radius:4px;padding:2px 5px;font-size:10px;font-weight:700}
				iframe{border:0;width:100%;display:block}</style>
				<div class="bar"><span>‹ Inbox</span><span></span></div>
				<div class="head"><p class="subj">${process.env.SUBJECT}</p>
				<div class="from"><div class="av">SC</div><div class="who"><b>Sparkle Cleaning</b><span>to Aroha, Sam</span></div><span class="time">10:12</span></div>
				<div class="att"><i>PDF</i>${process.env.INVOICE}.pdf</div></div>
				<iframe id="mail"></iframe>`);
			// Opened as a page of its own (not setContent), so the phone's viewport applies as on any site.
			await page.goto(`file://${out}/mail.html`);
			await page.locator("#mail").evaluate((f: HTMLIFrameElement, html) => new Promise<void>((done) => { f.onload = () => { f.style.height = `${f.contentDocument?.documentElement.scrollHeight}px`; done(); }; f.srcdoc = html; }), body);
			await page.waitForTimeout(800);
			await rec.start();
			await pause(page, 1600);
			await probe(page, "email");
			await scrollTo(page, 120, 900);
			await pause(page, 600);
			await clickOn(page, page.frameLocator("#mail").getByText("Pay now", { exact: true }), 600);
			await pause(page, 500);
			await rec.stop("email");
		}

		// The customer's portal, from their link: they report a problem with a visit.
		if (TAKE === "portal") {
			await page.goto(process.env.PORTAL as string);
			await settle(page);
			await rec.start();
			await pause(page, 1400);
			await probe(page, "portal");
			await clickOn(page, page.getByText("Issues", { exact: false }).filter({ visible: true }).first(), 600);
			await settle(page);
			await pause(page, 500);
			await clickOn(page, page.getByRole("button", { name: "Report a problem" }), 600);
			await settle(page);
			await pause(page, 400);
			await page.locator("select:visible").first().selectOption({ index: 1 });
			await pause(page, 500);
			await clickOn(page, page.locator("textarea:visible").first(), 500);
			await page.keyboard.type("The bins in the lobby weren’t emptied on Thursday.", { delay: 45 });
			await pause(page, 500);
			await probe(page, "report");
			await clickOn(page, page.getByRole("button", { name: "Send" }), 600);
			await settle(page);
			await probe(page, "sent");
			await pause(page, 1800);
			await rec.stop("portal");
		}

		// The Pay now link: Xero's own page for the invoice, as the customer sees it.
		if (TAKE === "online") {
			await page.goto(process.env.ONLINE_INVOICE as string);
			await settle(page);
			await page.waitForTimeout(1500);
			await rec.start();
			await pause(page, 1500);
			await probe(page, "online-top");
			await clickOn(page, page.getByText("View invoice details").first(), 600);
			await pause(page, 900);
			// Down to the totals, then on until the card form is in view.
			const top = async (text: string) => page.getByText(text, { exact: true }).first().evaluate((e) => e.getBoundingClientRect().top + scrollY);
			await scrollTo(page, Math.max(0, (await top("Amount due")) - 520), 1500);
			await pause(page, 1300);
			// The card form is Stripe's own frame, below the invoice.
			const end = await page.evaluate(() => (document.scrollingElement as HTMLElement).scrollHeight - innerHeight);
			await scrollTo(page, Math.min(end, (await top("Amount due")) + 40), 1300);
			await pause(page, 1600);
			await probe(page, "online-details");
			await rec.stop("online");
		}
	});
});
