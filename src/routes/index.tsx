import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowLeft,
	ArrowRight,
	ChevronRight,
	DatabaseBackup,
	Download,
	KeyRound,
	LockKeyhole,
	MapPin,
	Server,
	SquareStack,
} from "lucide-react";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { GradientCanvas } from "#/components/gradient-canvas";
import { type FlowStep, HomeFlow } from "#/components/home-flow";
import { PlanTag } from "#/components/plan-tag";
import { PhoneShot } from "#/components/screens";
import { Faq } from "#/components/section";
import { StoreBadges } from "#/components/store-badges";
import { XeroLogo } from "#/components/xero-logo";
import { homeFaq } from "#/content/faq";
import {
	type FeatureKey,
	money,
	planAudience,
	plans,
	trialPlan,
} from "#/content/plans";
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
	{ value: "15%", label: "GST on every invoice" },
	{
		value: money(cheapest.monthly),
		label: "a month, smallest plan",
	},
	{
		value: `${site.trialDays} days`,
		label: "free trial, no card",
	},
	{ value: "Unlimited", label: "office logins" },
];

// The parts of CleanOps that are not a step above, each a bold lead and a plain sentence.
const more: { lead: string; text: string; plan?: FeatureKey }[] = [
	{
		lead: "Recurring jobs.",
		text: "They book themselves weeks ahead.",
	},
	{
		lead: "Hours for payroll.",
		text: "Checked, then sent to Xero Payroll.",
		plan: "xero_payroll",
	},
	{
		lead: "Vans and equipment.",
		text: "Who holds what, and when the WOF is due.",
		plan: "assets",
	},
];

// How your data is looked after, word for word from the privacy policy (routes/privacy.tsx, sections 7 to 9).
const trust = [
	{
		icon: Server,
		lead: "Hosted in Sydney.",
		text: "On Amazon Web Services in Australia, delivered through Cloudflare.",
	},
	{
		icon: LockKeyhole,
		lead: "Encrypted.",
		text: "In transit and at rest. Door codes and the Xero connection are encrypted again.",
	},
	{
		icon: KeyRound,
		lead: "Two-step sign-in.",
		text: "For every office login. Sign-in links are single-use and short-lived.",
	},
	{
		icon: SquareStack,
		lead: "Kept apart.",
		text: "Each company’s information is separate from every other company’s.",
	},
	{
		icon: DatabaseBackup,
		lead: "Backed up daily.",
		text: "Backups are kept 14 days, and restores are tested.",
	},
	{
		icon: Download,
		lead: "Yours to take.",
		text: "Export any time. If you stop paying, the account goes read-only first.",
	},
];

type Shot = { src: string; alt: string; width: number; height: number };

// A window onto the part of a screen that matters: the screen is drawn at `zoom` of the window's width and moved by
// `x` and `y` (percentages of the window's width), and the window is cut off by the bottom of the stage.
function Scene({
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

function Phone({ shot }: { shot: Shot }) {
	return (
		<div className="home-flow-phone">
			<PhoneShot {...shot} />
		</div>
	);
}

// One job from the quote to the payment, then what Pro and Business add. The facts are the product page's
// (routes/product.tsx), and every screen is the real one.
const flow: FlowStep[] = [
	{
		id: "quote",
		label: "Quote",
		lead: "Quotes customers accept online.",
		text: "Accepted quotes become jobs.",
		facts: [
			"Service catalogue with prices per line",
			"Accept or decline from a link, no login",
			"Becomes a one-off or a recurring job",
		],
		tint: "info",
		art: <Scene shot={feat.quotes} zoom="132%" y="-10%" />,
	},
	{
		id: "schedule",
		label: "Schedule",
		lead: "Plan the week on one screen.",
		text: "One row per cleaner.",
		facts: [
			"Weekly, fortnightly or monthly, booked weeks ahead",
			"Pause a customer or skip a visit",
			"Cleaners confirm or decline each job in the app",
		],
		tint: "brand",
		art: <Scene shot={screens.cropSchedule} zoom="135%" y="-3%" />,
	},
	{
		id: "clean",
		label: "Clean",
		lead: "The job goes with the cleaner.",
		text: "iPhone and Android, even with no signal.",
		facts: [
			"Required photos on checklist items",
			"Works in basements and car parks with no signal",
			"Cleaners see only their own jobs, no prices",
		],
		tint: "brand",
		art: <Phone shot={screens.fieldJob} />,
	},
	{
		id: "check",
		label: "Check",
		lead: "Check every clean, then approve.",
		text: "Hours, photos and checklist on one screen.",
		facts: [
			"Approve or send back with a reason",
			"Hide photos from the customer",
			"Completion report emailed in your name",
		],
		tint: "ok",
		art: <Scene shot={screens.cropReview} zoom="104%" x="-2%" />,
	},
	{
		id: "invoice",
		label: "Get paid",
		lead: "GST invoices through Xero.",
		text: "Payments sync back.",
		facts: [
			"GST calculated for registered companies",
			"Sent to Xero with a Pay now link",
			"Void and reissue to correct an invoice",
		],
		tint: "ok",
		art: <Scene shot={screens.cropInvoice} zoom="135%" x="-2%" y="-2%" />,
	},
	{
		id: "rework",
		label: "Rework",
		lead: "Complaints and rework, tracked.",
		text: "The original job and invoice stay as they were.",
		facts: [
			"Log a complaint from the portal, the app or the office",
			"Rework is a new job, not charged by default",
			"Rework rate and most-reported places",
		],
		plan: "service_issues",
		tint: "warn",
		art: <Scene shot={feat.issues} zoom="115%" />,
	},
	{
		id: "portal",
		label: "Customers",
		lead: "A page for your customers.",
		text: "Opens from a link, no account needed.",
		facts: [
			"Past visits and their photos",
			"Invoices, what is due and how to pay",
			"Report a problem with a visit",
		],
		plan: "customer_portal",
		tint: "info",
		art: <Phone shot={screens.portalVisits} />,
	},
];

// One party in the map, with what it sends to the right and what comes back to it from the right.
function MapNode({
	name,
	note,
	right,
	left,
	xero = false,
	children,
}: {
	name: string;
	note: string;
	right: string;
	left?: string;
	xero?: boolean;
	children?: React.ReactNode;
}) {
	return (
		<div className="home-node">
			<span className="home-port" aria-hidden="true" />
			<div className="home-node-name">
				{xero && <XeroLogo />}
				<span>
					<strong>{name}</strong>
					<span>{note}</span>
				</span>
			</div>
			<ul className="home-node-flows">
				<li>
					<ArrowRight className="home-flow-icon" aria-hidden="true" />
					<span className="sr-only">
						{xero ? "From CleanOps:" : "To CleanOps:"}
					</span>
					{right}
				</li>
				{left && (
					<li className="home-flow-back">
						<ArrowLeft className="home-flow-icon" aria-hidden="true" />
						<span className="sr-only">
							{xero ? "To CleanOps:" : "From CleanOps:"}
						</span>
						{left}
					</li>
				)}
			</ul>
			{children}
		</div>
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
					<h1>
						<strong>See every clean done before you send the invoice.</strong>{" "}
						Job management for New Zealand cleaning companies, connected to
						Xero.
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
					<ul className="home-proof">
						<li>
							<XeroLogo />
							Connects to Xero
						</li>
						<li>
							<LockKeyhole className="size-4" aria-hidden="true" />
							Encrypted, hosted in Australia
						</li>
						<li>
							<MapPin className="size-4" aria-hidden="true" />
							Made in {site.company.city}, New Zealand
						</li>
					</ul>

					<div className="home-stage">
						<GradientCanvas />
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
						system for the office, the cleaners and your customers.
					</h2>

					<HomeFlow steps={flow} />

					<ul className="home-columns">
						{more.map((item) => (
							<li key={item.lead}>
								<p>
									<strong>{item.lead}</strong> {item.text}
									{item.plan && <PlanTag feature={item.plan} long />}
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
						<strong>How it fits together.</strong> Office on the web, cleaners
						on the app, customers on a link.
					</h2>

					<div className="home-map">
						<div className="home-map-side home-map-in">
							<MapNode
								name="Office"
								note="The web app"
								right="Quotes, schedule, approvals"
								left="Photos, hours, issues"
							/>
							<MapNode
								name="Cleaners"
								note="iPhone and Android app, free for cleaners you invite"
								right="Checklists, photos, hours"
								left="Two weeks of jobs"
							>
								<StoreBadges size="sm" className="home-node-badges" />
							</MapNode>
							<MapNode
								name="Customers"
								note="From a link, no login"
								right="Quote replies, complaints"
								left="Visits, photos, invoices"
							/>
						</div>
						<div
							className="home-map-wire home-map-wire-in"
							aria-hidden="true"
						/>
						<div className="home-node home-node-core">
							<strong>CleanOps</strong>
							<span>One record per job</span>
							<ul className="home-core-records">
								{[
									"Quotes",
									"Jobs",
									"Checklists",
									"Photos",
									"Hours",
									"Invoices",
								].map((record) => (
									<li key={record}>{record}</li>
								))}
							</ul>
						</div>
						<div
							className="home-map-wire home-map-wire-out"
							aria-hidden="true"
						/>
						<div className="home-map-side home-map-out">
							<MapNode
								name="Xero"
								note="Accounting"
								right="Invoices"
								left="Payments"
								xero
							/>
							<MapNode
								name="Xero Payroll"
								note="On Pro and Business"
								right="Timesheets"
								xero
							/>
						</div>
					</div>

					<ul className="home-map-legend">
						<li>
							<span className="home-legend-work" aria-hidden="true" />
							Work, invoices and timesheets
						</li>
						<li>
							<span className="home-legend-pay" aria-hidden="true" />
							Payments coming back from Xero
						</li>
					</ul>

					<div id="film" className="home-film">
						<div className="home-film-copy">
							<h3>
								<strong>Watch one job go through.</strong> {recording.seconds}{" "}
								seconds, recorded in CleanOps.
							</h3>
						</div>
						<DemoVideo />
					</div>
				</div>
			</section>

			<section className="home-section">
				<div className="home-frame">
					<div className="home-trust-head">
						<h2 className="home-title">
							<strong>
								Made in {site.company.city} by {site.company.name}.
							</strong>{" "}
							Here is how your customers’ information is looked after.
						</h2>
						<div className="home-contact">
							<p>Talk to the people who build it</p>
							<a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
							<span>{site.contact.hours}</span>
						</div>
					</div>
					<ul className="home-trust">
						{trust.map(({ icon: Icon, lead, text }) => (
							<li key={lead}>
								<Icon className="home-trust-icon" aria-hidden="true" />
								<p>
									<strong>{lead}</strong> {text}
								</p>
							</li>
						))}
					</ul>
					<p className="home-more-link">
						<MoreLink href="/privacy">Read the privacy policy</MoreLink>
					</p>
				</div>
			</section>

			<section className="home-section home-tint">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Pay per cleaner.</strong> Office logins are free. NZD,
						excluding GST.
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
								{plan.features.includes("customer_portal") && (
									<span className="price-card-badge price-card-badge-quiet">
										Adds the customer page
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

			<section className="home-section">
				<div className="home-frame home-faq">
					<div>
						<h2 className="home-title">
							<strong>Questions owners ask.</strong> Anything else, email us.
						</h2>
						<MoreLink href="/help">Help and setup</MoreLink>
					</div>
					<Faq items={homeFaq} />
				</div>
			</section>

			<section className="home-section home-closing">
				<GradientCanvas className="home-closing-canvas" />
				<div className="home-frame home-closing-grid">
					<div>
						<h2>Try it with next week’s jobs.</h2>
						<p>
							{site.trialDays} days on {trialPlan.name}, no credit card.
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
				</div>
			</section>
		</div>
	);
}
