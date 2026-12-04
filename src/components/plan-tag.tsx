import { type FeatureKey, plans } from "#/content/plans";

// The plan a feature starts on, as a small tag in the brand colour: Pro soft, Business solid. Taken from the catalogue
// (plans.json), so a feature that moves plan moves its tag. Nothing for a feature every plan has.
export function PlanTag({
	feature,
	long = false,
}: {
	feature: FeatureKey;
	long?: boolean;
}) {
	const plan = plans.find((plan) => plan.features.includes(feature));
	if (!plan || plan === plans[0]) return null;
	return (
		<span className={`plan-tag plan-tag-${plan.code.toLowerCase()}`}>
			{plan.name}
			{long && " plan"}
		</span>
	);
}
