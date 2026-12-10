import { createFileRoute } from "@tanstack/react-router";
import {
	DatabaseBackup,
	Download,
	KeyRound,
	LockKeyhole,
	Play,
	Server,
	SquareStack,
} from "lucide-react";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { Roster } from "#/components/hero-board";
import { JobRun } from "#/components/job-run";
import { Closing, Faq, MoreLink, Tick } from "#/components/marketing";
import { OpenCopy, Opening } from "#/components/opening";
import { PlanTag } from "#/components/plan-tag";
import { DesktopShot, PhoneClip, PhoneShot } from "#/components/screens";
import { homeFaq } from "#/content/faq";
import { type FeatureKey, money, plans } from "#/content/plans";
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

// The home page (DESIGN.md, "Five Inks"): what CleanOps is in one line, over one job run in five colours, quote to
// paid, with the review step to be tried. Then the one customer's sentence, and
// the rest of the job in the order it happens, each part beside one real piece of the product: the week's roster
// (its jobs can be dragged), the cleaners' app, the invoice in Xero, and the film of the whole thing. Then who is
// behind it and how the data is looked after, the three questions asked first, and the trial. Every step is on
// /product, the plans on /pricing, the rest of the questions on /help. All screens are the demo company Sparkle
// Cleaning (content/screens.ts); every claim matches /product, /app or the FAQ.

const cheapest = plans.reduce((low, plan) =>
	Number(plan.monthly) < Number(low.monthly) ? plan : low,
);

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

// The three people one job passes through, each with what they get. The facts are the product page's
// (routes/product.tsx).
type Fact = { text: string; plan?: FeatureKey };
const office: Fact[] = [
	{ text: "Quotes accepted or declined online, no login" },
	{ text: "Weekly, fortnightly or monthly jobs, booked weeks ahead" },
	{ text: "Cleaners confirm or decline each job in the app" },
];
const cleaners: Fact[] = [
	{ text: "Checklists, with photos required where you say" },
	{ text: "Works in basements and car parks with no signal" },
	{ text: "Cleaners see only their own jobs, no prices" },
];
const reviewFacts: Fact[] = [
	{ text: "Approve, or send back with a reason" },
	{ text: "Hide photos from the customer" },
	{ text: "Completion report emailed in your name" },
];
const moneyFacts: Fact[] = [
	{ text: "A Pay now link on every invoice; payments sync back" },
	{ text: "GST worked out for registered companies" },
	{
		text: "Approved hours as a CSV, or timesheets to Xero Payroll",
		plan: "xero_payroll",
	},
];

function Facts({ items, row }: { items: Fact[]; row?: boolean }) {
	return (
		<ul className={`facts ${row ? "facts-row" : ""}`}>
			{items.map((fact) => (
				<li key={fact.text}>
					<Tick />
					<span>
						{fact.text}
						{fact.plan && <PlanTag feature={fact.plan} />}
					</span>
				</li>
			))}
		</ul>
	);
}

function Home() {
	return (
		<>
			<Opening titleId="top-title" className="open-home">
				<OpenCopy>
					<h1 id="top-title">
						See the clean.
						<br />
						Then invoice.
					</h1>
					<div className="open-side">
						<p>
							Job management for New Zealand cleaning companies. Works with
							Xero.
						</p>
						<div className="actions">
							<ButtonLink href={site.app.register} size="lg" data-cta="hero">
								Start free trial
							</ButtonLink>
							<a href="#film" className="watch">
								<i aria-hidden="true">
									<Play />
								</i>
								Watch ({recording.seconds}s)
							</a>
						</div>
						<p className="note">
							{site.trialDays} days free. No credit card. From{" "}
							{money(cheapest.monthly)} a month + GST.
						</p>
					</div>
				</OpenCopy>
			</Opening>
			<JobRun />

			<figure className="quote-row">
				<figcaption className="quote-by">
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

			<section
				id="product"
				className="band"
				data-tone="roster"
				aria-labelledby="office-title"
			>
				<div className="band-head">
					<h2 id="office-title">Plan the week on one board.</h2>
					<p className="sec-lead">
						An accepted quote becomes a job on the roster.
					</p>
				</div>
				<div className="band-board">
					<Roster />
				</div>
				<Facts items={office} row />
			</section>

			<section
				className="band stage"
				data-tone="site"
				data-theme="dark"
				aria-labelledby="cleaners-title"
			>
				<div>
					<h2 id="cleaners-title">The job goes with the cleaner.</h2>
					<p className="sec-lead">
						One app for iPhone and Android. Free for the cleaners you invite.
					</p>
					<Facts items={cleaners} />
					<MoreLink href="/app">The CleanOps app</MoreLink>
				</div>
				<div className="stage-art">
					<div className="part-phones">
						<PhoneClip
							clip={fieldClips.job.ios}
							device="iphone"
							label="iPhone"
						/>
						<PhoneClip
							clip={fieldClips.checklist.android}
							device="android"
							label="Android"
						/>
					</div>
				</div>
			</section>

			<section
				className="band stage"
				data-tone="review"
				data-theme="dark"
				aria-labelledby="review-title"
			>
				<div>
					<h2 id="review-title">See every clean before you bill.</h2>
					<p className="sec-lead">
						Hours, photos and the checklist on one screen.
					</p>
					<Facts items={reviewFacts} />
				</div>
				<div className="stage-art">
					<DesktopShot {...screens.officeReview} />
				</div>
			</section>

			<section
				className="band stage"
				data-tone="paid"
				data-theme="dark"
				aria-labelledby="money-title"
			>
				<div>
					<h2 id="money-title">Approved work goes to Xero.</h2>
					<p className="sec-lead">
						CleanOps runs the work. Xero runs the money.
					</p>
					<Facts items={moneyFacts} />
				</div>
				<div className="stage-art">
					<div className="pair">
						<DesktopShot {...screens.cropInvoice} />
						<PhoneShot {...screens.invoiceEmail} />
					</div>
				</div>
			</section>

			<section
				id="film"
				className="band band-film"
				data-tone="quote"
				data-theme="dark"
				aria-labelledby="film-title"
			>
				<div className="band-head">
					<h2 id="film-title">Watch one job, quote to paid.</h2>
					<p className="sec-lead">
						{recording.seconds} seconds, recorded in CleanOps.{" "}
						<MoreLink href="/product">See every step</MoreLink>
					</p>
				</div>
				<DemoVideo />
			</section>

			<div>
				<section className="sec sec-row">
					<div>
						<h2>Your data, looked after.</h2>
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
								<a href={`mailto:${site.contact.email}`}>
									{site.contact.email}
								</a>
								<span>{site.contact.hours}</span>
							</div>
						</div>
					</div>
				</section>

				<section className="sec sec-row">
					<div>
						<h2>Questions owners ask first.</h2>
						<p className="sec-lead">The rest are on the help page.</p>
						<MoreLink href="/help">All questions</MoreLink>
					</div>
					<Faq items={homeFaq} />
				</section>

				<Closing />
			</div>
		</>
	);
}
