import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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

// The home page tells one job's way through CleanOps with the real screens, in plain sentences: who does what, and
// what they see. No icon grids, glows or stock people: the product and the specifics carry the page. Every detail in
// the copy is on the screen beside it (demo company Sparkle Cleaning, content/screens.ts).

const cheapest = plans.reduce((low, plan) =>
	Number(plan.monthly) < Number(low.monthly) ? plan : low,
);

// The plain facts a New Zealand owner checks first, in one line.
const facts = [
	"GST at 15%, in NZD",
	"NZ public holidays on the schedule",
	"Invoices and payroll to Xero",
	"iPhone and Android, works without signal",
	"Unlimited office logins",
];

// What else is in the product, said in a sentence each; the product page has the rest.
const more = [
	{
		title: "Quotes",
		text: "Fixed price or hourly. The customer accepts online and the quote becomes a job.",
	},
	{
		title: "Recurring jobs",
		text: "Weekly, fortnightly or monthly visits that book themselves. Skip or pause one without touching the rest.",
	},
	{
		title: "Hours and payroll",
		text: "Hours come from the app. Export them for payroll or send them to Xero Payroll.",
		plan: "Pro",
	},
	{
		title: "Complaints and rework",
		text: "Log what the customer raised, send someone back, and keep the record with the job.",
		plan: "Pro",
	},
];

function Shot({
	shot,
	caption,
	className = "",
	priority = false,
}: {
	shot: { src: string; alt: string; width: number; height: number };
	caption?: string;
	className?: string;
	priority?: boolean;
}) {
	return (
		<figure className={`home-shot ${className}`}>
			<div className="home-shot-frame">
				<img
					src={shot.src}
					alt={shot.alt}
					width={shot.width}
					height={shot.height}
					loading={priority ? "eager" : "lazy"}
					fetchPriority={priority ? "high" : undefined}
					decoding="async"
				/>
			</div>
			{caption && <figcaption>{caption}</figcaption>}
		</figure>
	);
}

function Home() {
	return (
		<div className="home">
			<section className="home-hero">
				<div className="marketing-container home-hero-grid">
					<div className="home-hero-copy">
						<p className="home-kicker">
							Job management for New Zealand cleaning companies
						</p>
						<h1>See every clean done before you send the invoice.</h1>
						<p className="home-hero-lead">
							Your cleaners tick the checklist and take the photos on their
							phones. You look it over, approve it, and the GST invoice is ready
							to send to Xero.
						</p>
						<div className="home-hero-actions">
							<ButtonLink href={site.app.register} size="lg" data-cta="hero">
								Start a {site.trialDays}-day free trial
							</ButtonLink>
							<a href="#film" className="home-link">
								Watch a job go through ({recording.seconds}s)
								<ArrowRight className="size-4" aria-hidden="true" />
							</a>
						</div>
						<p className="home-hero-note">
							No credit card. Plans from {money(cheapest.monthly)} a month +
							GST.
						</p>
					</div>
					<div className="home-hero-visual">
						<figure className="home-hero-phone">
							<PhoneShot {...screens.fieldChecklist} priority />
							<figcaption>
								The cleaner’s checklist. A camera marks the items that need a
								photo.
							</figcaption>
						</figure>
						<Shot
							shot={screens.cropReview}
							priority
							className="home-hero-review"
							caption="The office’s review: time on site, the photo and all 15 items."
						/>
					</div>
				</div>
			</section>

			<section className="home-facts" aria-label="At a glance">
				<ul className="marketing-container">
					{facts.map((fact) => (
						<li key={fact}>
							{fact === "Invoices and payroll to Xero" && <XeroLogo />}
							{fact}
						</li>
					))}
				</ul>
			</section>

			<section id="product" className="home-section">
				<div className="marketing-container">
					<header className="home-head">
						<h2>How a job goes through CleanOps</h2>
						<p>
							The office books it, the cleaner does it, the office checks it and
							bills it. One record the whole way, so nothing is typed twice.
						</p>
					</header>

					<article className="home-step">
						<div className="home-step-copy">
							<p className="home-step-label">Book</p>
							<h3>Put the week together on one screen.</h3>
							<p>
								Each cleaner is a row. You can see who has confirmed and which
								jobs nobody is going to yet. Recurring visits book themselves,
								and public holidays are marked before you plan over them.
							</p>
						</div>
						<Shot shot={screens.cropSchedule} className="home-step-visual" />
					</article>

					<article className="home-step home-step-flip">
						<div className="home-step-copy">
							<p className="home-step-label">Clean</p>
							<h3>The job, and its checklist, go with the cleaner.</h3>
							<p>
								The address, the access notes and the checklist are on their
								phone. Items that need a photo ask for one. No signal in the
								basement? It saves on the phone and catches up later.
							</p>
						</div>
						<div className="home-step-visual home-step-phones">
							<PhoneShot {...screens.fieldJob} />
						</div>
					</article>

					<article className="home-step">
						<div className="home-step-copy">
							<p className="home-step-label">Check and bill</p>
							<h3>Approve the job, and the invoice is already drafted.</h3>
							<p>
								An approved job goes to billing and its hours go to payroll. The
								invoice has a line per job and GST at 15%. It goes to Xero with
								a Pay now link, and the payment syncs back.
							</p>
							<p className="home-step-aside">
								<XeroLogo />
								Invoices, payments and payroll, connected to Xero.
							</p>
						</div>
						<Shot shot={screens.cropInvoice} className="home-step-visual" />
					</article>

					<div className="home-more">
						<h3>Also in CleanOps</h3>
						<dl>
							{more.map((item) => (
								<div key={item.title}>
									<dt>
										{item.title}
										{item.plan && (
											<span className="home-plan">{item.plan} plan</span>
										)}
									</dt>
									<dd>{item.text}</dd>
								</div>
							))}
						</dl>
						<a href="/product" className="home-link">
							Everything CleanOps does
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</div>
				</div>
			</section>

			<section className="home-section home-band">
				<div className="marketing-container home-app">
					<div className="home-app-copy">
						<h2>The CleanOps app is free for your cleaners.</h2>
						<p>
							Two weeks of jobs, each one to confirm or decline. The checklist,
							the photos and their hours. It keeps working where there is no
							signal.
						</p>
						<StoreBadges size="sm" className="home-app-badges" />
						<a href="/app" className="home-link">
							More about the app
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
						<div className="home-portal">
							<h3>
								And a page for your customers{" "}
								<span className="home-plan">Business plan</span>
							</h3>
							<p>
								They open a link to see their visits, reports, photos and
								invoices. No account needed.
							</p>
						</div>
					</div>
					<div className="home-app-phones">
						<PhoneShot {...screens.fieldSchedule} />
						<PhoneShot {...screens.portalVisits} />
					</div>
				</div>
			</section>

			<section id="film" className="home-section">
				<div className="marketing-container">
					<header className="home-head">
						<h2>Watch one job go through</h2>
						<p>
							{recording.seconds} seconds, recorded in CleanOps: the schedule,
							the cleaner’s phone, the review and the paid invoice.
						</p>
					</header>
					<div className="home-film">
						<DemoVideo />
					</div>
				</div>
			</section>

			<section className="home-section home-company">
				<div className="marketing-container home-company-grid">
					<div>
						<h2>
							Made in {site.company.city} by {site.company.name}.
						</h2>
						<p>
							We’re a small New Zealand company. When you email support, the
							people who build CleanOps read it and reply.
						</p>
						<p className="home-contact">
							<a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
							<span>{site.contact.hours}</span>
						</p>
					</div>
					<ul className="home-promises">
						<li>
							<strong>The prices are on this website.</strong> NZD, excluding
							GST. Change plan whenever you like.
						</li>
						<li>
							<strong>Your data is yours.</strong> Export it any time. If you
							stop paying, the account goes read-only, and we email before
							anything is deleted.
						</li>
						<li>
							<strong>Built for how it works here.</strong> 15% GST, New Zealand
							public holidays, and Xero for invoices and payroll.
						</li>
						<li className="home-promises-legal">
							{site.company.legalName} · <a href="/privacy">Privacy policy</a> ·{" "}
							<a href="/terms">Terms of service</a>
						</li>
					</ul>
				</div>
			</section>

			<section className="home-section home-band home-pricing-band">
				<div className="marketing-container">
					<header className="home-head">
						<h2>Prices</h2>
						<p>
							You pay for the cleaners who use the app. Office logins are
							unlimited. NZD, excluding GST.
						</p>
					</header>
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
					<p className="home-pricing-more">
						<a href="/pricing" className="home-link">
							Compare every feature
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</p>
				</div>
			</section>

			<section className="home-section home-closing">
				<div className="marketing-container">
					<h2>Try it with next week’s jobs.</h2>
					<p>
						{site.trialDays} days on {trialPlan.name}, no credit card. If you
						get stuck, email us and a person replies.
					</p>
					<div className="home-hero-actions">
						<ButtonLink href={site.app.register} size="lg" data-cta="closing">
							Start a {site.trialDays}-day free trial
						</ButtonLink>
						<a href={`mailto:${site.contact.email}`} className="home-link">
							Ask us a question first
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</div>
				</div>
			</section>
		</div>
	);
}
