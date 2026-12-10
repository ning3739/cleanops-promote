import { createFileRoute } from "@tanstack/react-router";
import { Database, KeyRound, UserPlus } from "lucide-react";
import { ButtonLink } from "#/components/button";
import { Closing, Faq } from "#/components/marketing";
import { OpenCopy, Opening } from "#/components/opening";
import { XeroLogo } from "#/components/xero-logo";
import { helpFaq } from "#/content/faq";
import { faqJsonLd, pageHead } from "#/content/seo";
import { site } from "#/site";

export const Route = createFileRoute("/help")({
	head: () =>
		pageHead(
			"/help",
			"Help and contact — CleanOps",
			"Contact the CleanOps team in Queenstown, New Zealand. Help with signing in, adding cleaners, Xero and your subscription.",
			// The home page shows the same questions; they are marked up here only.
			{ crumb: "Help and contact", jsonLd: [faqJsonLd(helpFaq)] },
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
			<Opening tone="roster" titleId="help-title">
				<OpenCopy>
					<h1 id="help-title">Help and contact.</h1>
					<p>
						Email the team who build CleanOps, in {site.company.city}, New
						Zealand.
					</p>
					<div className="contact">
						<a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
						<span>{site.contact.hours}</span>
						<span>
							{site.company.name} · {site.company.city}
						</span>
					</div>
				</OpenCopy>
			</Opening>

			<div className="rise">
				<section className="band band-rows" data-tone="quote" data-theme="dark">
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
						<p className="sec-lead">Owners and cleaners.</p>
					</div>
					<Faq items={helpFaq} />
				</section>

				<Closing
					title="Still stuck? Email the team."
					ticks={[
						"Answered by the people who build CleanOps",
						site.contact.hours,
					]}
					action={
						<ButtonLink
							href={`mailto:${site.contact.email}`}
							size="lg"
							intent="inverse"
							data-cta="help-email"
						>
							Email {site.contact.email}
						</ButtonLink>
					}
					sides={[
						{
							lead: "Privacy.",
							text: "What we collect, and why.",
							href: "/privacy",
							label: "Privacy policy",
						},
						{
							lead: "Terms.",
							text: "What you and we agree to.",
							href: "/terms",
							label: "Terms of service",
						},
					]}
				/>
			</div>
		</>
	);
}
