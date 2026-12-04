import { useEffect, useRef } from "react";

// A slow, soft colour field drawn on a canvas, after the moving gradient on Stripe's pages. A few large blobs in the
// theme's own colours (read from the tokens, so it follows light and dark) drift on looping paths. It is drawn small
// and scaled up by the browser, which is what makes it soft, and it costs little: about 30 frames a second, only while
// on screen and the tab is visible, and a single still frame for visitors who asked for reduced motion.
// Two hues only, the brand teal and its neighbouring blue, so the field reads as the brand and nothing else.
// Each blob takes its hue and chroma from a token and its own lightness, light or dark with the theme, so the field
// stays bright on light pages and deep on dark ones.
const blobs = [
	{
		token: "--brand",
		light: 0.86,
		dark: 0.42,
		alpha: 0.9,
		r: 0.8,
		x: 0.15,
		y: 0.3,
		ax: 0.18,
		ay: 0.22,
		sx: 0.11,
		sy: 0.07,
	},
	{
		token: "--info",
		light: 0.87,
		dark: 0.36,
		alpha: 0.75,
		r: 0.75,
		x: 0.8,
		y: 0.2,
		ax: 0.2,
		ay: 0.18,
		sx: 0.08,
		sy: 0.12,
	},
	{
		token: "--info",
		light: 0.93,
		dark: 0.3,
		alpha: 0.7,
		r: 0.7,
		x: 0.55,
		y: 0.9,
		ax: 0.25,
		ay: 0.15,
		sx: 0.13,
		sy: 0.09,
	},
	{
		token: "--brand",
		light: 0.95,
		dark: 0.3,
		alpha: 0.8,
		r: 0.45,
		x: 0.45,
		y: 0.5,
		ax: 0.3,
		ay: 0.3,
		sx: 0.06,
		sy: 0.1,
	},
];

// "oklch(L C H)" with the blob's lightness, solid and clear. A blob fades to its own colour at no opacity: canvas
// gradients do not premultiply, so fading to "transparent" (clear black) would muddy every edge.
function shade(value: string, lightness: number): [string, string] {
	const match = value.match(/oklch\(\s*[\d.]+%?\s+([\d.]+)\s+([\d.]+)/);
	if (!match) return [value, value];
	const color = `${lightness} ${Math.min(Number(match[1]), 0.09)} ${match[2]}`;
	return [`oklch(${color})`, `oklch(${color} / 0)`];
}

export function GradientCanvas({ className = "" }: { className?: string }) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		const width = 96;
		const height = 54;
		canvas.width = width;
		canvas.height = height;

		let colors: [string, string][] = [];
		let base = "";
		const readColors = () => {
			const style = getComputedStyle(canvas);
			base = style.getPropertyValue("--surface-sunken").trim();
			const dark = Number(base.match(/oklch\(\s*([\d.]+)/)?.[1] ?? 1) < 0.5;
			colors = blobs.map((blob) =>
				shade(
					style.getPropertyValue(blob.token).trim(),
					dark ? blob.dark : blob.light,
				),
			);
		};
		readColors();

		const draw = (t: number) => {
			ctx.globalAlpha = 1;
			ctx.fillStyle = base;
			ctx.fillRect(0, 0, width, height);
			blobs.forEach((blob, i) => {
				const cx = (blob.x + blob.ax * Math.sin(t * blob.sx + i)) * width;
				const cy =
					(blob.y + blob.ay * Math.cos(t * blob.sy + i * 1.7)) * height;
				const radius = blob.r * width;
				const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
				gradient.addColorStop(0, colors[i][0]);
				gradient.addColorStop(1, colors[i][1]);
				ctx.globalAlpha = blob.alpha;
				ctx.fillStyle = gradient;
				ctx.fillRect(0, 0, width, height);
			});
		};

		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let frame = 0;
		let visible = false;
		let last = 0;
		const start = performance.now();
		const tick = (now: number) => {
			frame = requestAnimationFrame(tick);
			if (now - last < 33) return;
			last = now;
			draw((now - start) / 1000);
		};
		const run = () => {
			cancelAnimationFrame(frame);
			if (visible && !document.hidden && !still)
				frame = requestAnimationFrame(tick);
		};
		draw(0);

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			run();
		});
		observer.observe(canvas);
		document.addEventListener("visibilitychange", run);
		// Theme switches change the tokens: read them again and repaint.
		const themes = new MutationObserver(() => {
			readColors();
			draw((performance.now() - start) / 1000);
		});
		themes.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-theme", "class"],
		});
		const scheme = window.matchMedia("(prefers-color-scheme: dark)");
		const onScheme = () => {
			readColors();
			draw((performance.now() - start) / 1000);
		};
		scheme.addEventListener("change", onScheme);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			themes.disconnect();
			document.removeEventListener("visibilitychange", run);
			scheme.removeEventListener("change", onScheme);
		};
	}, []);

	return (
		<div className={`gradient-canvas ${className}`} aria-hidden="true">
			<canvas ref={ref} />
		</div>
	);
}
