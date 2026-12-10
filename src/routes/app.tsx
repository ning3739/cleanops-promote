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
import { Closing } from "#/components/marketing";
import { OpenArt, OpenCopy, Opening } from "#/components/opening";
import { PhoneClip } from "#/components/screens";
import { StoreBadges } from "#/components/store-badges";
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
		icon: MapPin,
		lead: "Location.",
		text: "Shared only while you work, only if your company turns it on. It never sets your hours.",
	},
	{
		icon: EyeOff,
		lead: "Your own work.",
		text: "No customer prices or other people’s hours.",
	},
];

// What happens with no signal, and the location rule, as /product and the page above say them.
// Offline is said once, here: the list above leaves it out.
const offline = [
	{
		icon: WifiOff,
		lead: "No signal needed.",
		text: "It works in basements and car parks.",
	},
	{
		icon: Smartphone,
		lead: "Nothing is lost.",
		text: "Checklists, photos and hours are saved on your phone, and sent when it is connected again.",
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
			<Opening tone="site" titleId="app-title">
				<OpenCopy>
					<h1 id="app-title">The CleanOps app.</h1>
					<p>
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
				</OpenCopy>
				<OpenArt>
					<div className="part-phones">
						<PhoneClip
							clip={fieldClips.today.ios}
							device="iphone"
							label="iPhone"
							priority
						/>
						<PhoneClip
							clip={fieldClips.checklist.android}
							device="android"
							label="Android"
							priority
						/>
					</div>
				</OpenArt>
			</Opening>

			<div className="rise">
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

				<section className="band band-rows" data-tone="quote" data-theme="dark">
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

				<section className="band" data-tone="site" data-theme="dark">
					<div className="band-head">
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

				<section className="band band-rows band-ink" data-tone="roster">
					<div>
						<h2>Works without signal.</h2>
						<p className="sec-lead">Syncs when you reconnect.</p>
					</div>
					<ul className="rows rows-1">
						{offline.map(({ icon: Icon, lead, text }) => (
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

				<Closing
					title="Got an invitation? Install the app."
					ticks={[
						"Free for invited cleaners",
						"iPhone and Android",
						"Sign in from the link in your invitation email",
					]}
					action={<StoreBadges />}
					sides={[
						{
							lead: "Office staff?",
							text: "Plan and approve on the web.",
							href: site.app.signIn,
							label: "Sign in",
						},
						{
							lead: "Stuck?",
							text: "Ask the people who build it.",
							href: "/help",
							label: "Help and contact",
						},
					]}
				/>
			</div>
		</>
	);
}
