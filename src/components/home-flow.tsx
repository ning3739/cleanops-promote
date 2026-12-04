import { Check, Pause, Play } from "lucide-react";
import {
	type CSSProperties,
	type KeyboardEvent,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import type { FeatureKey } from "#/content/plans";
import { PlanTag } from "./plan-tag";

export type FlowStep = {
	id: string;
	label: string;
	lead: string;
	text: string;
	facts: string[];
	plan?: FeatureKey;
	art: ReactNode;
};

// One job, step by step: a rail of steps over one large stage. The rail plays through on its own while it is on
// screen (each step's bar fills, then the next step opens); hovering pauses it, choosing a step or the pause button
// stops it, and it never plays for visitors who asked for reduced motion. Every step is in the page from the start,
// stacked in one place, so the stage keeps the height of the tallest and nothing below it moves.
export function HomeFlow({ steps }: { steps: FlowStep[] }) {
	const [active, setActive] = useState(0);
	const [inView, setInView] = useState(false);
	const [hover, setHover] = useState(false);
	const [stopped, setStopped] = useState(false);
	const [canPlay, setCanPlay] = useState(false);
	const root = useRef<HTMLDivElement>(null);
	const rail = useRef<HTMLDivElement>(null);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setCanPlay(true);
		const el = root.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => setInView(entry.isIntersecting),
			{ threshold: 0.4 },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	// Keep the open step in view when the rail scrolls sideways (phones), without moving the page.
	useEffect(() => {
		const strip = rail.current;
		const tab = tabs.current[active];
		if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
		strip.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
	}, [active]);

	const playing = canPlay && !stopped;
	const running = playing && inView && !hover;

	function choose(index: number) {
		setStopped(true);
		setActive(index);
		tabs.current[index]?.focus();
	}

	function onKeyDown(event: KeyboardEvent) {
		const last = steps.length - 1;
		const next = {
			ArrowRight: active === last ? 0 : active + 1,
			ArrowLeft: active === 0 ? last : active - 1,
			Home: 0,
			End: last,
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		choose(next);
	}

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: hovering only pauses the autoplay; the pause button does the same for keyboard users.
		<div
			ref={root}
			className="home-flow"
			data-playing={playing || undefined}
			data-running={running || undefined}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
		>
			<div className="home-flow-bar">
				<div
					ref={rail}
					role="tablist"
					aria-label="From the quote to the payment"
					className="home-flow-rail"
					style={{ "--steps": steps.length } as CSSProperties}
					onKeyDown={onKeyDown}
				>
					{steps.map((step, index) => (
						<button
							key={step.id}
							ref={(el) => {
								tabs.current[index] = el;
							}}
							type="button"
							role="tab"
							id={`flow-${step.id}-tab`}
							aria-controls={`flow-${step.id}`}
							aria-selected={index === active}
							tabIndex={index === active ? 0 : -1}
							className="home-flow-tab"
							data-done={index < active || undefined}
							onClick={() => choose(index)}
						>
							<span className="home-flow-track" aria-hidden="true">
								{index === active && (
									<span
										className="home-flow-fill"
										onAnimationEnd={(event) => {
											if (event.target !== event.currentTarget) return;
											setActive((active + 1) % steps.length);
										}}
									/>
								)}
							</span>
							<span className="home-flow-num" aria-hidden="true">
								{String(index + 1).padStart(2, "0")}
							</span>
							<span className="home-flow-label">{step.label}</span>
							{step.plan && <PlanTag feature={step.plan} />}
						</button>
					))}
				</div>
				{canPlay && (
					<button
						type="button"
						className="home-flow-toggle"
						aria-label={stopped ? "Play the steps" : "Pause the steps"}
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

			<div className="home-flow-stage">
				{steps.map((step, index) => (
					<section
						key={step.id}
						role="tabpanel"
						id={`flow-${step.id}`}
						aria-labelledby={`flow-${step.id}-tab`}
						className="home-flow-panel"
						data-active={index === active || undefined}
					>
						<div className="home-flow-copy">
							<p className="home-flow-count">
								Step {index + 1} of {steps.length}
								{step.plan && <PlanTag feature={step.plan} long />}
							</p>
							<h3>
								<strong>{step.lead}</strong> {step.text}
							</h3>
							<ul className="home-flow-facts">
								{step.facts.map((fact) => (
									<li key={fact}>
										<Check className="size-4" aria-hidden="true" />
										{fact}
									</li>
								))}
							</ul>
						</div>
						<div className="home-flow-art">{step.art}</div>
					</section>
				))}
			</div>
		</div>
	);
}
