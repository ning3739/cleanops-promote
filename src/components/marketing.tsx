import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, Plus } from "lucide-react";
import { trialPlan } from "#/content/plans";
import { site } from "#/site";
import { ButtonLink } from "./button";
import { LogoEngraving } from "./logo";
import { SiteLink } from "./site-link";

// The pieces every page is built from (DESIGN.md, "Components"): a link with a chevron, a square tick, the questions,
// and the tape-black closing panel.

export function MoreLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<SiteLink href={href} className="more">
			{children}
			<ChevronRight aria-hidden="true" />
		</SiteLink>
	);
}

// A place to go next, as a card: what it is and one line about it. Under the pointer it lifts, the logo engraving
// shows in its top corner and its arrow comes in (DESIGN.md, "Motion").
function NextCard({
	href,
	label,
	text,
}: {
	href: string;
	label: string;
	text: string;
}) {
	return (
		<SiteLink href={href} className="next-card">
			<span className="next-mark" aria-hidden="true">
				<LogoEngraving hatch={0.85} />
			</span>
			<strong>{label}</strong>
			{text && <span>{text}</span>}
			<ArrowRight aria-hidden="true" />
		</SiteLink>
	);
}

// A tick is a filled square with a check in it: tape on the board, magnet yellow on the black panel.
export function Tick() {
	return (
		<span className="tick" aria-hidden="true">
			<Check />
		</span>
	);
}

export function Faq({
	items,
}: {
	items: { question: string; answer: string }[];
}) {
	return (
		<div className="faq">
			{items.map((item) => (
				<details key={item.question}>
					<summary>
						{item.question}
						<Plus aria-hidden="true" />
					</summary>
					<p>{item.answer}</p>
				</details>
			))}
		</div>
	);
}

type ClosingSide = { lead: string; text: string; href: string; label: string };

// The last thing on every page: the tape-black panel, at the one thing this page asks for. Left alone it asks for
// the trial; a page for someone else (the cleaners' app page, help, the legal text) passes its own title, ticks and
// action. Under the action, the places to go next, never the page you are on.
export function Closing({
	title = "Try it with next week’s jobs.",
	cta = "closing",
	ticks = [
		`${site.trialDays} days on ${trialPlan.name}`,
		"No credit card",
		"Unlimited office logins",
	],
	action,
	sides = [
		{
			lead: "",
			text: "Three plans by team size.",
			href: "/pricing",
			label: "Pricing",
		},
		{
			lead: "",
			text: "Setup, sign-in and Xero.",
			href: "/help",
			label: "Getting started",
		},
	],
}: {
	title?: string;
	cta?: string;
	ticks?: string[];
	action?: React.ReactNode;
	sides?: ClosingSide[];
}) {
	const path = useRouterState({ select: (state) => state.location.pathname });
	const next = sides.filter((side) => side.href !== path);
	return (
		<section className="panel closing" data-theme="dark">
			<h2>{title}</h2>
			{ticks.length > 0 && (
				<ul className="ticks">
					{ticks.map((tick) => (
						<li key={tick}>
							<Tick />
							{tick}
						</li>
					))}
				</ul>
			)}
			<div className="actions">
				{action ?? (
					<ButtonLink
						href={site.app.register}
						size="lg"
						intent="inverse"
						data-cta={cta}
					>
						Start free trial
					</ButtonLink>
				)}
			</div>
			<nav className="closing-sides" aria-label="Where to go next">
				{next.map((side) => (
					<NextCard
						key={side.href}
						href={side.href}
						label={side.label}
						text={side.text}
					/>
				))}
				{!action && (
					<NextCard
						href={`mailto:${site.contact.email}`}
						label="Ask us a question"
						text={site.contact.email}
					/>
				)}
			</nav>
		</section>
	);
}
