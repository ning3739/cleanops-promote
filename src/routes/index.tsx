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
import {
	Film,
	JobStrip,
	Scene,
	SceneCopy,
	SceneObject,
	Station,
} from "#/components/film";
import { Roster } from "#/components/hero-board";
import { Closing, Faq, MoreLink, Tick } from "#/components/marketing";
import { PlanTag } from "#/components/plan-tag";
import { DesktopShot, PhoneClip, PhoneShot } from "#/components/screens";
import { homeFaq } from "#/content/faq";
import { job } from "#/content/film";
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

// The home page is one take (DESIGN.md): a film of one job, from the quote to the payment, and then the sheet. The
// film is five scenes over real footage of the work, each with one real screen and the job's state at that point:
// what CleanOps is beside this week's roster (there to be tried: its jobs can be dragged onto another person or day),
// the office planning the week, the cleaner on site, the office checking the clean and invoicing it, and the film of
// the whole thing once it is paid. One line, in the colour of the job's state, is drawn down the page as it scrolls
// and goes behind each screen; the job's own line fills in at the foot of the window. Then the sheet rises over the
// film: who is behind it and how the data is looked after, the three questions asked first, and the trial. The home
// page tells the story and nothing else: every step is on /product, the plans and what each adds on /pricing, the
// rest of the questions on /help. All screens are the demo company Sparkle Cleaning (content/screens.ts); every claim
// matches /product, /app or the FAQ.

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
const moneyFacts: Fact[] = [
	{ text: "Approve, or send back with a reason" },
	{ text: "Sent to Xero with a Pay now link; payments sync back" },
	{
		text: "Approved hours as a CSV, or timesheets to Xero Payroll",
		plan: "xero_payroll",
	},
];

function Facts({ items }: { items: Fact[] }) {
	return (
		<ul className="facts">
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
			<Film
				plates={["hero", "roster", "site", "review", "paid"]}
				className="film-rises"
			>
				<Scene
					plate="hero"
					state="quote"
					focusFrom={2}
					opens
					className="scene-hero"
					labelledBy="top-title"
				>
					<SceneCopy>
						<h1 id="top-title">Run your cleaning company from one board.</h1>
						<p>
							Quotes, the roster, the cleaners’ app, GST invoices through Xero
							and payroll hours, in one place. Built for New Zealand cleaning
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
							No credit card. Plans from {money(cheapest.monthly)} a month +
							GST.
						</p>
						<Station state="Quote accepted">
							Follow one job down the page: {job.number}, {job.customer}.
						</Station>
					</SceneCopy>
					<SceneObject>
						<div className="plane">
							<Roster />
						</div>
					</SceneObject>
				</Scene>

				<Scene
					id="product"
					plate="roster"
					state="confirmed"
					labelledBy="office-title"
				>
					<SceneCopy>
						<h2 id="office-title">Plan the week on one board.</h2>
						<p>
							A quote your customer accepts from a link becomes a job on the
							roster.
						</p>
						<Facts items={office} />
						<Station state="Confirmed">
							{job.when}, {job.who}
						</Station>
					</SceneCopy>
					<SceneObject threadTo=".desktop-shot" thread={0.36}>
						<div className="pair">
							<DesktopShot {...screens.cropSchedule} />
							<PhoneShot {...screens.quotePhone} />
						</div>
					</SceneObject>
				</Scene>

				<Scene plate="site" state="run" labelledBy="cleaners-title">
					<SceneCopy>
						<h2 id="cleaners-title">The job goes with the cleaner.</h2>
						<p>
							One app for iPhone and Android, free for the cleaners you invite.
						</p>
						<Facts items={cleaners} />
						<Station state="In progress">
							On site from 11:00, checklist and photos as she goes
						</Station>
					</SceneCopy>
					<SceneObject threadTo=".device-android" thread={0.84}>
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
					</SceneObject>
				</Scene>

				<Scene plate="review" state="review" labelledBy="money-title">
					<SceneCopy>
						<h2 id="money-title">
							See every clean done before you send the invoice.
						</h2>
						<p>
							Hours, photos and the checklist on one screen. Approve it, and the
							GST invoice goes out through Xero.
						</p>
						<Facts items={moneyFacts} />
						<Station state="To review" then="Approved">
							Checklist {job.checklist}, {job.photos} photos, {job.onSite} on
							site
						</Station>
						<figure className="scene-quote">
							<blockquote>
								<p>
									“If I need to check a clean, I just open the job and look at
									the photos. Saves me chasing them up.”
								</p>
							</blockquote>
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
									<a href="https://fivestarscleaning.co.nz/">
										Five Stars Cleaning
									</a>
								</span>
							</figcaption>
						</figure>
					</SceneCopy>
					<SceneObject threadTo=".device" thread={0.5}>
						<div className="pair">
							<DesktopShot {...screens.cropInvoice} />
							<PhoneShot {...screens.invoiceEmail} />
						</div>
					</SceneObject>
				</Scene>

				<Scene id="film" plate="paid" state="paid" labelledBy="film-title">
					<SceneCopy>
						<h2 id="film-title">Watch one job go from quote to paid.</h2>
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
						<Station state="Paid">{job.invoice}, through Xero</Station>
						<MoreLink href="/product">See every step</MoreLink>
					</SceneCopy>
					<SceneObject thread={0.3}>
						<DemoVideo />
					</SceneObject>
				</Scene>

				<JobStrip />
			</Film>

			<div className="rise">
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
