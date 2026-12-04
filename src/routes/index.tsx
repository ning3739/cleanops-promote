import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowRight,
	CalendarDays,
	Camera,
	Check,
	Clock,
	Download,
	FileSignature,
	LifeBuoy,
	MapPin,
	MessageSquareWarning,
	Play,
	ReceiptText,
	Repeat,
	Smartphone,
	Users,
} from "lucide-react";
import { BrowserFrame } from "#/components/browser-frame";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { FeatureExplorer } from "#/components/feature-explorer";
import { PhoneShot } from "#/components/screens";
import { SectionHead } from "#/components/section-head";
import { ShotDemo } from "#/components/shot-demo";
import { StoreBadges } from "#/components/store-badges";
import { TrialCallout } from "#/components/trial-callout";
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

const workflow = [
	{
		id: "home-schedule",
		href: "/product#plan",
		link: "Scheduling & recurring jobs",
		step: "Scheduling",
		title: "",
		lead: "Assign one-off and recurring jobs, and see the week by cleaner.",
		visual: <ShotDemo shot={screens.officeSchedule} demo="schedule" />,
	},
	{
		id: "home-review",
		href: "/product#check",
		link: "Checklists & job review",
		step: "Checklists & job review",
		title: "",
		lead: "Check the checklist, photos and hours, then approve.",
		visual: (
			<ShotDemo
				shot={screens.cropReview}
				demo="review"
				className="review-preview"
			/>
		),
	},
	{
		id: "home-invoices",
		href: "/product#bill",
		link: "Invoicing & Xero",
		step: "Invoicing & Xero",
		title: "",
		lead: "Approval creates a draft GST invoice. Send it and sync to Xero.",
		visual: <ShotDemo shot={screens.cropInvoice} demo="invoice" />,
	},
];

// What every customer gets, stated plainly: no logos or numbers we cannot back up.
const facts = [
	{ icon: ReceiptText, title: "GST invoices", text: "15% GST, in NZD" },
	{ icon: XeroLogo, title: "Connected to Xero", text: "Invoices and payroll" },
	{ icon: Smartphone, title: "iPhone & Android", text: "Works offline" },
	{ icon: Users, title: "Unlimited office logins", text: "On every plan" },
];

const features = [
	{
		icon: FileSignature,
		title: "Quotes",
		text: "Fixed price or hourly. Customers accept online, and the quote becomes a job.",
	},
	{
		icon: Repeat,
		title: "Recurring jobs",
		text: "Weekly, fortnightly or monthly visits, booked automatically. Pause or skip any visit.",
	},
	{
		icon: CalendarDays,
		title: "Scheduling",
		text: "The week by cleaner, with confirmations and public holidays.",
	},
	{
		icon: Camera,
		title: "Checklists & photos",
		text: "Required photos and checklist items, checked before approval.",
	},
	{
		icon: Clock,
		title: "Hours & payroll",
		text: "Hours from the app, exported for payroll or sent to Xero Payroll.",
		plan: "Pro",
	},
	{
		icon: MessageSquareWarning,
		title: "Complaints & rework",
		text: "Log complaints and track rework to completion.",
		plan: "Pro",
	},
];

// Promises the product already keeps (content/faq.ts and the pricing page), said in a sentence each.
const trust = [
	{
		icon: LifeBuoy,
		title: "Support from the team",
		text: "Questions go straight to the people who build CleanOps.",
	},
	{
		icon: Download,
		title: "Your data stays yours",
		text: "Export any time. If you stop paying, the account goes read-only and we email before deleting anything.",
	},
	{
		icon: ReceiptText,
		title: "Prices you can see",
		text: "All prices are public, in NZD excluding GST. Change plan any time.",
	},
	{
		icon: MapPin,
		title: "Made for New Zealand",
		text: "15% GST, NZ public holidays, and invoices and hours sent to Xero.",
	},
];

function Home() {
	return (
		<>
			<section className="hero">
				<div className="marketing-container hero-copy">
					<p className="section-label">
						Job management for New Zealand cleaning companies
					</p>
					<h1>
						Schedule, check and invoice <em>every cleaning job.</em>
					</h1>
					<p className="hero-description">
						Jobs, checklists, photos and hours in one place, with GST invoices
						sent to Xero. For the office and your cleaners.
					</p>
					<div className="hero-actions">
						<ButtonLink href={site.app.register} size="lg" data-cta="hero">
							Start free trial
							<ArrowRight className="size-4" aria-hidden="true" />
						</ButtonLink>
						<ButtonLink href="#demo" size="lg" intent="secondary">
							<Play className="size-4" aria-hidden="true" />
							Watch the demo
						</ButtonLink>
					</div>
					<p className="trial-note">
						{site.trialDays} days free on {trialPlan.name}. No credit card
						required.
					</p>
					{/* Things a visitor can check for themselves: the Xero connection and the live store listings. */}
					<div className="hero-proof">
						<span className="hero-proof-xero">
							<XeroLogo />
							<span>
								Connected to Xero
								<span>Invoices, payments and payroll</span>
							</span>
						</span>
						<StoreBadges size="sm" />
					</div>
				</div>
				<div className="marketing-container hero-stage">
					<BrowserFrame {...screens.officeToday} priority />
					<PhoneShot {...screens.fieldToday} priority className="hero-phone" />
				</div>
			</section>

			<section className="facts-strip" aria-label="At a glance">
				<ul className="marketing-container">
					{facts.map((fact) => (
						<li key={fact.title}>
							<span className="fact-icon">
								{fact.icon === XeroLogo ? (
									<XeroLogo />
								) : (
									<fact.icon className="size-5" aria-hidden="true" />
								)}
							</span>
							<span>
								<strong>{fact.title}</strong>
								{fact.text}
							</span>
						</li>
					))}
				</ul>
			</section>

			<section id="product" className="site-section workflow-section">
				<div className="marketing-container">
					<SectionHead
						label="How it works"
						title="From schedule to invoice."
						lead="One job record from booking to payment."
					/>
					<FeatureExplorer items={workflow} />
				</div>
			</section>

			<section className="site-section features-section">
				<div className="marketing-container">
					<SectionHead label="Features" title="Everything the office needs.">
						<a href="/product" className="text-link">
							Explore the product
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</SectionHead>
					<ul className="feature-grid">
						{features.map((feature) => (
							<li key={feature.title}>
								<span className="feature-icon">
									<feature.icon className="size-5" aria-hidden="true" />
								</span>
								<h3>
									{feature.title}
									{feature.plan && (
										<span className="plan-tag">{feature.plan}</span>
									)}
								</h3>
								<p>{feature.text}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="site-section surfaces-section">
				<div className="marketing-container">
					<SectionHead
						label="Beyond the office"
						title="For your cleaners and customers."
					/>
					<div className="bento">
						<article className="bento-card">
							<div className="bento-copy">
								<h3>The CleanOps app</h3>
								<p>
									Job details, checklists and hours on iPhone and Android. Works
									offline.
								</p>
								<ul className="check-list">
									<li>
										<Check aria-hidden="true" />
										Confirm or decline jobs
									</li>
									<li>
										<Check aria-hidden="true" />
										No customer prices shown
									</li>
								</ul>
								<a href="/app" className="text-link">
									See the CleanOps app
									<ArrowRight className="size-4" aria-hidden="true" />
								</a>
							</div>
							<div className="bento-phones">
								<PhoneShot {...screens.fieldJob} />
								<PhoneShot {...screens.fieldChecklist} />
							</div>
						</article>
						<article className="bento-card">
							<div className="bento-copy">
								<h3>
									Customer portal <span className="plan-tag">Business</span>
								</h3>
								<p>
									Customers see visits, reports, photos and invoices from a
									link. No account needed.
								</p>
								<a href="/pricing" className="text-link">
									Compare Business features
									<ArrowRight className="size-4" aria-hidden="true" />
								</a>
							</div>
							<div className="bento-phones">
								<PhoneShot {...screens.portalVisits} />
								<PhoneShot {...screens.portalInvoices} />
							</div>
						</article>
					</div>
				</div>
			</section>

			{/* A dark band whatever the theme: data-theme flips every token inside it (tokens.css). */}
			<section
				id="demo"
				className="site-section overview-section"
				data-theme="dark"
			>
				<div className="marketing-container">
					<SectionHead
						label="Product overview"
						title="See a job in CleanOps."
						lead={`${recording.seconds} seconds: the office, the app and the invoice.`}
					/>
					<div className="overview-player">
						<DemoVideo />
					</div>
				</div>
			</section>

			<section className="site-section about-section">
				<div className="marketing-container about-layout">
					{/* The company itself, not a stock portrait: a person beside this heading would read as our team. */}
					<div className="about-intro">
						<SectionHead
							align="start"
							label="Who makes CleanOps"
							title="A New Zealand company you can talk to."
							lead={`Built and supported by ${site.company.name} in ${site.company.city}.`}
						/>
						<dl className="company-facts">
							<div>
								<dt>Company</dt>
								<dd>{site.company.legalName}</dd>
							</div>
							<div>
								<dt>Based in</dt>
								<dd>
									{site.company.city}, {site.company.region},{" "}
									{site.company.country}
								</dd>
							</div>
							<div>
								<dt>Support</dt>
								<dd>
									<a href={`mailto:${site.contact.email}`}>
										{site.contact.email}
									</a>
									<span>{site.contact.hours}</span>
								</dd>
							</div>
						</dl>
						<p className="about-links">
							<a href="/help">Help & contact</a>
							<a href="/privacy">Privacy policy</a>
							<a href="/terms">Terms of service</a>
						</p>
					</div>
					<ul className="trust-grid">
						{trust.map((point) => (
							<li key={point.title}>
								<span className="feature-icon">
									<point.icon className="size-5" aria-hidden="true" />
								</span>
								<h3>{point.title}</h3>
								<p>{point.text}</p>
							</li>
						))}
					</ul>
				</div>
			</section>
			<section className="site-section home-pricing">
				<div className="marketing-container">
					<SectionHead
						label="Pricing"
						title="Simple, public pricing."
						lead="Pay per cleaner. Office logins are unlimited. NZD, excluding GST."
					/>
					<div className="price-cards">
						{plans.map((plan) => (
							<article
								key={plan.code}
								className={`price-card ${plan.code === trialPlan.code ? "is-featured" : ""}`}
							>
								{plan.code === trialPlan.code && (
									<span className="price-card-badge">
										{site.trialDays}-day free trial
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
					<p className="price-cards-more">
						<a href="/pricing" className="text-link">
							Compare every feature
							<ArrowRight className="size-4" aria-hidden="true" />
						</a>
					</p>
				</div>
			</section>
			<TrialCallout />
		</>
	);
}
