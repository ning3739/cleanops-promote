import { ArrowRight, Check } from "lucide-react";
import { photos } from "#/content/photos";
import { trialPlan } from "#/content/plans";
import { site } from "#/site";
import { ButtonLink } from "./button";

// The same three ticks as the office app's trial panel (cleanops-web trial-aside.tsx), so someone who clicks
// "Start free trial" lands on the page they just left. Each tick is the brand spark: a filled accent circle with an
// accent-ink check, the one place this page spends the accent.
const FEATURES = [
	"Schedule one-off and recurring jobs",
	"Review checklists, photos and hours",
	"Send GST invoices and sync with Xero",
] as const;

export function TrialCallout() {
	return (
		<section className="trial-callout">
			<div className="marketing-container">
				<div className="trial-callout-panel">
					<div className="trial-callout-copy">
						<h2>Try CleanOps with your own jobs.</h2>
						<p>
							{site.trialDays} days on {trialPlan.name}. No credit card
							required.
						</p>
						<ul className="trial-callout-ticks">
							{FEATURES.map((text) => (
								<li key={text}>
									<span className="bg-accent text-accent-ink">
										<Check strokeWidth={2.5} aria-hidden="true" />
									</span>
									{text}
								</li>
							))}
						</ul>
						<div className="trial-callout-actions">
							<ButtonLink
								href={site.app.register}
								size="lg"
								intent="inverse"
								data-cta="closing"
							>
								Start free trial
								<ArrowRight className="size-4" aria-hidden="true" />
							</ButtonLink>
							<a href={`mailto:${site.contact.email}`}>Or ask us a question</a>
						</div>
					</div>
					{/* A real photograph (Unsplash), not a customer: it sets the scene only. */}
					<img
						src={photos.hallwayMop.src}
						alt=""
						width={photos.hallwayMop.width}
						height={photos.hallwayMop.height}
						loading="lazy"
						decoding="async"
						className="trial-callout-photo"
					/>
				</div>
			</div>
		</section>
	);
}
