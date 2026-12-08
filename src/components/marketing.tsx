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

// The last thing on a page: the trial, on the black panel, with three ticks in magnet yellow, and where else to go.
export function Closing({
	title = "Try it with next week’s jobs.",
	cta = "closing",
}: {
	title?: string;
	cta?: string;
}) {
	return (
		<section className="panel closing">
			<div>
				<h2>{title}</h2>
				<ul className="ticks">
					<li>
						<Tick />
						{site.trialDays} days on {trialPlan.name}
					</li>
					<li>
						<Tick />
						No credit card
					</li>
					<li>
						<Tick />
						Unlimited office logins
					</li>
				</ul>
				<div className="actions">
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
				</div>
			</div>
			<div className="closing-side">
				<p>
					<strong>See what you’ll pay.</strong> Three plans by team size.
				</p>
				<MoreLink href="/pricing">Pricing</MoreLink>
			</div>
			<div className="closing-side">
				<p>
					<strong>Get set up.</strong> Invite cleaners, connect Xero.
				</p>
				<MoreLink href="/help">Getting started</MoreLink>
			</div>
		</section>
	);
}
