import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FeatureKey } from "#/content/plans";
import { LogoMark } from "./logo";
import { PlanTag } from "./plan-tag";
import { StoreBadges } from "./store-badges";
import { XeroLogo } from "./xero-logo";

// How the parts connect, as four stories a visitor can follow: each step lights the party it happens at, runs a light
// along that party's line in the direction the work goes (green for a payment coming back from Xero), and marks the
// records it touches in CleanOps. The stories play through on their own while on screen; hovering pauses them,
// choosing a story or a step or the pause button stops them, and they never play for visitors who asked for reduced
// motion. Every claim is one /product makes.

type NodeId = "office" | "cleaners" | "customers" | "xero" | "payroll";
type Step = {
	at: NodeId | "core";
	// "go": towards CleanOps from the left, on to Xero on the right. "back": the other way.
	dir?: "go" | "back";
	records: RecordName[];
	text: string;
};
type Story = { id: string; label: string; plan?: FeatureKey; steps: Step[] };

const records = [
	"Quotes",
	"Jobs",
	"Checklists",
	"Photos",
	"Hours",
	"Invoices",
] as const;
type RecordName = (typeof records)[number];

const stories: Story[] = [
	{
		id: "quote",
		label: "A quote is accepted",
		steps: [
			{
				at: "office",
				dir: "go",
				records: ["Quotes"],
				text: "The office sends a quote, fixed price or hourly.",
			},
			{
				at: "customers",
				dir: "go",
				records: ["Quotes"],
				text: "The customer accepts it from a link, no login.",
			},
			{
				at: "core",
				records: ["Jobs"],
				text: "The accepted quote turns into a job.",
			},
			{
				at: "cleaners",
				dir: "back",
				records: ["Jobs"],
				text: "Once it is scheduled, the cleaner sees it in the app and confirms.",
			},
		],
	},
	{
		id: "done",
		label: "A job is done",
		steps: [
			{
				at: "cleaners",
				dir: "go",
				records: ["Checklists", "Photos", "Hours"],
				text: "The cleaner ticks off the checklist, takes the photos and records hours.",
			},
			{
				at: "office",
				dir: "back",
				records: ["Jobs"],
				text: "The office checks it all on one screen and approves.",
			},
			{
				at: "xero",
				dir: "go",
				records: ["Invoices"],
				text: "The GST invoice goes to Xero with a Pay now link.",
			},
			{
				at: "xero",
				dir: "back",
				records: ["Invoices"],
				text: "When the customer pays, the payment syncs back.",
			},
		],
	},
	{
		id: "issue",
		label: "A customer complains",
		plan: "service_issues",
		steps: [
			{
				at: "customers",
				dir: "go",
				records: [],
				text: "A complaint comes in from the customer’s link.",
			},
			{
				at: "office",
				dir: "back",
				records: ["Jobs"],
				text: "The office sees it against the original job and tracks it to an outcome.",
			},
			{
				at: "cleaners",
				dir: "back",
				records: ["Jobs"],
				text: "Rework goes out as a new job, not charged by default.",
			},
		],
	},
	{
		id: "pay",
		label: "Payday",
		steps: [
			{
				at: "cleaners",
				dir: "go",
				records: ["Hours"],
				text: "Cleaners record work and travel time in the app.",
			},
			{
				at: "office",
				dir: "back",
				records: ["Hours"],
				text: "The office approves the hours with each job.",
			},
			{
				at: "payroll",
				dir: "go",
				records: ["Hours"],
				text: "Timesheets go to Xero Payroll, or out as a CSV for any payroll.",
			},
		],
	},
];

const inbound: NodeId[] = ["office", "cleaners", "customers"];

export function SystemMap() {
	const [story, setStory] = useState(0);
	const [step, setStep] = useState(0);
	const [inView, setInView] = useState(false);
	const [hover, setHover] = useState(false);
	const [stopped, setStopped] = useState(false);
	const [canPlay, setCanPlay] = useState(false);
	const root = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setCanPlay(true);
		const el = root.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => setInView(entry.isIntersecting),
			{ threshold: 0.35 },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	const playing = canPlay && !stopped;
	const running = playing && inView && !hover;
	const { steps } = stories[story];
	const now = steps[step];
	const seen = new Set(steps.slice(0, step + 1).map((s) => s.at));
	const lit = new Set(now.records);
	const side =
		now.at === "core" ? null : inbound.includes(now.at) ? "in" : "out";
	const live = now.dir === "back" && now.at === "xero" ? "pay" : now.dir;

	function next() {
		if (step < steps.length - 1) setStep(step + 1);
		else {
			setStory((story + 1) % stories.length);
			setStep(0);
		}
	}
	function chooseStory(index: number) {
		setStopped(true);
		setStory(index);
		setStep(0);
	}
	function chooseStep(index: number) {
		setStopped(true);
		setStep(index);
	}

	const node = (id: NodeId) => ({
		state: now.at === id ? "now" : seen.has(id) ? "on" : "off",
		live: now.at === id ? live : undefined,
	});

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: hovering only pauses the autoplay; the pause button does the same for keyboard users.
		<div
			ref={root}
			className="home-map-play"
			data-playing={playing || undefined}
			data-running={running || undefined}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
		>
			<div className="home-map-bar">
				<fieldset className="home-map-stories">
					<legend className="sr-only">Follow one piece of work</legend>
					{stories.map((s, index) => (
						<button
							key={s.id}
							type="button"
							aria-pressed={index === story}
							onClick={() => chooseStory(index)}
						>
							{s.label}
							{s.plan && <PlanTag feature={s.plan} />}
						</button>
					))}
				</fieldset>
				{canPlay && (
					<button
						type="button"
						className="home-flow-toggle"
						aria-label={stopped ? "Play the stories" : "Pause the stories"}
						onClick={() => setStopped(!stopped)}
					>
						{stopped ? (
							<Play className="size-3.5" aria-hidden="true" />
						) : (
							<Pause className="size-3.5" aria-hidden="true" />
						)}
					</button>
				)}
			</div>

			<div className="home-map" data-story={stories[story].id}>
				<div className="home-map-side home-map-in">
					<MapNode
						{...node("office")}
						dir={now.at === "office" ? now.dir : undefined}
						name="Office"
						note="The web app"
						go="Quotes, schedule, approvals"
						back="Photos, hours, issues"
					/>
					<MapNode
						{...node("cleaners")}
						dir={now.at === "cleaners" ? now.dir : undefined}
						name="Cleaners"
						note="iPhone and Android app, free for cleaners you invite"
						go="Checklists, photos, hours"
						back="Two weeks of jobs"
					>
						<StoreBadges size="sm" className="home-node-badges" />
					</MapNode>
					<MapNode
						{...node("customers")}
						dir={now.at === "customers" ? now.dir : undefined}
						name="Customers"
						note="From a link, no login"
						go="Quote replies, complaints"
						back="Visits, photos, invoices"
					/>
				</div>
				<div
					className="home-map-wire home-map-wire-in"
					data-live={side === "in" ? live : undefined}
					aria-hidden="true"
				/>
				<div
					className="home-node home-node-core"
					data-state={now.at === "core" ? "now" : "on"}
				>
					<strong className="inline-flex items-center gap-2">
						<LogoMark className="size-5 shrink-0 text-brand" />
						CleanOps
					</strong>
					<span>One record per job</span>
					<ul className="home-core-records">
						{records.map((record) => (
							<li key={record} data-on={lit.has(record) || undefined}>
								{record}
							</li>
						))}
					</ul>
				</div>
				<div
					className="home-map-wire home-map-wire-out"
					data-live={side === "out" ? live : undefined}
					aria-hidden="true"
				/>
				<div className="home-map-side home-map-out">
					<MapNode
						{...node("xero")}
						dir={now.at === "xero" ? now.dir : undefined}
						name="Xero"
						note="Accounting"
						go="Invoices"
						back="Payments"
						xero
					/>
					<MapNode
						{...node("payroll")}
						dir={now.at === "payroll" ? now.dir : undefined}
						name="Xero Payroll"
						note="On Pro and Business"
						go="Timesheets"
						xero
					/>
				</div>
			</div>

			<ol
				className="home-map-steps"
				style={{ "--steps": steps.length } as React.CSSProperties}
			>
				{steps.map((s, index) => (
					<li key={`${stories[story].id}-${s.text}`}>
						<button
							type="button"
							aria-current={index === step ? "step" : undefined}
							data-done={index < step || undefined}
							onClick={() => chooseStep(index)}
						>
							<span className="home-flow-track" aria-hidden="true">
								{index === step && (
									<span
										key={`${story}-${step}`}
										className="home-map-fill"
										onAnimationEnd={(event) => {
											if (event.target === event.currentTarget) next();
										}}
									/>
								)}
							</span>
							<span className="home-flow-num" aria-hidden="true">
								{String(index + 1).padStart(2, "0")}
							</span>
							<span>{s.text}</span>
						</button>
					</li>
				))}
			</ol>

			<ul className="home-map-legend">
				<li>
					<span className="home-legend-work" aria-hidden="true" />
					Work, invoices and timesheets
				</li>
				<li>
					<span className="home-legend-pay" aria-hidden="true" />
					Payments coming back from Xero
				</li>
			</ul>
		</div>
	);
}

function MapNode({
	name,
	note,
	go,
	back,
	xero = false,
	state,
	live,
	dir,
	children,
}: {
	name: string;
	note: string;
	go: string;
	back?: string;
	xero?: boolean;
	state: string;
	live?: string;
	dir?: "go" | "back";
	children?: React.ReactNode;
}) {
	return (
		<div className="home-node" data-state={state} data-live={live}>
			<span className="home-port" aria-hidden="true" />
			<div className="home-node-name">
				{xero && <XeroLogo />}
				<span>
					<strong>{name}</strong>
					<span>{note}</span>
				</span>
			</div>
			<ul className="home-node-flows">
				<li data-now={dir === "go" || undefined}>
					<ArrowRight className="home-flow-icon" aria-hidden="true" />
					<span className="sr-only">
						{xero ? "From CleanOps:" : "To CleanOps:"}
					</span>
					{go}
				</li>
				{back && (
					<li className="home-flow-back" data-now={dir === "back" || undefined}>
						<ArrowLeft className="home-flow-icon" aria-hidden="true" />
						<span className="sr-only">
							{xero ? "To CleanOps:" : "From CleanOps:"}
						</span>
						{back}
					</li>
				)}
			</ul>
			{children}
		</div>
	);
}
