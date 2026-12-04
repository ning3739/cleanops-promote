import { site } from "#/site";

// The privacy policy and the terms, in the same frame as the other pages: a two-tone heading, then the text in a
// readable column between the page's guide lines.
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
		<div className="home">
			<section className="home-hero page-hero page-hero-tight">
				<div className="home-frame">
					<h1>
						<strong>{title}.</strong> {lead}
					</h1>
					<p className="home-note">Last updated {site.legalUpdated}</p>
					{!site.legalReviewed && (
						<p className="page-legal-draft">
							Draft. This page is being reviewed and may change before CleanOps
							launches.
						</p>
					)}
				</div>
			</section>
			<section className="home-section">
				<div className="home-frame">
					<article className="legal page-legal-text">{children}</article>
				</div>
			</section>
		</div>
	);
}
