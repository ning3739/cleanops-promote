import { site } from "#/site";

// The privacy policy and the terms: a heading, then the text in one readable column under a strip of tape.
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
			<section className="page-hero">
				<h1>{title}</h1>
				<p className="page-lead">{lead}</p>
				<p className="note">Last updated {site.legalUpdated}</p>
				{!site.legalReviewed && (
					<p className="legal-draft">
						Draft. This page is being reviewed and may change before CleanOps
						launches.
					</p>
				)}
			</section>
			<section className="sec">
				<article className="legal legal-text">{children}</article>
			</section>
		</>
	);
}
