import { createFileRoute } from "@tanstack/react-router";
import {
	DatabaseBackup,
	Download,
	KeyRound,
	LockKeyhole,
	MapPin,
	Play,
	Server,
	SquareStack,
} from "lucide-react";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { Roster } from "#/components/hero-board";
import { Closing, Faq, MoreLink, Tick } from "#/components/marketing";
import { PlanTag } from "#/components/plan-tag";
import { DesktopShot, PhoneClip, PhoneShot } from "#/components/screens";
import { XeroLogo } from "#/components/xero-logo";
import { homeFaq } from "#/content/faq";
import {
	type FeatureKey,
	money,
	planAudience,
	plans,
	trialPlan,
} from "#/content/plans";
import { fieldClips, recording, screens } from "#/content/screens";
import {
	filmJsonLd,
	pageHead,
	softwareJsonLd,
	websiteJsonLd,
} from "#/content/seo";
import { site } from "#/site";

export const Route = createFileRoute("/")({
	head: () => ({
		...pageHead(
			"/",
			"CleanOps — job management for New Zealand cleaning companies",
			"Schedule cleaning jobs, collect photos and hours, and prepare GST invoices. Job management for New Zealand cleaning companies, connected to Xero.",
			{ jsonLd: [websiteJsonLd, softwareJsonLd, filmJsonLd] },
		),
	}),
	component: Home,
});

// The home page is the board on the wall (DESIGN.md), and it says one thing at a time: what CleanOps is beside this
// week's roster, a customer's word for it, the film, then the three people it serves (the office, the cleaner, whoever
// sends the invoice) each with one real screen, what the bigger plans add, the prices as a ruled table, who is behind
// it, the questions, and the trial. Nothing on it plays by itself but the phones; the roster is there to be tried: its jobs can
// be dragged onto another person or day. The step-by-step account and how the parts connect are on /product. All screens are the demo company Sparkle
// Cleaning (content/screens.ts); every claim matches /product, /app or the FAQ.

const cheapest = plans.reduce((low, plan) =>
	Number(plan.monthly) < Number(low.monthly) ? plan : low,
);

// What the Pro and Business plans add, each a bold lead and a plain sentence. Facts as on /product.
const extras: { lead: string; text: string; plan: FeatureKey }[] = [
	{
		lead: "Billing periods.",
		text: "One invoice per customer per week, fortnight or month.",
		plan: "periodic_billing",
	},
	{
		lead: "Profit by job.",
		text: "Revenue, labour and materials for every job.",
		plan: "reports",
	},
	{
		lead: "Complaints and rework.",
		text: "Rework is its own job, not charged by default.",
		plan: "service_issues",
	},
	{
		lead: "Vans and equipment.",
		text: "Who holds what, and when the WOF is due.",
		plan: "assets",
	},
	{
		lead: "A page for your customers.",
		text: "Past visits, photos and invoices, from a link.",
		plan: "customer_portal",
	},
	{
		lead: "Live map.",
		text: "Who is on duty and whether they have reached the job.",
		plan: "gps",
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

// The three people one job passes through, each with what they get and one real screen. The facts are the product
// page's (routes/product.tsx).
const parts: {
	id: string;
	title: string;
	lead: string;
	facts: { text: string; plan?: FeatureKey }[];
	art: React.ReactNode;
}[] = [
	{
		id: "office",
		title: "Plan the week on one board.",
		lead: "A quote your customer accepts from a link becomes a job on the roster.",
		facts: [
			{ text: "Quotes accepted or declined online, no login" },
			{ text: "Weekly, fortnightly or monthly jobs, booked weeks ahead" },
			{ text: "Cleaners confirm or decline each job in the app" },
		],
		art: (
			<div className="pair">
				<DesktopShot {...screens.cropSchedule} />
				<PhoneShot {...screens.quotePhone} />
			</div>
		),
	},
	{
		id: "cleaners",
		title: "The job goes with the cleaner.",
		lead: "One app for iPhone and Android, free for the cleaners you invite.",
		facts: [
			{ text: "Checklists, with photos required where you say" },
			{ text: "Works in basements and car parks with no signal" },
			{ text: "Cleaners see only their own jobs, no prices" },
		],
		art: (
			<div className="part-phones">
				<PhoneClip clip={fieldClips.job.ios} device="iphone" label="iPhone" />
				<PhoneClip
					clip={fieldClips.checklist.android}
					device="android"
					label="Android"
				/>
			</div>
		),
	},
	{
		id: "money",
		title: "See every clean done before you send the invoice.",
		lead: "Hours, photos and the checklist on one screen. Approve it, and the GST invoice goes out through Xero.",
		facts: [
			{ text: "Approve, or send back with a reason" },
			{ text: "Sent to Xero with a Pay now link; payments sync back" },
			{
				text: "Approved hours as a CSV, or timesheets to Xero Payroll",
				plan: "xero_payroll",
			},
		],
		art: (
			<div className="pair">
				<DesktopShot {...screens.cropInvoice} />
				<PhoneShot {...screens.invoiceEmail} />
			</div>
		),
	},
];

function Home() {
	return (
		<>
			<section className="hero">
				<div className="hero-copy">
					<h1>Run your cleaning company from one board.</h1>
					<p className="hero-lead">
						Quotes, the roster, the cleaners’ app, GST invoices through Xero and
						payroll hours, in one place. Built for New Zealand cleaning
						companies.
					</p>
					<div className="actions">
						<ButtonLink href={site.app.register} size="lg" data-cta="hero">
							Start a {site.trialDays}-day free trial
						</ButtonLink>
						<a href="#film" className="watch">
							<i aria-hidden="true">
								<Play />
							</i>
							Watch the overview ({recording.seconds}s)
						</a>
					</div>
					<p className="note">
						No credit card. Plans from {money(cheapest.monthly)} a month + GST.
					</p>
					<ul className="proof">
						<li>
							<XeroLogo />
							Connects to Xero
						</li>
						<li>
							<LockKeyhole aria-hidden="true" />
							Encrypted, hosted on AWS in Sydney
						</li>
						<li>
							<MapPin aria-hidden="true" />
							New Zealand–based support
						</li>
					</ul>
				</div>
				<Roster />
			</section>

			<figure className="quote-row">
				<figcaption className="quote-by">
					<span className="quote-logo">
						<img
							src="/brands/five-stars-cleaning.webp"
							alt=""
							width={1536}
							height={1024}
							loading="lazy"
							decoding="async"
						/>
					</span>
					<span>
						<b>Megan</b>, Owner
						<br />
						<a href="https://fivestarscleaning.co.nz/">Five Stars Cleaning</a>
					</span>
				</figcaption>
				<blockquote>
					<p>
						“If I need to check a clean, I just open the job and look at the
						photos. Saves me chasing them up.”
					</p>
				</blockquote>
			</figure>

			<section id="film" className="panel film">
				<div>
					<h2>Watch one job go from quote to paid.</h2>
					<p>{recording.seconds} seconds, recorded in CleanOps.</p>
					<ul className="ticks">
						<li>
							<Tick />A quote accepted on the customer’s phone
						</li>
						<li>
							<Tick />
							The clean checked from its photos and hours
						</li>
						<li>
							<Tick />
							The invoice paid through Xero
						</li>
					</ul>
				</div>
				<DemoVideo />
			</section>

			<section id="product" className="sec">
				<div className="sec-head">
					<h2>Everything from the quote to the payment.</h2>
					<p className="sec-lead">
						One system for the office, the cleaners and your customers.
					</p>
				</div>
				{parts.map((part) => (
					<div key={part.id} className="stage part">
						<div>
							<h3>{part.title}</h3>
							<p className="sec-lead">{part.lead}</p>
							<ul className="facts">
								{part.facts.map((fact) => (
									<li key={fact.text}>
										<Tick />
										<span>
											{fact.text}
											{fact.plan && <PlanTag feature={fact.plan} />}
										</span>
									</li>
								))}
							</ul>
						</div>
						<div className="stage-art">{part.art}</div>
					</div>
				))}
				<p className="sec-more">
					<MoreLink href="/product">See every step</MoreLink>
				</p>
			</section>

			<section className="sec">
				<div className="sec-head">
					<h2>More as you grow.</h2>
					<p className="sec-lead">On the Pro and Business plans.</p>
				</div>
				<ul className="also">
					{extras.map((item) => (
						<li key={item.lead}>
							<p>
								<strong>{item.lead}</strong> {item.text}
								<PlanTag feature={item.plan} long />
							</p>
						</li>
					))}
				</ul>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Priced by team size.</h2>
					<p className="sec-lead">
						Office logins are free. NZD, excluding GST.
					</p>
					<MoreLink href="/pricing">Compare every feature</MoreLink>
				</div>
				<table className="price-table">
					<caption className="sr-only">CleanOps plans and prices</caption>
					<thead>
						<tr>
							<th scope="col">Plan</th>
							<th scope="col">A month</th>
							<th scope="col">Included</th>
							<th scope="col">
								<span className="sr-only">Start</span>
							</th>
						</tr>
					</thead>
					<tbody>
						{plans.map((plan) => (
							<tr key={plan.code}>
								<th scope="row">
									{plan.name}
									<small>{planAudience[plan.code]}</small>
									{plan.code === trialPlan.code && (
										<span className="tag tag-tape">
											The {site.trialDays}-day trial is on {plan.name}
										</span>
									)}
									{plan.features.includes("customer_portal") && (
										<span className="tag tag-brand">
											Adds the customer page
										</span>
									)}
								</th>
								<td>
									<span className="amount">{money(plan.monthly)}</span>
									<span>/ month + GST</span>
								</td>
								<td className="incl">
									<b>{plan.seats} cleaners</b> included · {plan.storageGb} GB
									storage
								</td>
								<td>
									<ButtonLink
										href={site.app.register}
										intent={
											plan.code === trialPlan.code ? "primary" : "secondary"
										}
										data-cta={`home-${plan.code.toLowerCase()}`}
									>
										Start free trial
									</ButtonLink>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Your customers’ information, looked after.</h2>
					<p className="sec-lead">
						Made and supported by {site.company.name} in {site.company.city},
						New Zealand.
					</p>
				</div>
				<div>
					<ul className="rows">
						{trust.map(({ icon: Icon, lead, text }) => (
							<li key={lead}>
								<span className="glyph" aria-hidden="true">
									<Icon />
								</span>
								<p>
									<strong>{lead}</strong> {text}
								</p>
							</li>
						))}
					</ul>
					<div className="trust-foot">
						<MoreLink href="/privacy">Read the privacy policy</MoreLink>
						{/* AWS's own logo, unaltered, from aws.amazon.com/co-marketing: AWS customers may show it to say their
						    service runs on AWS (aws.amazon.com/trademark-guidelines, sections 3a and 9). It stands alone with
						    space around it. Dark type on light, white type on dark. */}
						<div className="aws-badge-group">
							<a
								href="https://aws.amazon.com/what-is-cloud-computing"
								className="aws-badge"
							>
								<img
									src="/badges/powered-by-aws.png"
									alt="Powered by AWS"
									width={100}
									height={36}
									loading="lazy"
									className="aws-badge-light"
								/>
								<img
									src="/badges/powered-by-aws-white.png"
									alt="Powered by AWS"
									width={100}
									height={36}
									loading="lazy"
									className="aws-badge-dark"
								/>
							</a>
							<p>
								Amazon Web Services, AWS and the Powered by AWS logo are
								trademarks of Amazon.com, Inc. or its affiliates.
							</p>
						</div>
					</div>
					<div className="founder-row">
						<figure className="founder">
							<blockquote>
								<p>
									“I built CleanOps because I wanted checking a finished clean
									to be as simple as opening the job. When the office is ready
									to invoice, the hours and photos should already be there.”
								</p>
							</blockquote>
							<figcaption>
								<span className="founder-author">
									<span className="founder-avatar">
										<img
											src="/brands/cleanops-founder-avatar.webp"
											alt=""
											width={576}
											height={768}
											loading="lazy"
											decoding="async"
										/>
									</span>
									<span>
										<b>Barry</b>, Founder of CleanOps
									</span>
								</span>
							</figcaption>
						</figure>
						<div className="contact">
							<p>Talk to the people who build it</p>
							<a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
							<span>{site.contact.hours}</span>
						</div>
					</div>
				</div>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Questions owners ask.</h2>
					<p className="sec-lead">Anything else, email us.</p>
					<MoreLink href="/help">Help and setup</MoreLink>
				</div>
				<Faq items={homeFaq} />
			</section>

			<Closing />
		</>
	);
}
