import { ButtonLink } from "./button";
import { Opening, SceneCopy } from "./film";
import { MoreLink } from "./marketing";

// Any address the site does not have. The server answers 404, and the page says so, keeps the header and footer, and
// points to where people usually want to go. Search engines are asked not to index it.
export function NotFound() {
	return (
		<>
			<title>Page not found — CleanOps</title>
			<meta name="robots" content="noindex" />
			<Opening plate="roster" titleId="missing-title" brief rises={false}>
				<SceneCopy>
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
				</SceneCopy>
			</Opening>
		</>
	);
}
