import { site } from "#/site";
import { Logo } from "./logo";
import { StoreBadges } from "./store-badges";

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div className="marketing-container footer-main">
				<div className="footer-about">
					<a href="/" aria-label="CleanOps home">
						<Logo />
					</a>
					<p>Job management for New Zealand cleaning companies.</p>
					<a className="footer-email" href={`mailto:${site.contact.email}`}>
						{site.contact.email}
					</a>
					<StoreBadges size="sm" className="mt-5" />
				</div>
				<nav aria-label="Footer product links">
					<h2>CleanOps</h2>
					<a href="/product">Product</a>
					<a href="/pricing">Pricing</a>
					<a href="/app">CleanOps app</a>
					<a href="/help">Help & contact</a>
				</nav>
				<nav aria-label="Footer account and legal links">
					<h2>Account & information</h2>
					<a href={site.app.signIn}>Sign in</a>
					<a href={site.app.register}>Start free trial</a>
					<a href="/privacy">Privacy policy</a>
					<a href="/terms">Terms of service</a>
				</nav>
			</div>
			<div className="marketing-container footer-bottom">
				<p>
					Made by{" "}
					<a href={site.company.url}>
						<strong>{site.company.name}</strong>
					</a>{" "}
					in {site.company.city}, New Zealand.
					{/^\d{13}$/.test(site.company.nzbn) && ` NZBN ${site.company.nzbn}.`}
				</p>
			</div>
		</footer>
	);
}
