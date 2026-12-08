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
import { MoreLink } from "#/components/marketing";
import { PhoneClip } from "#/components/screens";
import { StoreBadges } from "#/components/store-badges";
import { photos } from "#/content/photos";
import { fieldClips } from "#/content/screens";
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
		<>
			<section className="app-hero">
				<div className="app-hero-copy">
					<h1>The CleanOps app.</h1>
					<p className="page-lead">
						Jobs, checklists, photos and hours on your phone. Free for invited
						cleaners.
					</p>
					<div className="badges">
						<StoreBadges />
					</div>
					{!site.stores.live && (
						<p className="note">
							Coming soon to the App Store and Google Play.
						</p>
					)}
					<p className="note">
						Office staff? <a href={site.app.signIn}>Sign in on the web</a>.
					</p>
				</div>
				<div className="phones">
					<PhoneClip clip={fieldClips.today.ios} device="iphone" priority />
					<PhoneClip
						clip={fieldClips.checklist.android}
						device="android"
						priority
					/>
				</div>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Getting started.</h2>
					<p className="sec-lead">Three steps from your invitation.</p>
				</div>
				<ol className="rows rows-1 rows-steps">
					{setup.map((step, index) => (
						<li key={step.lead}>
							<span className="n" aria-hidden="true">
								{index + 1}
							</span>
							<p>
								<strong>{step.lead}</strong> {step.text}
							</p>
						</li>
					))}
				</ol>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>What’s in the app.</h2>
					<p className="sec-lead">Your own jobs and nothing else.</p>
				</div>
				<ul className="rows">
					{features.map(({ icon: Icon, lead, text }) => (
						<li key={lead}>
							<span className="glyph" aria-hidden="true">
								<Icon />
							</span>
							<p>
								<strong>{lead}</strong> {text}
							</p>
						</li>
					))}
				</ul>
			</section>

			<section className="sec">
				<div className="sec-head">
					<h2>The same app on iPhone and Android.</h2>
					<p className="sec-lead">
						Recorded on both phones, with the demo company’s jobs.
					</p>
				</div>
				<div className="phone-row">
					<PhoneClip
						clip={fieldClips.job.ios}
						device="iphone"
						label="The job · iPhone"
					/>
					<PhoneClip
						clip={fieldClips.photos.android}
						device="android"
						label="Photos · Android"
					/>
					<PhoneClip
						clip={fieldClips.schedule.ios}
						device="iphone"
						label="The week · iPhone"
					/>
					<PhoneClip
						clip={fieldClips.hours.android}
						device="android"
						label="Hours · Android"
					/>
				</div>
			</section>

			<section className="sec split">
				<div>
					<h2>Works without signal.</h2>
					<p className="sec-lead">Syncs when you reconnect.</p>
					<ul className="facts mt-7">
						{offline.map(({ icon: Icon, text }) => (
							<li key={text}>
								<span className="glyph" aria-hidden="true">
									<Icon />
								</span>
								<span>{text}</span>
							</li>
						))}
					</ul>
				</div>
				<figure className="photo">
					<img
						src={photos.basementChecklist.src}
						alt={photos.basementChecklist.alt}
						width={photos.basementChecklist.width}
						height={photos.basementChecklist.height}
						loading="lazy"
						decoding="async"
					/>
				</figure>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Got an invitation? Install the app.</h2>
					<p className="sec-lead">
						Then open the link in the email to sign in.
					</p>
					<div className="badges">
						<StoreBadges />
					</div>
				</div>
				<ul className="rows">
					<li>
						<p>
							<strong>Office staff?</strong> Plan and approve on the web.
							<br />
							<MoreLink href={site.app.signIn}>Sign in</MoreLink>
						</p>
					</li>
					<li>
						<p>
							<strong>Stuck?</strong> Ask the people who build it.
							<br />
							<MoreLink href="/help">Help and contact</MoreLink>
						</p>
					</li>
				</ul>
			</section>
		</>
	);
}
