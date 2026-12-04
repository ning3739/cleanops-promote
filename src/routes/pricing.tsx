import { createFileRoute } from "@tanstack/react-router";
import {
	animate,
	m,
	useMotionValue,
	useReducedMotion,
	useTransform,
} from "motion/react";
import { useEffect, useState } from "react";
import { ButtonLink } from "#/components/button";
import { GradientCanvas } from "#/components/gradient-canvas";
import { Closing, MoreLink } from "#/components/marketing";
import { MotionProvider } from "#/components/motion-provider";
import { Faq } from "#/components/section";
import { pricingFaq } from "#/content/faq";
import {
	everyPlan,
	featureLabels,
	hasFeature,
	money,
	planAudience,
	plans,
	storageOveragePerGb,
	trialPlan,
} from "#/content/plans";
import { faqJsonLd, pageHead, softwareJsonLd } from "#/content/seo";
import { site } from "#/site";

export const Route = createFileRoute("/pricing")({
	head: () => ({
		...pageHead(
			"/pricing",
			"Pricing — CleanOps",
			`From ${money(plans[0].monthly)} a month plus GST. You pay for cleaners in the field; office logins are free and unlimited.`,
		),
		scripts: [
			{ type: "application/ld+json", children: JSON.stringify(softwareJsonLd) },
			{
				type: "application/ld+json",
				children: JSON.stringify(faqJsonLd(pricingFaq)),
			},
		],
	}),
	component: Pricing,
});

// A price that counts to its new value when the billing period changes. Screen readers get the final figure only.
function Price({ amount }: { amount: string }) {
	const value = useMotionValue(Number(amount));
	const text = useTransform(value, (v) => money(String(Math.round(v))));
	const reduceMotion = useReducedMotion();
	useEffect(() => {
		if (reduceMotion) {
			value.set(Number(amount));
			return;
		}
		const controls = animate(value, Number(amount), {
			duration: 0.45,
			ease: [0.25, 0.1, 0.25, 1],
		});
		return () => controls.stop();
	}, [amount, reduceMotion, value]);
	return (
		<>
			<m.span aria-hidden="true">{text}</m.span>
			<span className="sr-only">{money(amount)}</span>
		</>
	);
}

const billingOptions = [
	{ value: "monthly", label: "Monthly" },
	{ value: "annual", label: "Yearly" },
] as const;

function Pricing() {
	const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
	return (
		<MotionProvider>
			<div className="home">
				<section className="home-hero page-hero page-hero-tight">
					<div className="home-frame">
						<h1>
							<strong>Choose a plan for your team.</strong> Pay per cleaner.
							Office logins are free and unlimited.
						</h1>
						<p className="home-note">
							Try {trialPlan.name} free for {site.trialDays} days. No credit
							card required. NZD, excluding GST.
						</p>
					</div>
				</section>
				<section className="home-section page-plans">
					<div className="home-frame">
						<div className="billing-row">
							<fieldset aria-label="Billing period" className="billing-switch">
								{billingOptions.map((option) => (
									<button
										key={option.value}
										type="button"
										aria-pressed={billing === option.value}
										onClick={() => setBilling(option.value)}
									>
										{billing === option.value && (
											<m.span
												layoutId="billing-pill"
												className="billing-pill"
												aria-hidden="true"
												transition={{
													type: "spring",
													stiffness: 500,
													damping: 38,
												}}
											/>
										)}
										<span>{option.label}</span>
									</button>
								))}
							</fieldset>
							<p>Two months free with yearly billing.</p>
						</div>
						<div className="plans-grid">
							{plans.map((plan, index) => {
								const previous = plans[index - 1];
								const added = featureLabels.filter(
									(f) =>
										hasFeature(plan, f.key) &&
										(!previous || !hasFeature(previous, f.key)),
								);
								return (
									<article
										key={plan.code}
										className={`plan-column ${plan.code === trialPlan.code ? "is-featured" : ""}`}
									>
										{plan.code === trialPlan.code && (
											<span className="plan-badge">
												{site.trialDays}-day free trial
											</span>
										)}
										{plan.features.includes("customer_portal") && (
											<span className="plan-badge price-card-badge-quiet">
												Adds the customer page
											</span>
										)}
										<header>
											<h2>{plan.name}</h2>
											<p>{planAudience[plan.code]}</p>
										</header>
										<div className="plan-price" aria-live="polite">
											<strong>
												<Price
													amount={
														billing === "monthly" ? plan.monthly : plan.annual
													}
												/>
											</strong>
											<span>
												/ {billing === "monthly" ? "month" : "year"} + GST
											</span>
										</div>
										<p className="plan-billing-note">
											{billing === "monthly"
												? `${money(plan.annual)} / year with yearly billing`
												: "Billed yearly. Extra cleaners and storage billed monthly."}
										</p>
										<ButtonLink
											href={site.app.register}
											intent={
												plan.code === trialPlan.code ? "primary" : "secondary"
											}
											className="plan-button"
											data-cta={`pricing-${plan.code.toLowerCase()}`}
										>
											Start free trial
										</ButtonLink>
										<dl className="plan-capacity">
											<div>
												<dt>Cleaners included</dt>
												<dd>{plan.seats}</dd>
											</div>
											<div>
												<dt>Extra cleaner / month</dt>
												<dd>{money(plan.extraSeat)}</dd>
											</div>
											<div>
												<dt>Storage</dt>
												<dd>{plan.storageGb} GB</dd>
											</div>
											<div>
												<dt>Office logins</dt>
												<dd>Unlimited</dd>
											</div>
										</dl>
										<div className="plan-features">
											<h3>
												{previous
													? `Everything in ${previous.name}, plus`
													: "Included in Starter"}
											</h3>
											<ul>
												{(previous
													? added.map((f) => f.label)
													: [
															"Jobs, schedule and the CleanOps app",
															"Checklists and photos",
															"GST invoices and Xero",
															"Hours export",
														]
												).map((label) => (
													<li key={label}>{label}</li>
												))}
											</ul>
										</div>
									</article>
								);
							})}
						</div>
						<div className="seat-note">
							<p>
								One seat = one cleaner using the app, contractors included.
								Extra storage is {money(storageOveragePerGb)} per GB.
							</p>
							<a href="#compare">Compare every feature ↓</a>
						</div>
						{/* Stripe's own badge, unaltered (stripe.com/newsroom/information), shown only here: its mark terms allow it on
				    the part of a site about payments. Blurple on light, white on dark. */}
						<div className="payment-note">
							<p>
								Card payments for your subscription are handled by Stripe. We
								never see or store your card number.
							</p>
							<a href="https://stripe.com" className="stripe-badge">
								<img
									src="/badges/powered-by-stripe-blurple.svg"
									alt="Powered by Stripe"
									width={150}
									height={34}
									className="stripe-badge-light"
								/>
								<img
									src="/badges/powered-by-stripe-white.svg"
									alt="Powered by Stripe"
									width={150}
									height={34}
									className="stripe-badge-dark"
								/>
							</a>
						</div>
						<GradientCanvas className="page-plans-canvas" />
					</div>
				</section>
				<section id="compare" className="home-section comparison-section">
					<div className="home-frame">
						<h2 className="home-title">
							<strong>Compare plans.</strong> Only what differs is listed.
						</h2>
						<p className="page-lead">Every plan includes {everyPlan}</p>
						<p className="table-scroll-note">
							Scroll across to compare all three plans.
						</p>
						<section
							className="comparison-scroll"
							// biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to scroll the wide comparison table.
							tabIndex={0}
							aria-label="Plan comparison. Scroll horizontally on smaller screens."
						>
							<table className="comparison-table">
								<caption className="sr-only">CleanOps plan features</caption>
								<thead>
									<tr>
										<th scope="col">Features</th>
										{plans.map((plan) => (
											<th key={plan.code} scope="col">
												{plan.name}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									<tr>
										<th scope="row">Field staff included</th>
										{plans.map((plan) => (
											<td key={plan.code}>{plan.seats}</td>
										))}
									</tr>
									<tr>
										<th scope="row">Storage included</th>
										{plans.map((plan) => (
											<td key={plan.code}>{plan.storageGb} GB</td>
										))}
									</tr>
									{featureLabels.map((feature) => (
										<tr key={feature.key}>
											<th scope="row">{feature.label}</th>
											{plans.map((plan) => (
												<td key={plan.code}>
													{hasFeature(plan, feature.key) ? (
														<>
															<span
																aria-hidden="true"
																className="included-mark"
															>
																✓
															</span>
															<span className="sr-only">Included</span>
														</>
													) : (
														<>
															<span aria-hidden="true">—</span>
															<span className="sr-only">Not included</span>
														</>
													)}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</section>
					</div>
				</section>
				<section className="home-section">
					<div className="home-frame home-faq">
						<div>
							<h2 className="home-title">
								<strong>Pricing questions.</strong> Anything else, email us.
							</h2>
							<MoreLink href="/help">Help and setup</MoreLink>
						</div>
						<Faq items={pricingFaq} />
					</div>
				</section>
				<Closing />
			</div>
		</MotionProvider>
	);
}
