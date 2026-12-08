import { createFileRoute } from "@tanstack/react-router";
import { Database, KeyRound, UserPlus } from "lucide-react";
import { Faq, MoreLink } from "#/components/marketing";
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
		<>
			<section className="page-hero page-hero-split">
				<div>
					<h1>Help and contact.</h1>
					<p className="page-lead">
						Email the team who build CleanOps, in {site.company.city}, New
						Zealand.
					</p>
				</div>
				<div className="contact">
					<p>Talk to the people who build it</p>
					<a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
					<span>{site.contact.hours}</span>
					<span>
						{site.company.name} · {site.company.city}
					</span>
				</div>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Where to start.</h2>
					<p className="sec-lead">What people ask first.</p>
				</div>
				<ul className="rows">
					{topics.map(({ icon: Icon, lead, text }) => (
						<li key={lead}>
							<span className="glyph" aria-hidden="true">
								{Icon === XeroLogo ? <XeroLogo /> : <Icon />}
							</span>
							<p>
								<strong>{lead}</strong> {text}
							</p>
						</li>
					))}
				</ul>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Common questions.</h2>
					<p className="sec-lead">Still stuck? Email us.</p>
					<MoreLink href={`mailto:${site.contact.email}`}>
						Email the CleanOps team
					</MoreLink>
				</div>
				<Faq items={homeFaq} />
			</section>

			<nav className="legal-links" aria-label="Legal">
				<SiteLink href="/privacy">Privacy policy</SiteLink>
				<SiteLink href="/terms">Terms of service</SiteLink>
			</nav>
		</>
	);
}
