import { Hand, Pause, Play, RotateCcw } from "lucide-react";
import {
	type KeyboardEvent,
	type PointerEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";

// This week's roster for the demo company (Sparkle Cleaning), drawn the way the office app draws it (the home page's
// hero), and the strip of the six edges a job tile can have, in the order a job goes through them (under Scheduling
// on /product).
//
// The roster is the product's main gesture, to try: a job that has not started can be moved onto another person or
// day. It is dragged with a mouse, tapped and then placed on a touch screen (a drag there would stop the page
// scrolling), and moved with the arrow keys from the keyboard. What happens next is what the product does: the job
// waits for that cleaner, and a moment later they have confirmed it in the app. Jobs that have started, or are done,
// stay where they are, and nothing can be moved into a day that has passed. A drawing of the schedule, not a capture:
// the captures are further down the page.
//
// The strip plays one job, Kauri Dental on Tuesday at 11:00, through its states while it is on screen; the button
// pauses it, choosing a step stops it, and it stands still (in progress) for visitors who asked for reduced motion.

type Edge = "nobody" | "wait" | "confirmed" | "run" | "review" | "done";

const stages: { edge: Edge; name: string; text: string }[] = [
	{
		edge: "nobody",
		name: "Nobody going",
		text: "The office sees it before the customer does.",
	},
	{ edge: "wait", name: "Waiting to confirm", text: "Ana has it in the app." },
	{
		edge: "confirmed",
		name: "Confirmed",
		text: "It is in her next two weeks.",
	},
	{ edge: "run", name: "In progress", text: "Started on site." },
	{ edge: "review", name: "To review", text: "Checklist, photos and hours." },
	{ edge: "done", name: "Approved", text: "Ready to invoice through Xero." },
];
const IN_PROGRESS = 3;

const legend: { edge: Edge; label: string }[] = [
	{ edge: "confirmed", label: "Confirmed" },
	{ edge: "wait", label: "Waiting to confirm" },
	{ edge: "run", label: "In progress" },
	{ edge: "review", label: "To review" },
	{ edge: "done", label: "Approved" },
	{ edge: "nobody", label: "Nobody going" },
];

const days = ["Mon 7", "Tue 8 · today", "Wed 9"];
const TODAY = 1;

type Job = { time: string; name: string; edge: Edge };
const job = (time: string, name: string, edge: Edge): Job => ({
	time,
	name,
	edge,
});
// The job the strip follows.
const kauri = { time: "11:00–13:00", name: "Kauri Dental" };

const people: {
	initials: string;
	name: string;
	note?: string;
	magnet?: string;
	days: Job[][];
}[] = [
	{
		initials: "?",
		name: "Unassigned",
		days: [[], [job("15:00–17:00", "Aroha Williams", "nobody")], []],
	},
	{
		initials: "AF",
		name: "Ana Field",
		magnet: "var(--avatar-7-surface)",
		days: [
			[
				job("07:00–09:00", "Harbour View", "done"),
				job("13:00–15:00", "Harbour View Ltd", "review"),
			],
			[
				job("07:00–09:00", "Harbour View", "done"),
				job("11:00–13:00", "Kauri Dental", "run"),
				job("14:00–16:00", "Miller Property Management", "confirmed"),
			],
			[
				job("07:00–09:00", "Harbour View", "confirmed"),
				job("14:00–16:00", "Miller Property Management", "confirmed"),
			],
		],
	},
	{
		initials: "BK",
		name: "Ben Kora",
		magnet: "var(--avatar-1-surface)",
		days: [
			[job("07:00–10:00", "North Shore Offices", "done")],
			[
				job("07:00–10:00", "North Shore Offices", "done"),
				job("13:00–15:00", "Harbour View Warehouse", "wait"),
			],
			[
				job("07:00–10:00", "North Shore Offices", "confirmed"),
				job("13:00–15:00", "Harbour View Warehouse", "wait"),
			],
		],
	},
	{
		initials: "MC",
		name: "Mia Chen",
		note: "contractor",
		magnet: "var(--avatar-2-surface)",
		days: [
			[],
			[
				job("09:00–11:00", "Miller Property Management", "run"),
				job("13:00–14:00", "Ponsonby Apartments", "wait"),
			],
			[],
		],
	},
];

export type JobEdge = {
	stage: number;
	playing: boolean;
	canPlay: boolean;
	choose: (stage: number) => void;
	toggle: () => void;
	strip: RefObject<HTMLElement | null>;
};

// The state the strip plays from.
export function useJobEdge(): JobEdge {
	const [stage, setStage] = useState(IN_PROGRESS);
	const [canPlay, setCanPlay] = useState(false);
	const [stopped, setStopped] = useState(false);
	const [inView, setInView] = useState(false);
	const strip = useRef<HTMLElement>(null);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setCanPlay(true);
		const el = strip.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => setInView(entry.isIntersecting),
			{ threshold: 0.3 },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	const playing = canPlay && !stopped;
	useEffect(() => {
		if (!playing || !inView) return;
		// Each state holds long enough to read its line; the approved job rests a little longer before the next one.
		const hold = stage === stages.length - 1 ? 3400 : 2300;
		const timer = window.setTimeout(
			() => setStage((stage + 1) % stages.length),
			hold,
		);
		return () => window.clearTimeout(timer);
	}, [playing, inView, stage]);

	return {
		stage,
		playing,
		canPlay,
		choose: (next) => {
			setStopped(true);
			setStage(next);
		},
		toggle: () => setStopped(!stopped),
		strip,
	};
}

// A job on the board: whose row and which day it is in.
type Placed = Job & { id: string; person: number; day: number };

const start: Placed[] = people.flatMap((person, row) =>
	person.days.flatMap((jobs, day) =>
		jobs.map((item) => ({
			...item,
			id: `${row}-${day}-${item.time}`,
			person: row,
			day,
		})),
	),
);
const UNASSIGNED = 0;
const edgeName = (edge: Edge) =>
	legend.find((item) => item.edge === edge)?.label ?? "";
const first = (row: number) => people[row].name.split(" ")[0];
const dayName = (day: number) => days[day].split(" ·")[0];
// Only work that has not started moves, and only into today or later.
const movable = (item: Placed) =>
	item.day >= TODAY &&
	(item.edge === "nobody" || item.edge === "wait" || item.edge === "confirmed");
// How long the cleaner takes to answer in the app.
const ANSWER = 1800;

export function Roster() {
	const [jobs, setJobs] = useState(start);
	const [picked, setPicked] = useState<string | null>(null);
	const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(
		null,
	);
	const [over, setOver] = useState<string | null>(null);
	const [said, setSaid] = useState<string | null>(null);
	const press = useRef<{
		id: string;
		x: number;
		y: number;
		moved: boolean;
	} | null>(null);
	const dragged = useRef(false);
	const refocus = useRef<string | null>(null);
	const tiles = useRef(new Map<string, HTMLButtonElement>());
	const answers = useRef(new Map<string, number>());

	useEffect(() => {
		const timers = answers.current;
		return () => {
			for (const timer of timers.values()) window.clearTimeout(timer);
		};
	}, []);

	// A tile moved with the keyboard is a new element in another cell: give it the focus back.
	// biome-ignore lint/correctness/useExhaustiveDependencies: runs after every move, which is when jobs change.
	useEffect(() => {
		if (!refocus.current) return;
		tiles.current.get(refocus.current)?.focus();
		refocus.current = null;
	}, [jobs]);

	function move(id: string, person: number, day: number) {
		const item = jobs.find((entry) => entry.id === id);
		if (!item || day < TODAY || (item.person === person && item.day === day))
			return;
		window.clearTimeout(answers.current.get(id));
		const edge: Edge = person === UNASSIGNED ? "nobody" : "wait";
		setJobs((list) =>
			list.map((entry) =>
				entry.id === id ? { ...entry, person, day, edge } : entry,
			),
		);
		setPicked(null);
		if (person === UNASSIGNED) {
			setSaid(`${item.name} has nobody going.`);
			return;
		}
		const who = first(person);
		setSaid(`${item.name} is with ${who}. Waiting for ${who} to confirm.`);
		answers.current.set(
			id,
			window.setTimeout(() => {
				setJobs((list) =>
					list.map((entry) =>
						entry.id === id && entry.person === person && entry.edge === "wait"
							? { ...entry, edge: "confirmed" }
							: entry,
					),
				);
				setSaid(`${who} confirmed ${item.name} in the app.`);
			}, ANSWER),
		);
	}

	function reset() {
		for (const timer of answers.current.values()) window.clearTimeout(timer);
		answers.current.clear();
		setJobs(start);
		setPicked(null);
		setSaid(null);
	}

	const cellAt = (x: number, y: number) => {
		for (const el of document.elementsFromPoint(x, y)) {
			const cell = (el as HTMLElement).dataset?.cell;
			if (cell) return cell;
		}
		return null;
	};
	const place = (id: string, cell: string | null) => {
		if (!cell) return;
		const [person, day] = cell.split("-").map(Number);
		move(id, person, day);
	};

	// A mouse or a pen drags; a finger taps (see the tile's click), so the page still scrolls under it.
	function onPointerDown(event: PointerEvent<HTMLButtonElement>, id: string) {
		if (event.pointerType === "touch" || event.button !== 0) return;
		press.current = { id, x: event.clientX, y: event.clientY, moved: false };
		event.currentTarget.setPointerCapture(event.pointerId);
	}
	function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
		const from = press.current;
		if (!from) return;
		const x = event.clientX - from.x;
		const y = event.clientY - from.y;
		if (!from.moved && Math.hypot(x, y) < 5) return;
		from.moved = true;
		setDrag({ id: from.id, x, y });
		setOver(cellAt(event.clientX, event.clientY));
	}
	function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
		const from = press.current;
		press.current = null;
		if (!from?.moved) return;
		// The click that follows a drag is not a tap.
		dragged.current = true;
		setDrag(null);
		setOver(null);
		place(from.id, cellAt(event.clientX, event.clientY));
	}
	function onPointerCancel() {
		press.current = null;
		setDrag(null);
		setOver(null);
	}
	function onKeyDown(event: KeyboardEvent, item: Placed) {
		if (event.key === "Escape") return setPicked(null);
		const step = {
			ArrowUp: [-1, 0],
			ArrowDown: [1, 0],
			ArrowLeft: [0, -1],
			ArrowRight: [0, 1],
		}[event.key];
		if (!step) return;
		event.preventDefault();
		const person = item.person + step[0];
		const day = item.day + step[1];
		if (
			person < 0 ||
			person >= people.length ||
			day < TODAY ||
			day >= days.length
		)
			return;
		refocus.current = item.id;
		move(item.id, person, day);
	}

	const moving = drag?.id ?? picked;
	return (
		<section
			className="roster"
			aria-label="This week on the board, 7 to 13 December, one row per person. A job that has not started can be moved to another person or day."
			data-fresh={said === null || undefined}
		>
			<div className="roster-head">
				<p>
					This week on the board <span>· 7–13 Dec</span>
				</p>
				<p className="roster-say" aria-live="polite">
					{said ??
						(picked ? (
							"Now choose a day in someone’s row."
						) : (
							<>
								<Hand aria-hidden="true" />
								<span className="say-mouse">
									Try it: drag a job onto a person.
								</span>
								<span className="say-touch">
									Try it: tap a job, then where it goes.
								</span>
							</>
						))}
					{said !== null && (
						<button type="button" className="roster-reset" onClick={reset}>
							<RotateCcw aria-hidden="true" />
							Reset
						</button>
					)}
				</p>
			</div>
			<ul className="legend">
				{legend.map((item) => (
					<li key={item.edge}>
						<i data-edge={item.edge} />
						{item.label}
					</li>
				))}
			</ul>
			<div className="roster-grid">
				<div className="th">People</div>
				{days.map((day, index) => (
					<div
						key={day}
						className="th"
						data-day={index}
						data-today={index === TODAY || undefined}
					>
						{day}
					</div>
				))}
				{people.map((person, row) => {
					const last = row === people.length - 1 ? "last" : "";
					const none = row === UNASSIGNED;
					const count = jobs.filter((item) => item.person === row).length;
					return [
						<div
							key={person.name}
							className={`person ${last}`}
							data-none={none || undefined}
						>
							<span
								className={`magnet ${none ? "magnet-none" : ""}`}
								style={none ? undefined : { background: person.magnet }}
							>
								{person.initials}
							</span>
							<span>
								<b>{person.name}</b>
								<small>
									{count} {count === 1 ? "job" : "jobs"}
									{person.note && ` · ${person.note}`}
								</small>
							</span>
						</div>,
						...days.map((day, index) => {
							const cell = `${row}-${index}`;
							const open = index >= TODAY;
							const here = jobs
								.filter((item) => item.person === row && item.day === index)
								.sort((a, b) => a.time.localeCompare(b.time));
							return (
								// biome-ignore lint/a11y/noStaticElementInteractions: a tapped job is placed by tapping a cell; from the keyboard the tile itself moves with the arrow keys.
								// biome-ignore lint/a11y/useKeyWithClickEvents: as above.
								<div
									key={`${person.name}-${day}`}
									className={last}
									data-day={index}
									data-today={index === TODAY || undefined}
									data-cell={open ? cell : undefined}
									data-open={(open && moving !== null) || undefined}
									data-over={over === cell || undefined}
									onClick={() => picked && open && place(picked, cell)}
								>
									{here.map((item) =>
										movable(item) ? (
											<button
												key={item.id}
												ref={(el) => {
													if (el) tiles.current.set(item.id, el);
													else tiles.current.delete(item.id);
												}}
												type="button"
												className="tile"
												data-edge={item.edge}
												data-picked={picked === item.id || undefined}
												data-dragging={drag?.id === item.id || undefined}
												style={
													drag?.id === item.id
														? { translate: `${drag.x}px ${drag.y}px` }
														: undefined
												}
												aria-label={`${item.name}, ${dayName(item.day)} ${item.time}, ${edgeName(item.edge).toLowerCase()}, ${none ? "nobody going" : `with ${person.name}`}. Arrow keys move it.`}
												aria-pressed={picked === item.id}
												onPointerDown={(event) => onPointerDown(event, item.id)}
												onPointerMove={onPointerMove}
												onPointerUp={onPointerUp}
												onPointerCancel={onPointerCancel}
												onKeyDown={(event) => onKeyDown(event, item)}
												onClick={(event) => {
													event.stopPropagation();
													if (dragged.current) {
														dragged.current = false;
														return;
													}
													setPicked(picked === item.id ? null : item.id);
												}}
											>
												<span className="t">{item.time}</span>
												<b>{item.name}</b>
												{item.edge === "nobody" && <em>Nobody going</em>}
											</button>
										) : (
											<span
												key={item.id}
												className="tile"
												data-edge={item.edge}
											>
												<span className="t">{item.time}</span>
												<b>{item.name}</b>
											</span>
										),
									)}
								</div>
							);
						}),
					];
				})}
			</div>
		</section>
	);
}

export function Edges({ board }: { board: JobEdge }) {
	return (
		<section ref={board.strip} className="edges" aria-labelledby="edges-title">
			<div className="edges-head">
				<h2 id="edges-title">How a job reads on the board.</h2>
				<p>
					Kauri Dental, Tuesday 11:00. Its tile on the board changes as the job
					does.
				</p>
				{board.canPlay && (
					<button
						type="button"
						className="edges-toggle"
						onClick={board.toggle}
						aria-label={
							board.playing ? "Pause the job’s steps" : "Play the job’s steps"
						}
					>
						{board.playing ? (
							<Pause aria-hidden="true" />
						) : (
							<Play aria-hidden="true" />
						)}
						{board.playing ? "Pause" : "Play"}
					</button>
				)}
			</div>
			{stages.map((item, index) => (
				<button
					key={item.edge}
					type="button"
					className="edge"
					aria-current={index === board.stage ? "step" : undefined}
					onClick={() => board.choose(index)}
				>
					<span className="n" aria-hidden="true">
						{String(index + 1).padStart(2, "0")}
					</span>
					<span className="tile" data-edge={item.edge} aria-hidden="true">
						<span className="t">{kauri.time}</span>
						<b>{kauri.name}</b>
					</span>
					<strong>{item.name}</strong>
					<span className="d">{item.text}</span>
				</button>
			))}
		</section>
	);
}
