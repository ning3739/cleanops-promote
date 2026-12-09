// The captured screens in public/screens (see README, "Screenshots and the recording"). Sizes are the files' own, so
// the page reserves the right space before they load.
const desktop = { width: 1600, height: 1000 };
const phone = { width: 603, height: 1311 };

export const screens = {
	officeToday: {
		src: "/screens/office-today.webp",
		...desktop,
		alt: "The office Today page: today’s board, what needs the office, who is on duty and the money still to collect.",
	},
	officeSchedule: {
		src: "/screens/office-schedule.webp",
		...desktop,
		alt: "The week’s schedule by person: jobs nobody is going to yet, confirmed and waiting jobs, and time away marked.",
	},
	officeReview: {
		src: "/screens/office-review.webp",
		...desktop,
		alt: "Reviewing a finished job: checklist, photos and hours on one screen before approval.",
	},
	officeInvoice: {
		src: "/screens/office-invoice.webp",
		...desktop,
		alt: "An invoice paid in Xero: its GST lines, the payment from Xero and its Xero status.",
	},
	fieldToday: {
		src: "/screens/field-today.webp",
		...phone,
		alt: "The CleanOps app’s Today screen: the job running now and the hours so far.",
	},
	fieldJob: {
		src: "/screens/field-job.webp",
		...phone,
		alt: "A job in the CleanOps app with its checklist, photos, notes and the Finish job button.",
	},
	fieldChecklist: {
		src: "/screens/field-checklist.webp",
		...phone,
		alt: "The job checklist in the CleanOps app; a camera icon marks items that need a photo.",
	},
	fieldHours: {
		src: "/screens/field-hours.webp",
		...phone,
		alt: "The CleanOps app’s Hours screen: the running timer and this pay period.",
	},
	fieldSchedule: {
		src: "/screens/field-schedule.webp",
		...phone,
		alt: "The coming jobs in the CleanOps app: confirmed, declined and those still waiting for the cleaner’s answer.",
	},
	portalVisits: {
		src: "/screens/portal-visits.webp",
		...phone,
		alt: "The customer portal on a phone: the next visit, what is to pay, and past visits with their report and photos.",
	},
	portalInvoices: {
		src: "/screens/portal-invoices.webp",
		...phone,
		alt: "The customer portal’s invoices: each one paid, unpaid or overdue, with the balance due.",
	},
	quotePhone: {
		src: "/screens/quote-phone.webp",
		...phone,
		alt: "A quote on the customer’s phone, opened from its link: the price including GST, with Accept quote and Decline.",
	},
	invoiceEmail: {
		src: "/screens/invoice-email.webp",
		...phone,
		alt: "The invoice email on the customer’s phone: the amount and due date, a Pay now button, bank transfer details and the PDF attached.",
	},
	xeroPay: {
		src: "/screens/xero-pay.webp",
		...phone,
		alt: "Pay now opens Sparkle Cleaning’s tax invoice in Xero: NZ$172.50 due in 7 days, paid by card through Stripe.",
	},
	// Close-ups cut from the desktop captures, for feature cards.
	cropSchedule: {
		src: "/screens/crop-schedule.webp",
		width: 1362,
		height: 743,
		alt: "The week by person: who is going where, who confirmed, and the jobs nobody has yet.",
	},
	cropReview: {
		src: "/screens/crop-review.webp",
		width: 900,
		height: 1800,
		alt: "Reviewing a finished job: time on site, the photos and the completed checklist.",
	},
	cropInvoice: {
		src: "/screens/crop-invoice.webp",
		width: 1362,
		height: 903,
		alt: "A paid invoice: its lines, GST at 15%, and the payment from Xero.",
	},
} as const;

// The field app's recordings (scripts/film/phone-clips.sh; README, "The field app's recordings"): the same six
// moments on the iPhone simulator and on the Android emulator, each a few seconds that loop.
const iosClip = { width: 600, height: 1304 };
const androidClip = { width: 540, height: 1212 };
const clip = (name: string, alt: string) => ({
	ios: {
		src: `/media/app/ios-${name}.mp4`,
		poster: `/media/app/ios-${name}.webp`,
		...iosClip,
		alt: `${alt} Recorded on an iPhone.`,
	},
	android: {
		src: `/media/app/android-${name}.mp4`,
		poster: `/media/app/android-${name}.webp`,
		...androidClip,
		alt: `${alt} Recorded on an Android phone.`,
	},
});
export const fieldClips = {
	today: clip(
		"today",
		"The CleanOps app’s Today screen: the day’s jobs, the one under way boxed in blue.",
	),
	job: clip(
		"job",
		"A job in the CleanOps app: the address, time on site, its checklist, photos, notes and extras.",
	),
	checklist: clip(
		"checklist",
		"The job’s checklist in the CleanOps app: items ticked off, and the count of the fifteen done going up.",
	),
	photos: clip(
		"photos",
		"The job’s photos in the CleanOps app, opened one by one.",
	),
	schedule: clip(
		"schedule",
		"The coming days in the CleanOps app, with jobs still waiting for the cleaner’s answer.",
	),
	hours: clip(
		"hours",
		"The CleanOps app’s Hours screen: the running timer, this pay period and each day’s records.",
	),
} as const;

// The product film: what CleanOps is in its first six seconds, then one job from quote to paid in screen recordings of
// the office and of the field app on an iPhone and an Android phone, then the plans' extras. With music ("Upbeat Happy
// Corporate" by kornevmusic, Pixabay Content License, free for commercial use;
// pixabay.com/music/corporate-upbeat-happy-corporate-487426). README, "The film".
// Rendered by scripts/film/render.mjs in four versions; the player lists them in this order and the browser takes the
// first it can play: 720p on narrow screens, AV1 WebM where supported (about two-thirds the size), H.264 MP4 otherwise.
const PHONE = "(max-width: 767px)";
export const recording = {
	src: "/media/how-it-works.mp4",
	poster: "/media/how-it-works-poster.webp",
	seconds: 102,
	// When this cut went up, for search engines' video results (content/seo.ts). Change it when the film is re-rendered.
	published: "2026-12-09",
	sources: [
		{
			src: "/media/how-it-works-720.webm",
			type: 'video/webm; codecs="av01.0.05M.08, opus"',
			media: PHONE,
		},
		{ src: "/media/how-it-works-720.mp4", type: "video/mp4", media: PHONE },
		{
			src: "/media/how-it-works.webm",
			type: 'video/webm; codecs="av01.0.08M.08, opus"',
			media: undefined,
		},
		{ src: "/media/how-it-works.mp4", type: "video/mp4", media: undefined },
	],
};
