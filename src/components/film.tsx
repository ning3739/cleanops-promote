import { Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { type FootageId, footage, type JobState, job } from "#/content/film";

// One Take (DESIGN.md): a story page is one film. Behind everything, real footage of the work stays pinned to the
// window and dissolves from scene to scene; in front of it stand the product's real screens; in front of those, the
// words. One line runs down the page and is drawn as the page scrolls: it is the job, in the colour of the job's
// state. It only ever travels downwards. It starts in the margin beside the words, crosses the footage once in one
// long curve, and from there threads behind each screen in turn, so the three depths hang on one thread.
//
// Everything here follows scroll position: no scroll is taken over, and nothing is hidden until scripts run. What is
// drawn follows the scroll with a short ease, so a wheel's steps arrive as one movement. Visitors who ask for reduced
// motion (or to save data) get the posters, the whole line drawn, and the same states; the footage also has a pause
// button.
//
// Where the window is one column wide (under 900px) the words would stand on the footage from edge to edge, so the
// footage is not behind them at all: the ground is plain, each scene opens on its own picture (a still frame, whole,
// above its words), and nothing plays or is downloaded to play.

const clamp = (value: number) => Math.min(1, Math.max(0, value));
// Where in the window the line's tip sits: 60% of the way down.
const MARK = 0.6;
// How long what is drawn takes to catch the scroll up (the time constant of the ease, in ms).
const EASE_MS = 130;
// How far a screen moves against the words over its pass through the window, in px.
const DRIFT = 72;
const SVG_NS = "http://www.w3.org/2000/svg";
// The window that has footage behind the words; under it, each scene has its picture above them.
const WIDE = "(min-width: 900px)";
const NARROW = "(max-width: 899px)";
// What a picture's source is where the picture is not shown: one transparent pixel, so nothing is downloaded.
const NOTHING =
	"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

const inks: Record<string, string> = {
	run: "var(--film-blue)",
	review: "var(--film-red)",
	paid: "var(--film-green)",
};
const inkOf = (state: string | undefined) =>
	inks[state ?? ""] ?? "var(--film-ink)";

function useFilm(paused: boolean, moves: boolean) {
	const root = useRef<HTMLDivElement>(null);
	const pausedRef = useRef(paused);
	pausedRef.current = paused;
	const sync = useRef<() => void>(() => {});

	useEffect(() => {
		const film = root.current;
		if (!film) return;
		const still = window.matchMedia("(prefers-reduced-motion: reduce)");
		const wide = window.matchMedia(WIDE);
		const scenes = [...film.querySelectorAll<HTMLElement>("[data-scene]")];
		const plates = [...film.querySelectorAll<HTMLElement>(".plate")];
		const gated = [...film.querySelectorAll<HTMLElement>("[data-from]")];
		const backdrop = film.querySelector<HTMLElement>(".backdrop");
		const track = film.querySelector<HTMLElement>(".film-track");
		const svg = film.querySelector<SVGSVGElement>(".thread");
		const route = film.querySelector<SVGPathElement>(".thread-route");
		const line = film.querySelector<SVGPathElement>(".thread-line");
		const tip = film.querySelector<SVGRectElement>(".thread-tip");
		const ramp = film.querySelector<SVGLinearGradientElement>(".thread-ramp");
		let frame = 0;
		let step = -1;
		let status = "";
		let inView = true;

		// What layout() measures, so that a frame only does arithmetic: all in px, `top` and the screens' scene tops in
		// the document, the scenes themselves from the film's top.
		let top = 0;
		let filmHeight = 0;
		let height = 0;
		let vh = window.innerHeight;
		let spans: { top: number; height: number }[] = [];
		let screens: { el: HTMLElement; top: number; height: number }[] = [];
		// The line, sampled: for a height down the film, how much of the line is drawn and where its tip is.
		let total = 0;
		let ys = new Float32Array(0);
		let xs = new Float32Array(0);
		let ls = new Float32Array(0);

		const at = (y: number) => {
			const last = ys.length - 1;
			if (last < 1) return { l: 0, x: 0 };
			let lo = 0;
			let hi = last;
			while (hi - lo > 1) {
				const mid = (lo + hi) >> 1;
				if (ys[mid] <= y) lo = mid;
				else hi = mid;
			}
			const span = ys[hi] - ys[lo];
			const t = span > 0 ? clamp((y - ys[lo]) / span) : 0;
			return {
				l: ls[lo] + (ls[hi] - ls[lo]) * t,
				x: xs[lo] + (xs[hi] - xs[lo]) * t,
			};
		};

		// The line's path, from what is measured. In the first scene it runs down the margin, through the station
		// beside the words. Where the window is wide enough for words and screen to stand side by side, it then leaves
		// the margin once, below the words, and goes behind each following screen: in at the top, out at the foot,
		// across to the next in one curve. On one column it stays in the margin.
		const layout = () => {
			if (!svg || !route || !line || !ramp) return;
			const filmBox = film.getBoundingClientRect();
			const boxes = scenes.map((scene) => scene.getBoundingClientRect());
			const last = boxes[boxes.length - 1];
			if (!last) return;
			vh = window.innerHeight;
			top = filmBox.top + window.scrollY;
			filmHeight = filmBox.height;
			height = last.bottom - filmBox.top;
			spans = boxes.map((box) => ({
				top: box.top - filmBox.top,
				height: box.height,
			}));
			const round = (n: number) => Math.round(n * 10) / 10;
			const x = round(
				track ? track.getBoundingClientRect().left - filmBox.left + 1 : 0,
			);
			let d = `M${x},0`;
			screens = [];
			let from = { x, y: 0 };
			scenes.forEach((scene, index) => {
				const object = scene.querySelector<HTMLElement>("[data-object]");
				const inner = object?.firstElementChild as HTMLElement | null;
				if (!object || !inner) return;
				screens.push({
					el: inner,
					top: boxes[index].top + window.scrollY,
					height: boxes[index].height,
				});
				if (!wide.matches) return;
				if (index === 0) {
					// Clear of the words before it turns.
					const copy = scene.querySelector<HTMLElement>(".scene-copy");
					const foot = copy
						? copy.getBoundingClientRect().bottom - filmBox.top + 20
						: 0;
					from = { x, y: Math.min(spans[0].height - 24, foot) };
					return;
				}
				// Behind which part of the screen: a named piece of it, or the whole of it.
				const piece = object.dataset.threadTo
					? object.querySelector(object.dataset.threadTo)
					: null;
				const under = (piece ?? object).getBoundingClientRect();
				const across = Number(
					object.dataset.thread ?? (index % 2 ? 0.3 : 0.68),
				);
				const to = round(under.left - filmBox.left + under.width * across);
				// The curve starts and ends well under the screens, so what shows between them is its middle, already
				// on the move, and there is height enough for it to be a slow one.
				const tuck = Math.min(170, under.height * 0.36);
				const enter = Math.max(from.y + 120, under.top - filmBox.top + tuck);
				const exit = Math.max(enter, under.bottom - filmBox.top - tuck);
				const reach = (enter - from.y) * 0.5;
				let curve = `C${from.x},${round(from.y + reach)} ${to},${round(enter - reach)} ${to},${round(enter)}`;
				// Leaving the margin, the line has this scene's words between it and the screen. If the plain curve
				// would touch them, it is led past their top right corner instead, still as one sweep.
				const words =
					from.x === x ? scene.querySelector<HTMLElement>(".scene-copy") : null;
				if (words) {
					const box = words.getBoundingClientRect();
					const kx = box.right - filmBox.left + 24;
					const ky = box.top - filmBox.top - 36;
					let hits = false;
					for (let i = 1; i < 40 && !hits; i++) {
						const t = i / 40;
						const u = 1 - t;
						const px =
							from.x * (u * u * u + 3 * u * u * t) +
							to * (3 * u * t * t + t * t * t);
						if (px < kx) continue;
						const py =
							from.y * u * u * u +
							(from.y + reach) * 3 * u * u * t +
							(enter - reach) * 3 * u * t * t +
							enter * t * t * t;
						hits = py > ky;
						break;
					}
					if (hits && ky - from.y > 80 && to > kx) {
						const far = Math.hypot(to - kx, enter - ky);
						const ux = (to - kx) / far;
						const uy = (enter - ky) / far;
						const lead = Math.hypot(kx - from.x, ky - from.y) * 0.4;
						curve =
							`C${from.x},${round(from.y + (ky - from.y) * 0.5)} ${round(kx - ux * lead)},${round(ky - uy * lead)} ${round(kx)},${round(ky)} ` +
							`C${round(kx + ux * far * 0.4)},${round(ky + uy * far * 0.4)} ${to},${round(enter - (enter - ky) * 0.3)} ${to},${round(enter)}`;
					}
				}
				d += ` V${round(from.y)} ${curve}`;
				from = { x: to, y: exit };
			});
			d += ` V${round(height)}`;
			svg.style.height = `${height}px`;
			route.setAttribute("d", d);
			line.setAttribute("d", d);

			total = line.getTotalLength();
			const count = Math.max(2, Math.ceil(total / 6));
			ys = new Float32Array(count + 1);
			xs = new Float32Array(count + 1);
			ls = new Float32Array(count + 1);
			for (let i = 0; i <= count; i++) {
				const l = (total * i) / count;
				const point = line.getPointAtLength(l);
				ys[i] = point.y;
				xs[i] = point.x;
				ls[i] = l;
			}
			line.style.strokeDasharray = still.matches ? "none" : `${total} ${total}`;
			if (still.matches) line.style.strokeDashoffset = "0";

			// The line keeps the colour of the state each stretch was drawn in: it is the job's history. A state hands
			// over to the next across a short stretch at the top of its scene (a review, halfway down its own).
			const blend = 70;
			const stops: { y: number; ink: string }[] = [];
			let ink = inkOf(scenes[0]?.dataset.state);
			stops.push({ y: 0, ink });
			const turn = (y: number, next: string) => {
				if (next === ink) return;
				stops.push({ y: y - blend, ink }, { y: y + blend, ink: next });
				ink = next;
			};
			scenes.forEach((scene, index) => {
				const state = scene.dataset.state;
				turn(spans[index].top, inkOf(state));
				if (state === "review")
					turn(spans[index].top + spans[index].height * 0.55, inkOf("paid"));
			});
			stops.push({ y: height, ink });
			ramp.setAttribute("y2", String(round(height)));
			ramp.replaceChildren(
				...stops.map((stop) => {
					const el = document.createElementNS(SVG_NS, "stop");
					el.setAttribute("offset", clamp(stop.y / height).toFixed(5));
					el.style.stopColor = stop.ink;
					return el;
				}),
			);
		};

		const play = () => {
			// The clips are only in the page where they may play (see Film).
			const canPlay = inView && !pausedRef.current;
			plates.forEach((plate) => {
				const video = plate.querySelector("video");
				if (!video) return;
				if (canPlay && plate.hasAttribute("data-on")) {
					void video.play().catch(() => {});
				} else video.pause();
			});
		};
		sync.current = play;

		// One frame, for the scroll position `sy`: arithmetic on what layout() measured, then writes.
		const render = (sy: number) => {
			const y = Math.min(height, Math.max(0, sy + vh * MARK - top));
			if (line && tip && !still.matches) {
				const point = at(y);
				line.style.strokeDashoffset = (total - point.l).toFixed(1);
				tip.setAttribute(
					"transform",
					`translate(${(point.x - 4.5).toFixed(1)} ${(y - 4.5).toFixed(1)})`,
				);
				tip.toggleAttribute("data-off", y <= 0 || y >= height - 1);
			}
			// The screens move a little against the words: that is what puts them on their own plane.
			const drifts = wide.matches && !still.matches;
			for (const screen of screens) {
				if (!drifts) {
					if (screen.el.style.transform) screen.el.style.transform = "";
					continue;
				}
				const through = (sy + vh - screen.top) / (vh + screen.height);
				if (through < -0.1 || through > 1.1) continue;
				screen.el.style.transform = `translate3d(0,${((0.5 - clamp(through)) * DRIFT).toFixed(1)}px,0)`;
			}

			let active = 0;
			spans.forEach((span, index) => {
				if (span.top <= y) active = index;
			});
			const scene = scenes[active];
			const span = spans[active];
			if (!scene || !span) return;
			const q = clamp((y - span.top) / span.height);
			// A job waiting for review is approved halfway through its scene.
			const late = q > 0.55;
			const state = scene.dataset.state ?? "";
			const nextStatus = state === "review" && late ? "approved" : state;
			if (scene.hasAttribute("data-late") !== late)
				scene.toggleAttribute("data-late", late);
			// The focus pull: the footage is sharp as a scene opens, and falls back as its screen comes to the middle.
			const pull = Number(scene.dataset.focusFrom ?? 0.2);
			const focus = q > pull && q < 0.9 ? "near" : "far";
			if (backdrop && backdrop.dataset.focus !== focus)
				backdrop.dataset.focus = focus;
			if (nextStatus !== status) {
				status = nextStatus;
				film.dataset.status = status;
			}
			const seen = sy + vh > top && sy < top + filmHeight;
			const changed = active !== step || seen !== inView;
			if (active !== step) {
				step = active;
				film.dataset.step = String(step);
				const id = scene.dataset.plate;
				for (const plate of plates)
					plate.toggleAttribute("data-on", plate.dataset.plateId === id);
				for (const el of gated)
					el.toggleAttribute("data-live", step >= Number(el.dataset.from));
			}
			inView = seen;
			if (changed) play();
		};

		// What is drawn follows the scroll with an ease rather than jumping to it: `shown` closes on the real position
		// by the same fraction of the gap each frame, whatever the frame rate.
		let shown = window.scrollY;
		let before = 0;
		const tick = (now: number) => {
			frame = 0;
			const goal = window.scrollY;
			const dt = before ? Math.min(64, now - before) : 16;
			before = now;
			shown +=
				(goal - shown) * (still.matches ? 1 : 1 - Math.exp(-dt / EASE_MS));
			if (Math.abs(goal - shown) < 0.3) shown = goal;
			render(shown);
			if (shown !== goal) frame = requestAnimationFrame(tick);
			else before = 0;
		};
		const queue = () => {
			if (!frame) frame = requestAnimationFrame(tick);
		};
		const relayout = () => {
			layout();
			queue();
		};

		layout();
		render(shown);
		film.dataset.ready = "";
		const resize = new ResizeObserver(relayout);
		resize.observe(film);
		for (const el of film.querySelectorAll("[data-object]")) resize.observe(el);
		void document.fonts?.ready.then(relayout);
		window.addEventListener("scroll", queue, { passive: true });
		window.addEventListener("resize", relayout);
		still.addEventListener("change", relayout);
		wide.addEventListener("change", relayout);
		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			window.removeEventListener("scroll", queue);
			window.removeEventListener("resize", relayout);
			still.removeEventListener("change", relayout);
			wide.removeEventListener("change", relayout);
		};
	}, []);

	useEffect(() => {
		void paused;
		void moves;
		sync.current();
	}, [paused, moves]);

	return root;
}

// The film: the pinned footage, the line, and the scenes. `plates` lists the clips its scenes use, in order; the
// first is the one on screen when the page arrives.
export function Film({
	plates,
	still = false,
	children,
	className = "",
}: {
	plates: FootageId[];
	// A frame of the footage instead of the footage: nothing moves, so no video is downloaded and there is no pause
	// button. The frame is the clip's sharpest, at the original's full size. Every page's opening is still; only the
	// home page's film plays, and only on a window wide enough to have it behind the words.
	still?: boolean;
	children: React.ReactNode;
	className?: string;
}) {
	const [paused, setPaused] = useState(false);
	// Whether the footage plays here: on a window wide enough to have it behind the words, for a visitor who has not
	// asked for less motion or less data. Only then are the clips in the page at all, and the button that pauses them.
	const [moves, setMoves] = useState(false);
	useEffect(() => {
		if (still) return;
		const wide = window.matchMedia(WIDE);
		const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
		const saveData =
			(navigator as Navigator & { connection?: { saveData?: boolean } })
				.connection?.saveData === true;
		const decide = () => setMoves(wide.matches && !calm.matches && !saveData);
		decide();
		wide.addEventListener("change", decide);
		calm.addEventListener("change", decide);
		return () => {
			wide.removeEventListener("change", decide);
			calm.removeEventListener("change", decide);
		};
	}, [still]);
	const root = useFilm(paused, moves);
	const ramp = `thread-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
	return (
		<div ref={root} className={`film ${className}`} data-status="quote">
			<div className="backdrop" data-focus="far" aria-hidden="true">
				{plates.map((id, index) => (
					<div
						key={id}
						className="plate"
						data-plate-id={id}
						data-on={index === 0 ? "" : undefined}
					>
						<picture>
							<source media={NARROW} srcSet={NOTHING} />
							<img
								src={still ? footage[id].still : footage[id].poster}
								srcSet={still ? footage[id].stillSet : undefined}
								// The picture covers the window, so on a tall window it is as wide as the window is high.
								sizes={still ? "max(100vw, 178vh)" : undefined}
								alt=""
								width={1920}
								height={1080}
								loading={index === 0 ? "eager" : "lazy"}
								fetchPriority={index === 0 ? "high" : undefined}
								decoding="async"
							/>
						</picture>
						{moves && (
							<video
								muted
								loop
								playsInline
								preload="none"
								poster={footage[id].poster}
								disablePictureInPicture
								tabIndex={-1}
							>
								<source src={footage[id].webm} type="video/webm" />
								<source src={footage[id].mp4} type="video/mp4" />
							</video>
						)}
					</div>
				))}
			</div>
			{/* Until scripts run, a plain rule down the margin stands in for the line. */}
			<span className="film-track" aria-hidden="true" />
			{/* The line: where it will go, faint; what is drawn of it, in the job's colours; and its tip. Behind every
			    scene, in front of the footage. */}
			<svg className="thread" aria-hidden="true">
				<defs>
					<linearGradient
						id={ramp}
						className="thread-ramp"
						gradientUnits="userSpaceOnUse"
						x1="0"
						y1="0"
						x2="0"
						y2="1"
					/>
				</defs>
				<path className="thread-route" />
				<path className="thread-line" stroke={`url(#${ramp})`} />
				<rect className="thread-tip" width="9" height="9" data-off="" />
			</svg>
			{children}
			{moves && (
				<button
					type="button"
					className="film-pause"
					aria-pressed={paused}
					onClick={() => setPaused((value) => !value)}
				>
					{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
					<span>{paused ? "Play footage" : "Pause footage"}</span>
				</button>
			)}
		</div>
	);
}

// One scene of the film: its footage, the job's state while it plays, the words, and the screen the line goes
// behind. `focusFrom` is how far into the scene the footage falls out of focus (1 or more: never). `opens` marks the
// film's first scene, whose picture is in the first view and is not waited for.
export function Scene({
	id,
	plate,
	state,
	focusFrom,
	opens = false,
	className = "",
	labelledBy,
	children,
}: {
	id?: string;
	plate: FootageId;
	state: JobState;
	focusFrom?: number;
	opens?: boolean;
	className?: string;
	labelledBy?: string;
	children: React.ReactNode;
}) {
	return (
		<section
			id={id}
			className={`scene ${className}`}
			data-scene=""
			data-plate={plate}
			data-state={state}
			data-focus-from={focusFrom}
			aria-labelledby={labelledBy}
		>
			{/* The scene's picture on one column: the still frame, whole, above the words. A wide window has the footage
			    behind the words instead, and downloads nothing here. */}
			<picture className="scene-plate" data-picture={plate}>
				<source media={WIDE} srcSet={NOTHING} />
				<img
					src={footage[plate].still}
					srcSet={footage[plate].stillSet}
					sizes="100vw"
					alt=""
					width={1920}
					height={1080}
					loading={opens ? "eager" : "lazy"}
					fetchPriority={opens ? "high" : undefined}
					decoding="async"
				/>
			</picture>
			{children}
		</section>
	);
}

// A page's opening: a film of one scene in one frame, the same on every page. A still of the footage behind (these
// pages are for doing something, so nothing moves behind their titles; only the home page's film plays), the page's
// title in front, the line down the margin beside it; the sheet then rises over it. `brief` is the one frame every
// page uses; a page with nothing under its opening (the 404) passes `rises={false}`.
export function Opening({
	plate,
	state = "quote",
	titleId,
	brief = false,
	rises = true,
	className = "",
	children,
}: {
	plate: FootageId;
	state?: JobState;
	titleId: string;
	brief?: boolean;
	rises?: boolean;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<Film
			plates={[plate]}
			still
			className={`film-opening ${rises ? "film-rises" : ""}`}
		>
			<Scene
				plate={plate}
				state={state}
				focusFrom={2}
				opens
				className={`scene-hero scene-lead ${brief ? "scene-brief" : ""} ${className}`}
				labelledBy={titleId}
			>
				{children}
			</Scene>
		</Film>
	);
}

export function SceneCopy({ children }: { children: React.ReactNode }) {
	return <div className="scene-copy on-film">{children}</div>;
}

// The screen in a scene: what the line goes behind. It moves a little against the words as the page scrolls, which
// is what puts it on its own plane. `thread` is where across the screen the line passes behind it, from 0 (its left
// edge) to 1; left alone, the line swings from one side to the other, scene by scene. `threadTo` names the piece of
// the screen that is measured across (a selector), for a screen made of several.
export function SceneObject({
	className = "",
	thread,
	threadTo,
	children,
}: {
	className?: string;
	thread?: number;
	threadTo?: string;
	children: React.ReactNode;
}) {
	return (
		<div
			className={`scene-object ${className}`}
			data-object=""
			data-thread={thread}
			data-thread-to={threadTo}
		>
			<div className="scene-object-in">{children}</div>
		</div>
	);
}

// Where the job is at this scene: a square in the state's colour (on the line, where the line is in the margin), the
// state in the product's words, and what was written.
export function Station({
	state,
	then,
	children,
}: {
	state: string;
	// The state the job moves to partway through the scene (To review, then Approved).
	then?: string;
	children?: React.ReactNode;
}) {
	return (
		<p className="station">
			<i className="station-node" data-node="" aria-hidden="true" />
			{then ? (
				<b>
					<span className="station-early">{state}</span>
					<span className="station-late">{then}</span>
				</b>
			) : (
				<b>{state}</b>
			)}
			{children ? <span>{children}</span> : null}
		</p>
	);
}

const statuses: { key: string; label: string }[] = [
	{ key: "quote", label: "Quote accepted" },
	{ key: "confirmed", label: "Confirmed" },
	{ key: "run", label: "In progress" },
	{ key: "review", label: "To review" },
	{ key: "approved", label: "Approved" },
	{ key: "paid", label: "Paid" },
];

// The job's line, pinned to the foot of the window while the film plays: each scene writes its cells. It repeats
// what the scenes say, so it is hidden from screen readers.
export function JobStrip() {
	const cells: { k: string; v: string; from: number; wide?: boolean }[] = [
		{ k: "Job", v: job.number, from: 0 },
		{ k: "Customer", v: job.customer, from: 0 },
		{ k: "When", v: job.when, from: 1, wide: true },
		{ k: "Who", v: job.who, from: 1 },
		{ k: "Checklist", v: job.checklist, from: 3 },
		{ k: "Photos", v: job.photos, from: 3 },
		{ k: "On site", v: job.onSite, from: 3 },
		{ k: "Invoice", v: job.invoice, from: 3, wide: true },
	];
	return (
		<div className="strip on-film" aria-hidden="true">
			<dl>
				{cells.map((cell) => (
					<div
						key={cell.k}
						data-from={cell.from}
						data-live={cell.from === 0 ? "" : undefined}
						data-wide={cell.wide ? "" : undefined}
					>
						<dt>{cell.k}</dt>
						<dd>{cell.v}</dd>
					</div>
				))}
				<div className="strip-status" data-live="">
					<dt>Status</dt>
					<dd>
						{statuses.map((item) => (
							<span key={item.key} data-status={item.key}>
								{item.label}
							</span>
						))}
					</dd>
				</div>
			</dl>
		</div>
	);
}
