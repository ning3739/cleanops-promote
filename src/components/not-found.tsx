import { ButtonLink } from "./button";
import { MoreLink } from "./marketing";

// Any address the site does not have. The server answers 404, and the page says so, keeps the header and footer, and
// points to where people usually want to go. Search engines are asked not to index it.
export function NotFound() {
	return (
		<div className="home">
			<title>Page not found — CleanOps</title>
			<meta name="robots" content="noindex" />
			<section className="home-hero page-hero">
				<div className="home-frame">
					<h1>
						<strong>Page not found.</strong> The address may have changed, or
						the page was never here.
					</h1>
					<div className="home-actions">
						<ButtonLink href="/" size="lg">
							Go to the home page
						</ButtonLink>
						<MoreLink href="/product">What CleanOps does</MoreLink>
						<MoreLink href="/pricing">Pricing</MoreLink>
						<MoreLink href="/help">Help and contact</MoreLink>
					</div>
				</div>
			</section>
		</div>
	);
}
