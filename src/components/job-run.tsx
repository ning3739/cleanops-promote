import { Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import { job } from "#/content/film";
import { photos } from "#/content/photos";

// One job in five colours (DESIGN.md, "The run"): quote, roster, on site, review, paid, each a column in its own
// ink with one piece of the product standing at its foot. The run is played by hand: each piece has the one thing
// its person does (the customer accepts, the cleaner confirms and finishes, the office approves, the customer
// pays), and doing it hands the job to the next column. `done` is how many steps are behind us; the piece at that
// index is the one whose move it is. The job is the demo company's (content/film.ts); the photographs set the
// scene and are not a customer's.
const shots = [photos.hallwayMop, photos.upholstery, photos.kitchenBroom];
const magnet = { background: "var(--avatar-7-surface)" };
// The job's price (content/film.ts) with its 15% GST taken apart, as the quote and the invoice show it.
const total = Number.parseFloat(job.invoice.slice(3));
const nzd = (n: number) => `NZ$${n.toFixed(2)}`;
const money = {
	net: nzd(total / 1.15),
	gst: nzd(total - total / 1.15),
	total: nzd(total),
};
const checklist = [
	"Desks and handles wiped",
	"Floors mopped",
	"Kitchen bench and sink",
	"Toilets sanitised",
];
const steps = ["Quote", "Roster", "On site", "Review", "Paid"];

type Phase = "next" | "now" | "done";
type Tag = readonly [tone: string, label: string];

// The foot of a piece: its move while it is this piece's turn, otherwise where it stands.
function Foot({
	phase,
	note,
	action,
	onAct,
}: {
	phase: Phase;
	note: string;
	action: string;
	onAct: () => void;
}) {
	return (
		<p className="run-foot">
			<span>{note}</span>
			{phase === "now" && (
				<button type="button" className="btn btn-primary" onClick={onAct}>
					{action}
				</button>
			)}
			{phase === "done" && (
				<span className="run-done">
					<Check aria-hidden="true" />
					Done
				</span>
			)}
		</p>
	);
}

export function JobRun() {
	const [done, setDone] = useState(0);
	const phase = (index: number): Phase =>
		index < done ? "done" : index === done ? "now" : "next";
	const next = () => setDone((n) => n + 1);
	const tag = (index: number, tags: Record<Phase, Tag>) => {
		const [tone, label] = tags[phase(index)];
		return <span className={`tag ${tone}`}>{label}</span>;
	};
	const site = phase(2);
	const ticked = site === "done" ? 4 : site === "now" ? 3 : 0;

	return (
		<>
			<ol className="run" aria-label="One job, from quote to paid, to try">
				<li className="run-col" data-step="quote">
					<h2>Quote</h2>
					<p>Accepted from a link.</p>
					<div className="run-card" data-phase={phase(0)}>
						<p className="run-row">
							<b>Quote for {job.customer}</b>
							{tag(0, {
								next: ["tag-neutral", "Draft"],
								now: ["tag-warn", "Sent"],
								done: ["tag-ok", "Accepted"],
							})}
						</p>
						<span>Every week, Tuesdays 11:00–13:00</span>
						<dl className="run-lines">
							<div>
								<dt>Office clean, weekly</dt>
								<dd>{money.net}</dd>
							</div>
							<div>
								<dt>GST 15%</dt>
								<dd>{money.gst}</dd>
							</div>
							<div data-total>
								<dt>Total</dt>
								<dd>{money.total}</dd>
							</div>
						</dl>
						<Foot
							phase={phase(0)}
							note="The customer"
							action="Accept"
							onAct={next}
						/>
					</div>
				</li>

				<li className="run-col" data-step="roster">
					<h2>Roster</h2>
					<p>The cleaner confirms.</p>
					<div className="run-card" data-phase={phase(1)}>
						<p className="run-row">
							<span className="run-who">
								<span className="magnet" style={magnet} aria-hidden="true">
									AF
								</span>
								<b>{job.who}</b>
							</span>
							<span>Tue 8 Dec</span>
						</p>
						<ul className="run-slots">
							<li>
								<span>07:00–09:00</span>
								Harbour View
							</li>
							<li data-this>
								<span>11:00–13:00</span>
								{job.customer}
								{tag(1, {
									next: ["tag-neutral", "Not booked"],
									now: ["tag-warn", "Waiting"],
									done: ["tag-ok", "Confirmed"],
								})}
							</li>
							<li>
								<span>14:00–16:00</span>
								Miller Property
							</li>
						</ul>
						<Foot
							phase={phase(1)}
							note="The cleaner"
							action="Confirm"
							onAct={next}
						/>
					</div>
				</li>

				<li className="run-col" data-step="site">
					<h2>On site</h2>
					<p>Checklist, photos and hours, in the app.</p>
					<div className="run-card" data-phase={site}>
						<p className="run-row">
							<b>{job.customer}</b>
							{tag(2, {
								next: ["tag-neutral", "Not started"],
								now: ["tag-brand", "In progress"],
								done: ["tag-ok", "Finished"],
							})}
						</p>
						<p className="run-row">
							<strong className="run-figure">
								{site === "done"
									? job.onSite
									: site === "now"
										? "1h 12m"
										: "0h 00m"}
							</strong>
							<span>
								{site === "done"
									? `${job.checklist} · ${job.photos} photos`
									: site === "now"
										? "9 of 15 · 4 photos"
										: "0 of 15 · 0 photos"}
							</span>
						</p>
						<ul className="run-list">
							{checklist.map((item, index) => (
								<li key={item}>
									<span className="check" aria-hidden="true">
										{index < ticked && <Check />}
									</span>
									{item}
								</li>
							))}
						</ul>
						<Foot
							phase={site}
							note="The cleaner"
							action="Finish job"
							onAct={next}
						/>
					</div>
				</li>

				<li className="run-col" data-step="review">
					<h2>Review</h2>
					<p>See the clean before you bill it.</p>
					<div className="run-card" data-phase={phase(3)}>
						<p className="run-row">
							<b>{job.number}</b>
							{tag(3, {
								next: ["tag-neutral", "Not finished"],
								now: ["tag-warn", "To review"],
								done: ["tag-ok", "Approved"],
							})}
						</p>
						<div className="run-photos">
							{shots.map((shot) => (
								<img
									key={shot.src}
									src={shot.src}
									alt={shot.alt}
									width={shot.width}
									height={shot.height}
									decoding="async"
								/>
							))}
						</div>
						<span>
							{phase(3) === "next"
								? "Photos, checklist and hours arrive here"
								: `${job.checklist} · ${job.photos} photos · ${job.onSite}`}
						</span>
						<Foot
							phase={phase(3)}
							note="The office"
							action="Approve"
							onAct={next}
						/>
					</div>
				</li>

				<li className="run-col" data-step="paid">
					<h2>Paid</h2>
					<p>GST invoice through Xero.</p>
					<div className="run-card" data-phase={phase(4)}>
						<p className="run-row">
							<b>Invoice to {job.customer}</b>
							{tag(4, {
								next: ["tag-neutral", "Not sent"],
								now: ["tag-warn", "Sent to Xero"],
								done: ["tag-ok", "Paid"],
							})}
						</p>
						<span>
							{job.number} · {job.when}
						</span>
						<dl className="run-lines">
							<div>
								<dt>Office clean, {job.onSite}</dt>
								<dd>{money.net}</dd>
							</div>
							<div>
								<dt>GST 15%</dt>
								<dd>{money.gst}</dd>
							</div>
							<div data-total>
								<dt>Total</dt>
								<dd>{money.total}</dd>
							</div>
						</dl>
						{done > 4 ? (
							<p className="run-foot">
								<span className="run-done">
									<Check aria-hidden="true" />
									Paid
								</span>
								<button
									type="button"
									className="btn btn-ghost"
									onClick={() => setDone(0)}
								>
									<RotateCcw aria-hidden="true" width={16} height={16} />
									Again
								</button>
							</p>
						) : (
							<Foot
								phase={phase(4)}
								note="The customer"
								action="Pay now"
								onAct={next}
							/>
						)}
					</div>
				</li>
			</ol>
			<output className="sr-only">
				{done > 4
					? "The job is paid."
					: `Step ${done + 1} of 5: ${steps[done]}.`}
			</output>
		</>
	);
}
