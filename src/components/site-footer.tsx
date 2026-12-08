import { site } from "#/site";
import { Logo } from "./logo";
import { SiteLink } from "./site-link";
import { StoreBadges } from "./store-badges";

// Below the board, on the wall: who makes it, where everything is, and the stores.
export function SiteFooter() {
	return (
		<footer className="footer">
			<div className="footer-main">
				<div className="footer-about">
					<SiteLink href="/" aria-label="CleanOps home" className="rail-logo">
						<Logo />
					</SiteLink>
					<p>Job management for New Zealand cleaning companies.</p>
					<a className="footer-email" href={`mailto:${site.contact.email}`}>
						{site.contact.email}
					</a>
					<StoreBadges size="sm" className="mt-4" />
				</div>
				<nav aria-label="Footer product links">
					<h2>CleanOps</h2>
					<SiteLink href="/product">Product</SiteLink>
					<SiteLink href="/pricing">Pricing</SiteLink>
					<SiteLink href="/app">CleanOps app</SiteLink>
					<SiteLink href="/help">Help & contact</SiteLink>
				</nav>
				<nav aria-label="Footer account and legal links">
					<h2>Account & information</h2>
					<a href={site.app.signIn}>Sign in</a>
					<a href={site.app.register}>Start free trial</a>
					<SiteLink href="/privacy">Privacy policy</SiteLink>
					<SiteLink href="/terms">Terms of service</SiteLink>
				</nav>
			</div>
			<div className="footer-bottom">
				<p>
					Made by <a href={site.company.url}>{site.company.name}</a> in{" "}
					{site.company.city}, New Zealand.
					{/^\d{13}$/.test(site.company.nzbn) && ` NZBN ${site.company.nzbn}.`}
				</p>
			</div>
		</footer>
	);
}
