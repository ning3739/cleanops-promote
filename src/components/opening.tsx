// A page's opening (DESIGN.md, "The opening"): the title, one sentence and the page's action, on the ink of the
// step of the job the page belongs to (`tone`); the home page and the legal text open on white. When the page has
// something to show at once (the app's phones), it stands beside the words. On an inner page the logo is engraved
// large and faint behind the words, and lit under the pointer, like a torch on a wall (`--mx`, `--my`).
import { LogoEngraving } from "./logo";

export type Tone = "quote" | "roster" | "site" | "review" | "paid";

function light(event: React.PointerEvent<HTMLElement>) {
	const box = event.currentTarget.getBoundingClientRect();
	event.currentTarget.style.setProperty(
		"--mx",
		`${event.clientX - box.left}px`,
	);
	event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export function Opening({
	titleId,
	tone,
	className = "",
	children,
}: {
	titleId: string;
	tone?: Tone;
	className?: string;
	children: React.ReactNode;
}) {
	const home = className.includes("open-home");
	return (
		<section
			className={`open ${className}`}
			data-tone={tone}
			data-theme={tone && tone !== "roster" ? "dark" : undefined}
			aria-labelledby={titleId}
			onPointerMove={home ? undefined : light}
		>
			{!home && (
				<div className="open-mark" aria-hidden="true">
					<LogoEngraving />
				</div>
			)}
			<div className="open-in">{children}</div>
		</section>
	);
}

export function OpenCopy({ children }: { children: React.ReactNode }) {
	return <div className="open-copy">{children}</div>;
}

export function OpenArt({ children }: { children: React.ReactNode }) {
	return <div className="open-art">{children}</div>;
}
