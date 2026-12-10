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
import { Closing, Faq, MoreLink, Tick } from "#/components/marketing";
import { MotionProvider } from "#/components/motion-provider";
import { OpenCopy, Opening } from "#/components/opening";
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
			`CleanOps pricing: from ${money(plans[0].monthly)} a month, ${site.trialDays}-day free trial`,
			`From ${money(plans[0].monthly)} a month plus GST. You pay for cleaners in the field; office logins are free and unlimited.`,
			{ crumb: "Pricing", jsonLd: [softwareJsonLd, faqJsonLd(pricingFaq)] },
		),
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
			ease: [0.22, 1, 0.36, 1],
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

// The plans as three columns between rules on the board, under one strip of tape: no cards. The plan the trial is on
// is flagged in tape and carries the black button.
function Pricing() {
	const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
	return (
		<MotionProvider>
			<Opening tone="paid" titleId="pricing-title">
				<OpenCopy>
					<h1 id="pricing-title">Compare plans for your team.</h1>
					<p>Cleaners included in every plan. Unlimited free office logins.</p>
					<p className="note">
						{site.trialDays}-day free {trialPlan.name} trial. Pick a paid plan
						later. No card needed. NZD excl. GST.
					</p>
				</OpenCopy>
			</Opening>
			<div className="rise">
				<section className="sec">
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
											transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
										/>
									)}
									<span>{option.label}</span>
								</button>
							))}
						</fieldset>
						<p>Two months free with yearly billing.</p>
					</div>
					<div className="plans">
						{plans.map((plan, index) => {
							const previous = plans[index - 1];
							const added = featureLabels.filter(
								(f) =>
									hasFeature(plan, f.key) &&
									(!previous || !hasFeature(previous, f.key)),
							);
							return (
								<article key={plan.code} className="plan">
									<p className="plan-flags">
										{plan.code === trialPlan.code && (
											<span className="tag tag-tape">
												{site.trialDays}-day free trial
											</span>
										)}
										{plan.features.includes("customer_portal") && (
											<span className="tag tag-neutral">
												Adds the customer page
											</span>
										)}
									</p>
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
												<li key={label}>
													<Tick />
													{label}
												</li>
											))}
										</ul>
									</div>
								</article>
							);
						})}
					</div>
					<div className="plan-notes">
						<p>
							Active field staff, contractors and new field invites count. Extra
							storage is {money(storageOveragePerGb)} per extra GB per month.
						</p>
						<a href="#compare">Compare plan differences ↓</a>
					</div>
					{/* Stripe's own badge, unaltered (stripe.com/newsroom/information), shown only here: its mark terms allow it on
				    the part of a site about payments. Blurple on light, white on dark. */}
					<div className="plan-notes">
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
				</section>
				<section
					id="compare"
					className="band band-rows"
					data-tone="quote"
					data-theme="dark"
				>
					<div>
						<h2>Compare plans.</h2>
						<p className="sec-lead">Only what differs is listed.</p>
					</div>
					<div>
						<p className="sec-lead">Every plan includes {everyPlan}</p>
						<p className="table-scroll-note">
							Scroll across to compare all three plans.
						</p>
						<section
							className="comparison-scroll mt-6"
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
										<th scope="row">Cleaners included</th>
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
															<Tick />
															<span className="sr-only">Included</span>
														</>
													) : (
														<>
															<span aria-hidden="true" className="none" />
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
				<section className="sec sec-row">
					<div>
						<h2>Pricing questions.</h2>
						<p className="sec-lead">Anything else, email us.</p>
						<MoreLink href="/help">Help and setup</MoreLink>
					</div>
					<Faq items={pricingFaq} />
				</section>
				<Closing />
			</div>
		</MotionProvider>
	);
}
