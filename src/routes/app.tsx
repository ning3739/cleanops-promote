import { createFileRoute } from "@tanstack/react-router";
import { PhoneShot } from "#/components/screens";
import { StoreBadges } from "#/components/store-badges";
import { photos } from "#/content/photos";
import { screens } from "#/content/screens";
import { pageHead } from "#/content/seo";
import { site } from "#/site";

// For cleaners who were invited: download the app, sign in from the invitation. Not a sales page.
export const Route = createFileRoute("/app")({
	head: () => {
		const head = pageHead(
			"/app",
			"The CleanOps app for iPhone and Android",
			"Your jobs, checklists, photos and hours on your phone. Works without signal. Free for cleaners invited by their company.",
		);
		return {
			...head,
			// Safari's Smart App Banner needs the real App Store id; skip it while the id is still the placeholder.
			meta:
				site.stores.live && !/^0+$/.test(site.stores.appStoreId)
					? [
							...head.meta,
							{
								name: "apple-itunes-app",
								content: `app-id=${site.stores.appStoreId}`,
							},
						]
					: head.meta,
		};
	},
	component: FieldAppPage,
});

function FieldAppPage() {
	const features = [
		["Today", "The job you are on and what is next."],
		["Schedule", "See two weeks ahead and confirm or decline jobs."],
		[
			"Checklists & photos",
			"Complete the checklist and record the required photos.",
		],
		["Hours", "Record work and travel time."],
		["Offline access", "Saved on your phone, sent when connected."],
		["Your own work", "No customer prices or other people’s hours."],
	];
	return (
		<>
			<section className="page-intro download-intro marketing-container">
				<div>
					<p className="section-label">iPhone & Android</p>
					<h1>The CleanOps app.</h1>
					<p>
						Jobs, checklists, photos and hours on your phone. Free for invited
						cleaners.
					</p>
					<div className="download-options">
						<StoreBadges />
					</div>
					{!site.stores.live && (
						<p className="download-availability">
							Coming soon to the App Store and Google Play.
						</p>
					)}
					<p className="download-office-note">
						Office staff? <a href={site.app.signIn}>Sign in on the web</a>.
					</p>
				</div>
				<div className="download-preview">
					<PhoneShot {...screens.fieldToday} priority />
					<PhoneShot {...screens.fieldChecklist} priority />
				</div>
			</section>
			<section className="setup-section">
				<div className="marketing-container setup-layout">
					<h2>Getting started</h2>
					<ol>
						<li>
							<span>1</span>
							<div>
								<h3>Get your invitation</h3>
								<p>Your company sends you an email invitation.</p>
							</div>
						</li>
						<li>
							<span>2</span>
							<div>
								<h3>Install the app</h3>
								<p>From the App Store or Google Play.</p>
							</div>
						</li>
						<li>
							<span>3</span>
							<div>
								<h3>Open the invitation link</h3>
								<p>Set a password and sign in.</p>
							</div>
						</li>
					</ol>
				</div>
			</section>
			<section className="site-section">
				<div className="marketing-container app-details-layout">
					<div>
						<h2>What’s in the app</h2>
						<dl className="app-features">
							{features.map(([title, text]) => (
								<div key={title}>
									<dt>{title}</dt>
									<dd>{text}</dd>
								</div>
							))}
						</dl>
						<p className="location-note">
							Location is shared only while you work, only if your company turns
							it on. It never sets your hours.
						</p>
					</div>
					<figure className="app-work-photo">
						<img
							src={photos.basementChecklist.src}
							alt={photos.basementChecklist.alt}
							width={photos.basementChecklist.width}
							height={photos.basementChecklist.height}
							loading="lazy"
							decoding="async"
						/>
						<figcaption>
							Works without signal. Syncs when you reconnect.
						</figcaption>
					</figure>
				</div>
			</section>
		</>
	);
}
