import { ButtonLink } from "./button";
import { MoreLink } from "./marketing";
import { OpenCopy, Opening } from "./opening";

// Any address the site does not have. The server answers 404, and the page says so, keeps the header and footer, and
// points to where people usually want to go. Search engines are asked not to index it.
export function NotFound() {
	return (
		<>
			<title>Page not found — CleanOps</title>
			<meta name="robots" content="noindex" />
			<Opening tone="review" titleId="missing-title">
				<OpenCopy>
					<h1 id="missing-title">Page not found.</h1>
					<p>The address may have changed, or the page was never here.</p>
					<div className="actions">
						<ButtonLink href="/" size="lg">
							Go to the home page
						</ButtonLink>
						<MoreLink href="/product">What CleanOps does</MoreLink>
						<MoreLink href="/pricing">Pricing</MoreLink>
						<MoreLink href="/help">Help and contact</MoreLink>
					</div>
				</OpenCopy>
			</Opening>
		</>
	);
}
