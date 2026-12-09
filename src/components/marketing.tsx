import { Check, ChevronRight, Plus } from "lucide-react";
import { trialPlan } from "#/content/plans";
import { site } from "#/site";
import { ButtonLink } from "./button";
import { SiteLink } from "./site-link";

// The pieces every page is built from (DESIGN.md, "Components"): a link with a chevron, a square tick, the questions,
// and the black closing panel.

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

// The last thing on every page: the black panel where the line stops, at the one thing this page asks for. Left
// alone it asks for the trial; a page for someone else (the cleaners' app page, help, the legal text) passes its own
// title, ticks, action and the two places to go next.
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
			lead: "See what you’ll pay.",
			text: "Three plans by team size.",
			href: "/pricing",
			label: "Pricing",
		},
		{
			lead: "Get set up.",
			text: "Invite cleaners, connect Xero.",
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
	return (
		<section className="panel closing">
			<div>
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
						<>
							<ButtonLink
								href={site.app.register}
								size="lg"
								intent="inverse"
								data-cta={cta}
							>
								Start a {site.trialDays}-day free trial
							</ButtonLink>
							<ButtonLink
								href={`mailto:${site.contact.email}`}
								size="lg"
								intent="inverse-quiet"
							>
								Ask us a question
							</ButtonLink>
						</>
					)}
				</div>
			</div>
			<div className="closing-sides">
				{sides.map((side) => (
					<div key={side.href} className="closing-side">
						<p>
							<strong>{side.lead}</strong> {side.text}
						</p>
						<MoreLink href={side.href}>{side.label}</MoreLink>
					</div>
				))}
			</div>
		</section>
	);
}
