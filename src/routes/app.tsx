import { createFileRoute } from "@tanstack/react-router";
import {
	CalendarDays,
	Camera,
	Clock,
	EyeOff,
	MapPin,
	Smartphone,
	Sun,
	WifiOff,
} from "lucide-react";
import { GradientCanvas } from "#/components/gradient-canvas";
import { MoreLink } from "#/components/marketing";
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
			{ crumb: "CleanOps app" },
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

const features = [
	{ icon: Sun, lead: "Today.", text: "The job you are on and what is next." },
	{
		icon: CalendarDays,
		lead: "Schedule.",
		text: "See two weeks ahead and confirm or decline jobs.",
	},
	{
		icon: Camera,
		lead: "Checklists and photos.",
		text: "Complete the checklist and record the required photos.",
	},
	{ icon: Clock, lead: "Hours.", text: "Record work and travel time." },
	{
		icon: WifiOff,
		lead: "Offline.",
		text: "Saved on your phone, sent when connected.",
	},
	{
		icon: EyeOff,
		lead: "Your own work.",
		text: "No customer prices or other people’s hours.",
	},
];

// What happens with no signal, and the location rule, as /product and the page above say them.
const offline = [
	{
		icon: WifiOff,
		text: "Works in basements and car parks with no signal.",
	},
	{
		icon: Smartphone,
		text: "Checklists, photos and hours are saved on your phone, and sent when it is connected again.",
	},
	{
		icon: MapPin,
		text: "Location is shared only while you work, only if your company turns it on. It never sets your hours.",
	},
];

const setup = [
	{
		lead: "Get your invitation.",
		text: "Your company sends you an email invitation.",
	},
	{ lead: "Install the app.", text: "From the App Store or Google Play." },
	{ lead: "Open the invitation link.", text: "Set a password and sign in." },
];

function FieldAppPage() {
	return (
		<div className="home">
			<section className="home-hero page-hero">
				<div className="home-frame">
					<h1>
						<strong>The CleanOps app.</strong> Jobs, checklists, photos and
						hours on your phone. Free for invited cleaners.
					</h1>
					<div className="page-app-badges">
						<StoreBadges />
					</div>
					{!site.stores.live && (
						<p className="home-note">
							Coming soon to the App Store and Google Play.
						</p>
					)}
					<p className="home-note">
						Office staff? <a href={site.app.signIn}>Sign in on the web</a>.
					</p>
					<div className="home-stage page-stage page-stage-phones">
						<GradientCanvas />
						<PhoneShot {...screens.fieldToday} priority />
						<PhoneShot {...screens.fieldChecklist} priority />
					</div>
				</div>
			</section>

			<section className="home-section">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Getting started.</strong> Three steps from your invitation.
					</h2>
					<ol className="home-trust page-numbered">
						{setup.map((step, index) => (
							<li key={step.lead}>
								<span className="page-number" aria-hidden="true">
									{String(index + 1).padStart(2, "0")}
								</span>
								<p>
									<strong>{step.lead}</strong> {step.text}
								</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="home-section">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>What’s in the app.</strong> Your own jobs and nothing else.
					</h2>
					<ul className="home-trust">
						{features.map(({ icon: Icon, lead, text }) => (
							<li key={lead}>
								<Icon className="home-trust-icon" aria-hidden="true" />
								<p>
									<strong>{lead}</strong> {text}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="home-section home-tint">
				<div className="home-frame page-split page-split-photo">
					<div>
						<h2 className="home-title">
							<strong>Works without signal.</strong> Syncs when you reconnect.
						</h2>
						<ul className="page-facts page-facts-lg">
							{offline.map(({ icon: Icon, text }) => (
								<li key={text}>
									<Icon className="size-4" aria-hidden="true" />
									<span>{text}</span>
								</li>
							))}
						</ul>
					</div>
					<figure className="page-photo">
						<img
							src={photos.basementChecklist.src}
							alt={photos.basementChecklist.alt}
							width={photos.basementChecklist.width}
							height={photos.basementChecklist.height}
							loading="lazy"
							decoding="async"
						/>
					</figure>
				</div>
			</section>

			<section className="home-section home-closing">
				<div className="home-frame home-closing-grid">
					<div>
						<h2>Got an invitation? Install the app.</h2>
						<p>Then open the link in the email to sign in.</p>
						<div className="page-app-badges">
							<StoreBadges />
						</div>
					</div>
					<div className="home-closing-side">
						<p>
							<strong>Office staff?</strong> Plan and approve on the web.
						</p>
						<MoreLink href={site.app.signIn}>Sign in</MoreLink>
					</div>
					<div className="home-closing-side">
						<p>
							<strong>Stuck?</strong> Ask the people who build it.
						</p>
						<MoreLink href="/help">Help and contact</MoreLink>
					</div>
					<GradientCanvas className="home-closing-canvas" />
				</div>
			</section>
		</div>
	);
}
