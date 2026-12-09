import { site } from "#/site";
import { ButtonLink } from "./button";
import { Opening, SceneCopy } from "./film";
import { Closing } from "./marketing";

// The privacy policy and the terms: the page's opening, then the text in one readable column on the sheet.
export function LegalPage({
	title,
	lead,
	children,
}: {
	title: string;
	lead: string;
	children: React.ReactNode;
}) {
	return (
		<>
			<Opening plate="hero" titleId="legal-title" brief>
				<SceneCopy>
					<h1 id="legal-title">{title}</h1>
					<p>{lead}</p>
					<p className="note">Last updated {site.legalUpdated}</p>
					{!site.legalReviewed && (
						<p className="legal-draft">
							Draft. This page is being reviewed and may change before CleanOps
							launches.
						</p>
					)}
				</SceneCopy>
			</Opening>
			<div className="rise">
				<section className="sec">
					<article className="legal legal-text">{children}</article>
				</section>
				<Closing
					title="A question about this page?"
					ticks={[]}
					action={
						<ButtonLink
							href={`mailto:${site.contact.email}`}
							size="lg"
							intent="inverse"
						>
							Email {site.contact.email}
						</ButtonLink>
					}
					sides={[
						{
							lead: "Need a hand?",
							text: "Setup, sign-in and Xero.",
							href: "/help",
							label: "Help and contact",
						},
						{
							lead: "See what you’ll pay.",
							text: "Three plans by team size.",
							href: "/pricing",
							label: "Pricing",
						},
					]}
				/>
			</div>
		</>
	);
}
