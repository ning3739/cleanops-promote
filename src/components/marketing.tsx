import { ChevronRight } from "lucide-react";
import { trialPlan } from "#/content/plans";
import { site } from "#/site";
import { ButtonLink } from "./button";
import { GradientCanvas } from "./gradient-canvas";
import { PhoneShot } from "./screens";
import { SiteLink } from "./site-link";

// The pieces every marketing page is built from, after the home page: a link with a chevron, a window onto a screen,
// a phone on a tinted stage, and the closing band. The layout classes are the home page's (`home-*` in styles.css).

export type Shot = { src: string; alt: string; width: number; height: number };

export function MoreLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<SiteLink href={href} className="home-link">
			{children}
			<ChevronRight className="size-4" aria-hidden="true" />
		</SiteLink>
	);
}

// A window onto the part of a screen that matters: the screen is drawn at `zoom` of the window's width and moved by
// `x` and `y` (percentages of the window's width), and the window is cut off by the edge of its stage.
export function Scene({
	shot,
	zoom,
	x = "0%",
	y = "0%",
}: {
	shot: Shot;
	zoom: string;
	x?: string;
	y?: string;
}) {
	return (
		<div className="home-screen">
			<img
				className="home-screen-img"
				src={shot.src}
				alt={shot.alt}
				width={shot.width}
				height={shot.height}
				loading="lazy"
				decoding="async"
				style={{ width: zoom, marginLeft: x, marginTop: y }}
			/>
		</div>
	);
}

export function Phone({ shot }: { shot: Shot }) {
	return (
		<div className="home-flow-phone">
			<PhoneShot {...shot} />
		</div>
	);
}

// The last band of a page: try it, or ask, and where to go next.
export function Closing({
	title = "Try it with next week’s jobs.",
	cta = "closing",
}: {
	title?: string;
	cta?: string;
}) {
	return (
		<section className="home-section home-closing">
			<div className="home-frame home-closing-grid">
				<div>
					<h2>{title}</h2>
					<p>
						{site.trialDays} days on {trialPlan.name}, no credit card.
					</p>
					<div className="home-actions">
						<ButtonLink href={site.app.register} size="lg" data-cta={cta}>
							Start a {site.trialDays}-day free trial
						</ButtonLink>
						<ButtonLink
							href={`mailto:${site.contact.email}`}
							size="lg"
							intent="secondary"
						>
							Ask us a question
						</ButtonLink>
					</div>
				</div>
				<div className="home-closing-side">
					<p>
						<strong>See what you’ll pay.</strong> Three plans by team size.
					</p>
					<MoreLink href="/pricing">Pricing</MoreLink>
				</div>
				<div className="home-closing-side">
					<p>
						<strong>Get set up.</strong> Invite cleaners, connect Xero.
					</p>
					<MoreLink href="/help">Getting started</MoreLink>
				</div>
				<GradientCanvas className="home-closing-canvas" />
			</div>
		</section>
	);
}
