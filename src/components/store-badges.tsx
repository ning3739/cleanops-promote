import { site } from "#/site";

// The stores' own badges, unaltered: Apple's from developer.apple.com, Google's from play.google.com. Google's PNG
// carries its required clear space as transparent padding (41px of 250 on every side). It is drawn larger inside a box
// the size of the visible badge, which hides that padding, so its visible badge matches Apple's height and its left
// edge lines up with Apple's when the two stack. The clear space is kept by the gap between the badges, which is at
// least as wide as the padding it replaces (12px against 11.7px, and 12px against 9.75px).
const sizes = {
	md: {
		box: "h-12 w-[161.1px]",
		apple: "h-12",
		google: "-mt-[11.7px] -ml-[11.7px] h-[71.4px]",
	},
	sm: {
		box: "h-10 w-[134.2px]",
		apple: "h-10",
		google: "-mt-[9.75px] -ml-[9.75px] h-[59.5px]",
	},
};

export function StoreBadges({
	size = "md",
	className = "",
}: {
	size?: keyof typeof sizes;
	className?: string;
}) {
	const s = sizes[size];
	return (
		<div className={`flex flex-wrap items-center gap-3 ${className}`}>
			<a href={site.stores.appStore} data-cta="app-store" className="block">
				<img
					src="/badges/app-store-black.svg"
					alt="Download on the App Store"
					width={120}
					height={40}
					className={`block w-auto ${s.apple}`}
				/>
			</a>
			<a
				href={site.stores.playStore}
				data-cta="play-store"
				className={`block overflow-hidden ${s.box}`}
			>
				<img
					src="/badges/google-play.png"
					alt="Get it on Google Play"
					width={646}
					height={250}
					className={`block w-auto max-w-none ${s.google}`}
				/>
			</a>
		</div>
	);
}
