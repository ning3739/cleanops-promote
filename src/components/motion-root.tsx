import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

// What fades in as it scrolls into view (styles.css, "Motion"). The top level of a section only — never item by item,
// and never the hero, which must paint at once. Inside a revealed block, CSS may play its parts in turn (the screens
// in the home cards, the wires of the home map), once.
export const REVEAL_SELECTOR = [
	".price-cards",
	".home-title",
	".home-stats dl",
	".home-flow",
	".home-columns",
	".home-map",
	".home-film",
	".home-trust",
	".home-faq",
	".page-row-grid",
].join(",");

// Content is visible by default. Only when this runs, and the visitor has not asked for reduced motion, does <html> get
// `motion-ready`, which hides the reveal targets until they are on screen. No script, no hidden content. It runs again
// after every page change (the router draws pages in place), once the new page is drawn and scrolled; whatever is
// already in view, or above it, is never hidden.
export function MotionRoot() {
	const router = useRouter();
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let observer: IntersectionObserver | undefined;
		let frame = 0;
		const arm = () => {
			observer?.disconnect();
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const targets = [
					...document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
				].filter(
					(el) =>
						!el.classList.contains("is-in") &&
						el.getBoundingClientRect().top > window.innerHeight * 0.9,
				);
				// Anything hidden by an earlier pass that is no longer waiting below the fold is shown.
				for (const el of document.querySelectorAll(".reveal:not(.is-in)")) {
					if (!targets.includes(el as HTMLElement)) el.classList.add("is-in");
				}
				if (targets.length === 0) return;
				for (const el of targets) el.classList.add("reveal");
				document.documentElement.classList.add("motion-ready");
				observer = new IntersectionObserver(
					(entries) => {
						for (const entry of entries) {
							if (!entry.isIntersecting) continue;
							entry.target.classList.add("is-in");
							observer?.unobserve(entry.target);
						}
					},
					{ rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
				);
				for (const el of targets) observer.observe(el);
			});
		};
		arm();
		const unsubscribe = router.subscribe("onRendered", arm);
		return () => {
			unsubscribe();
			observer?.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [router]);
	return null;
}
