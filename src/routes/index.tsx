import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { PhoneShot } from "#/components/screens";
import { StoreBadges } from "#/components/store-badges";
import { XeroLogo } from "#/components/xero-logo";
import { money, planAudience, plans, trialPlan } from "#/content/plans";
import { recording, screens } from "#/content/screens";
import { pageHead, softwareJsonLd } from "#/content/seo";
import { site } from "#/site";

export const Route = createFileRoute("/")({
	head: () => ({
		...pageHead(
			"/",
			"CleanOps — job management for New Zealand cleaning companies",
			"Schedule cleaning jobs, collect photos and hours, and prepare GST invoices. Job management for New Zealand cleaning companies, connected to Xero.",
		),
		scripts: [
			{ type: "application/ld+json", children: JSON.stringify(softwareJsonLd) },
		],
	}),
	component: Home,
});

// The home page, after the way Stripe lays out its own: a fine frame of guide lines, headlines in two tones (the claim,
// then the detail in grey), and every feature shown as a card holding the real screen, cut off by the card's edge.
// Each card is one part of CleanOps, in the order a job goes through it. All screens are the demo company Sparkle
// Cleaning (content/screens.ts); every claim matches /product, /app or the FAQ.

const cheapest = plans.reduce((low, plan) =>
	Number(plan.monthly) < Number(low.monthly) ? plan : low,
);

const shot = (src: string, alt: string, width: number, height: number) => ({
	src,
	alt,
	width,
	height,
});

const feat = {
	quotes: shot(
		"/screens/feat-quotes.webp",
		"Quotes: draft, sent, accepted, declined and expired, with totals including GST.",
		1400,
		621,
	),
	issues: shot(
		"/screens/feat-issues.webp",
		"Service issues: open complaints, rework needed, who is handling each, and the rework rate.",
		1400,
		669,
	),
};

// True of every plan or of the product itself, so they can be said as figures.
const stats = [
	{ value: "15%", label: "GST worked out on every quote and invoice" },
	{
		value: money(cheapest.monthly),
		label: "a month + GST for the smallest plan",
	},
	{
		value: `${site.trialDays} days`,
		label: "free on Pro, with no credit card",
	},
	{ value: "Unlimited", label: "office logins on every plan" },
];

// The parts of CleanOps that have no card above, each a bold lead and a plain sentence.
const more = [
	{
		lead: "Recurring jobs.",
		text: "Weekly, fortnightly or monthly visits book themselves weeks ahead. Skip or pause one without touching the rest.",
	},
	{
		lead: "Hours for payroll.",
		text: "Split into ordinary, weekend, public holiday and travel hours, checked before export and sent to Xero Payroll.",
		plan: "Pro",
	},
	{
		lead: "Vans and equipment.",
		text: "Who holds what, and the next WOF, service or registration date, so nothing lapses.",
	},
];

const promises = [
	{
		lead: "Prices on the website.",
		text: "In NZD, excluding GST. Change plan whenever you like.",
	},
	{
		lead: "Your data stays yours.",
		text: "Export it any time. If you stop paying, the account goes read-only and we email before anything is deleted.",
	},
	{
		lead: "Support from the builders.",
		text: `Email ${site.contact.email} and the people who make CleanOps reply, ${site.contact.hours}.`,
	},
];

type Shot = { src: string; alt: string; width: number; height: number };

function Card({
	lead,
	text,
	plan,
	className = "",
	children,
}: {
	lead: string;
	text: string;
	plan?: string;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<article className={`home-card ${className}`}>
			<h3>
				<strong>{lead}</strong> {text}
				{plan && <span className="home-plan">{plan} plan</span>}
			</h3>
			<div className="home-card-art">{children}</div>
		</article>
	);
}

// A screen laid into a card from the top left and cut off by its right and bottom edges.
function Screen({ shot, className = "" }: { shot: Shot; className?: string }) {
	return (
		<img
			className={`home-screen ${className}`}
			src={shot.src}
			alt={shot.alt}
			width={shot.width}
			height={shot.height}
			loading="lazy"
			decoding="async"
		/>
	);
}

function MoreLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<a href={href} className="home-link">
			{children}
			<ChevronRight className="size-4" aria-hidden="true" />
		</a>
	);
}

function Home() {
	return (
		<div className="home">
			<section className="home-hero">
				<div className="home-frame">
					<p className="home-kicker">For New Zealand cleaning companies</p>
					<h1>
						<strong>See every clean done before you send the invoice.</strong>{" "}
						CleanOps runs the jobs: the schedule, the cleaner’s checklist and
						photos, the review, and the GST invoice in Xero.
					</h1>
					<div className="home-actions">
						<ButtonLink href={site.app.register} size="lg" data-cta="hero">
							Start a {site.trialDays}-day free trial
						</ButtonLink>
						<a href="#film" className="home-link">
							Watch a job go through ({recording.seconds}s)
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</div>
					<p className="home-note">
						No credit card. Plans from {money(cheapest.monthly)} a month + GST.
					</p>

					<div className="home-stage">
						<img
							className="home-stage-office"
							src={screens.officeToday.src}
							alt={screens.officeToday.alt}
							width={screens.officeToday.width}
							height={screens.officeToday.height}
							fetchPriority="high"
							decoding="async"
						/>
						<div className="home-stage-phone">
							<PhoneShot {...screens.fieldChecklist} priority />
						</div>
					</div>
				</div>
			</section>

			<section className="home-stats" aria-label="CleanOps in figures">
				<dl className="home-frame">
					{stats.map((stat) => (
						<div key={stat.label}>
							<dt>{stat.label}</dt>
							<dd>{stat.value}</dd>
						</div>
					))}
				</dl>
			</section>

			<section id="product" className="home-section">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Everything from the quote to the payment.</strong> One
						system for the office, the cleaners and your customers, with Xero
						keeping the books.
					</h2>

					<div className="home-cards">
						<Card
							className="home-span-5"
							lead="Quotes customers accept online."
							text="Fixed price or hourly. Once accepted, the quote becomes a job."
						>
							<Screen shot={feat.quotes} />
						</Card>
						<Card
							className="home-span-7"
							lead="Plan the week on one screen."
							text="Each cleaner is a row. See who has confirmed and which jobs nobody is going to yet."
						>
							<Screen shot={screens.cropSchedule} />
						</Card>

						<Card
							className="home-span-4"
							lead="The job goes with the cleaner."
							text="Address, access notes, checklist and the photos it needs. Works without signal."
						>
							<div className="home-card-phone">
								<PhoneShot {...screens.fieldJob} />
							</div>
						</Card>
						<Card
							className="home-span-4"
							lead="Check every clean."
							text="Time on site, the photos and the checklist on one screen, then approve."
						>
							<Screen shot={screens.cropReview} className="home-screen-tall" />
						</Card>
						<Card
							className="home-span-4 home-card-portal"
							lead="A page for your customers."
							text="Visits, reports, photos and invoices from a link. No account needed."
							plan="Business"
						>
							<div className="home-card-phone">
								<PhoneShot {...screens.portalVisits} />
							</div>
						</Card>

						<Card
							className="home-span-7"
							lead="GST invoices, paid through Xero."
							text="An approved job goes to billing. The invoice goes to Xero with a Pay now link, and the payment syncs back."
						>
							<Screen shot={screens.cropInvoice} />
						</Card>
						<Card
							className="home-span-5"
							lead="Complaints and rework."
							text="Log what the customer raised, send someone back, and watch the rework rate."
							plan="Pro"
						>
							<Screen shot={feat.issues} />
						</Card>
					</div>

					<ul className="home-columns">
						{more.map((item) => (
							<li key={item.lead}>
								<p>
									<strong>{item.lead}</strong> {item.text}
									{item.plan && (
										<span className="home-plan">{item.plan} plan</span>
									)}
								</p>
							</li>
						))}
					</ul>
					<p className="home-more-link">
						<MoreLink href="/product">Everything CleanOps does</MoreLink>
					</p>
				</div>
			</section>

			<section className="home-dark" data-theme="dark">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Built around how a cleaning company works.</strong> The
						office plans and bills on the web, cleaners work from the app,
						customers get a link, and Xero keeps the accounts.
					</h2>

					<div
						className="home-map"
						role="img"
						aria-label="The office web app, the cleaners’ app and the customer portal all work from CleanOps. CleanOps sends invoices and timesheets to Xero, and payments come back."
					>
						<div className="home-map-side">
							<div className="home-node">
								<strong>Office</strong>
								<span>Quotes, schedule, review, invoices</span>
							</div>
							<div className="home-node">
								<strong>Cleaners</strong>
								<span>iPhone and Android app</span>
							</div>
							<div className="home-node">
								<strong>Customers</strong>
								<span>Portal from a link</span>
							</div>
						</div>
						<div className="home-map-wire" aria-hidden="true" />
						<div className="home-node home-node-core">
							<strong>CleanOps</strong>
							<span>One record per job</span>
						</div>
						<div className="home-map-wire" aria-hidden="true" />
						<div className="home-map-side">
							<div className="home-node home-node-xero">
								<XeroLogo />
								<span>
									<strong>Xero</strong>
									<span>Invoices out, payments back</span>
								</span>
							</div>
							<div className="home-node home-node-xero">
								<XeroLogo />
								<span>
									<strong>Xero Payroll</strong>
									<span>Timesheets, on Pro and Business</span>
								</span>
							</div>
						</div>
					</div>

					<div id="film" className="home-film">
						<div className="home-film-copy">
							<h3>
								<strong>Watch one job go through.</strong> {recording.seconds}{" "}
								seconds, recorded in CleanOps: the schedule, the cleaner’s
								phone, the review and the paid invoice.
							</h3>
							<StoreBadges size="sm" className="home-badges" />
							<p className="home-dark-note">
								The CleanOps app is free for cleaners invited by their company.
							</p>
						</div>
						<DemoVideo />
					</div>
				</div>
			</section>

			<section className="home-section">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>
							Made in {site.company.city} by {site.company.name}.
						</strong>{" "}
						A small New Zealand company, building CleanOps for the way work is
						done here.
					</h2>
					<ul className="home-columns">
						{promises.map((item) => (
							<li key={item.lead}>
								<p>
									<strong>{item.lead}</strong> {item.text}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="home-section home-tint">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Pay for the cleaners who use the app.</strong> Office logins
						are unlimited. Prices in NZD, excluding GST.
					</h2>
					<div className="price-cards">
						{plans.map((plan) => (
							<article
								key={plan.code}
								className={`price-card ${plan.code === trialPlan.code ? "is-featured" : ""}`}
							>
								{plan.code === trialPlan.code && (
									<span className="price-card-badge">
										The {site.trialDays}-day trial is on {plan.name}
									</span>
								)}
								<h3>{plan.name}</h3>
								<p className="price-card-audience">{planAudience[plan.code]}</p>
								<p className="price-card-price">
									<strong>{money(plan.monthly)}</strong>
									<span>/ month + GST</span>
								</p>
								<p className="price-card-seats">
									{plan.seats} cleaners included · {plan.storageGb} GB storage
								</p>
								<ButtonLink
									href={site.app.register}
									intent={
										plan.code === trialPlan.code ? "primary" : "secondary"
									}
									className="w-full"
									data-cta={`home-${plan.code.toLowerCase()}`}
								>
									Start free trial
								</ButtonLink>
							</article>
						))}
					</div>
					<p className="home-more-link">
						<MoreLink href="/pricing">Compare every feature</MoreLink>
					</p>
				</div>
			</section>

			<section className="home-section home-closing">
				<div className="home-frame home-closing-grid">
					<div>
						<h2>Ready to try it with next week’s jobs?</h2>
						<p>
							{site.trialDays} days on {trialPlan.name}, no credit card. Add a
							customer, book a job and send it to a cleaner’s phone on the first
							day.
						</p>
						<div className="home-actions">
							<ButtonLink href={site.app.register} size="lg" data-cta="closing">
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
							<strong>See what you’ll pay.</strong> Three plans, priced by the
							number of cleaners who use the app.
						</p>
						<MoreLink href="/pricing">Pricing</MoreLink>
					</div>
					<div className="home-closing-side">
						<p>
							<strong>Get set up.</strong> Invite your cleaners from Employees
							and connect Xero from Settings. The help page walks through both.
						</p>
						<MoreLink href="/help">Getting started</MoreLink>
					</div>
				</div>
			</section>
		</div>
	);
}
