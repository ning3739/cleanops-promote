// The captured screens in public/screens (see README, "Screenshots and the recording"). Sizes are the files' own, so
// the page reserves the right space before they load.
const desktop = { width: 1600, height: 1000 };
const phone = { width: 603, height: 1311 };

export const screens = {
	officeToday: {
		src: "/screens/office-today.webp",
		...desktop,
		alt: "The office Today page: three jobs today, unpaid and overdue invoices, open service issues, who is on duty, and Xero connected.",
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
		alt: "The next fortnight of jobs in the CleanOps app, each waiting for the cleaner to confirm.",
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
		width: 1400,
		height: 851,
		alt: "The week by person: who is going where, who confirmed, and the jobs nobody has yet.",
	},
	cropReview: {
		src: "/screens/crop-review.webp",
		width: 800,
		height: 1200,
		alt: "Reviewing a finished job: time on site, the photo and the completed checklist.",
	},
	cropInvoice: {
		src: "/screens/crop-invoice.webp",
		width: 1400,
		height: 770,
		alt: "A paid invoice: one line per job, GST at 15%, and the payment from Xero.",
	},
} as const;

// The product film: screen recordings of one job going from quote to paid through CleanOps and Xero, with music ("Upbeat Happy Corporate" by
// kornevmusic, Pixabay Content License, free for commercial use; pixabay.com/music/corporate-upbeat-happy-corporate-487426).
// README, "The film".
// Rendered by scripts/film/render.mjs in four versions; the player lists them in this order and the browser takes the
// first it can play: 720p on narrow screens, AV1 WebM where supported (about two-thirds the size), H.264 MP4 otherwise.
const PHONE = "(max-width: 767px)";
export const recording = {
	src: "/media/how-it-works.mp4",
	poster: "/media/how-it-works-poster.webp",
	seconds: 111,
	// When this cut went up, for search engines' video results (content/seo.ts). Change it when the film is re-rendered.
	published: "2026-12-05",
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
