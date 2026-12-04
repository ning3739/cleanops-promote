import { createFileRoute } from "@tanstack/react-router";
import { Database, KeyRound, UserPlus } from "lucide-react";
import { GradientCanvas } from "#/components/gradient-canvas";
import { MoreLink } from "#/components/marketing";
import { Faq } from "#/components/section";
import { SiteLink } from "#/components/site-link";
import { XeroLogo } from "#/components/xero-logo";
import { homeFaq } from "#/content/faq";
import { faqJsonLd, pageHead } from "#/content/seo";
import { site } from "#/site";

export const Route = createFileRoute("/help")({
	head: () =>
		pageHead(
			"/help",
			"Help and contact — CleanOps",
			"Contact the CleanOps team in Queenstown, New Zealand. Help with signing in, adding cleaners, Xero and your subscription.",
			// The home page shows the same questions; they are marked up here only.
			{ crumb: "Help and contact", jsonLd: [faqJsonLd(homeFaq)] },
		),
	component: Help,
});

const topics = [
	{
		icon: KeyRound,
		lead: "Signing in.",
		text: "Office staff use the web app; cleaners use the CleanOps app. Reset your password or get an email sign-in link.",
	},
	{
		icon: UserPlus,
		lead: "Adding cleaners.",
		text: "Employees → Invite. The cleaner installs the app and opens the email.",
	},
	{
		icon: XeroLogo,
		lead: "Connecting Xero.",
		text: "Settings → Xero. Invoices go to Xero; payments sync back.",
	},
	{
		icon: Database,
		lead: "Plan and data.",
		text: "Settings → Plan and usage. Export your records from Data export.",
	},
];

function Help() {
	return (
		<div className="home">
			<section className="home-hero page-hero page-hero-glow">
				<div className="home-frame home-trust-head page-help-head">
					<h1>
						<strong>Help and contact.</strong> Email the team who build
						CleanOps, in {site.company.city}, New Zealand.
					</h1>
					<div className="home-contact">
						<p>Talk to the people who build it</p>
						<a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
						<span>{site.contact.hours}</span>
						<span>
							{site.company.name} · {site.company.city}
						</span>
					</div>
					<GradientCanvas className="page-hero-canvas" />
				</div>
			</section>

			<section className="home-section">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Where to start.</strong> What people ask first.
					</h2>
					<ul className="home-trust page-trust-4">
						{topics.map(({ icon: Icon, lead, text }) => (
							<li key={lead}>
								{Icon === XeroLogo ? (
									<XeroLogo />
								) : (
									<Icon className="home-trust-icon" aria-hidden="true" />
								)}
								<p>
									<strong>{lead}</strong> {text}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="home-section">
				<div className="home-frame home-faq">
					<div>
						<h2 className="home-title">
							<strong>Common questions.</strong> Still stuck? Email us.
						</h2>
						<MoreLink href={`mailto:${site.contact.email}`}>
							Email the CleanOps team
						</MoreLink>
					</div>
					<Faq items={homeFaq} />
				</div>
			</section>

			<section className="page-legal">
				<div className="home-frame">
					<SiteLink href="/privacy">Privacy policy</SiteLink>
					<SiteLink href="/terms">Terms of service</SiteLink>
				</div>
			</section>
		</div>
	);
}
