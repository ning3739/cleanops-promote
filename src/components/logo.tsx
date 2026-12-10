import { useEffect, useId, useRef, useState } from "react";

// The CleanOps mark (cleanops/docs/assets/cleanops-mark.svg): a ring with one square corner, in the board's ink.
export function LogoMark({ className = "" }: { className?: string }) {
	return (
		<svg viewBox="0 0 26 26" className={className} aria-hidden="true">
			<path
				fill="currentColor"
				fillRule="evenodd"
				d="M13 0h11.4Q26 0 26 1.6V13A13 13 0 1 1 13 0Zm0 5.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 1 0 0-15.2Z"
			/>
		</svg>
	);
}

export function Logo() {
	return (
		<span className="logo">
			<LogoMark />
			<span className="logo-word">CleanOps</span>
		</span>
	);
}

// The mark as an engraving: a hairline outline filled with fine 45-degree hatching, for drawing it large behind
// a footer, an opening or a card. Decorative; the colour is the parent's. The lines are always 5px apart on
// screen whatever size the mark is drawn at: the gap is worked out from the drawn width (the mark is 27 units
// wide), and `hatch` is only the gap to draw with until that is measured.
const LINE_GAP = 5;

export function LogoEngraving({ hatch = 0.2 }: { hatch?: number }) {
	const id = useId();
	const svg = useRef<SVGSVGElement>(null);
	const [gap, setGap] = useState(hatch);
	useEffect(() => {
		const node = svg.current;
		if (!node) return;
		const measure = () => {
			const width = node.getBoundingClientRect().width;
			if (width > 0) setGap((LINE_GAP * 27) / width);
		};
		measure();
		const watch = new ResizeObserver(measure);
		watch.observe(node);
		return () => watch.disconnect();
	}, []);
	return (
		<svg ref={svg} viewBox="-0.5 -0.5 27 27" aria-hidden="true">
			<defs>
				<pattern
					id={id}
					width={gap}
					height={gap}
					patternUnits="userSpaceOnUse"
					patternTransform="rotate(45)"
				>
					<rect width={gap} height={gap * 0.15} fill="currentColor" />
				</pattern>
			</defs>
			<path
				fill={`url(#${id})`}
				fillRule="evenodd"
				stroke="currentColor"
				strokeWidth="1.5"
				vectorEffect="non-scaling-stroke"
				d="M13 0h11.4Q26 0 26 1.6V13A13 13 0 1 1 13 0Zm0 5.4a7.6 7.6 0 1 0 0 15.2 7.6 7.6 0 1 0 0-15.2Z"
			/>
		</svg>
	);
}
