import { ArrowRight } from "lucide-react";
import { photos } from "#/content/photos";
import { trialPlan } from "#/content/plans";
import { site } from "#/site";
import { ButtonLink } from "./button";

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
