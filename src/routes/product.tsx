import { createFileRoute } from "@tanstack/react-router";
import {
	Ban,
	BarChart3,
	BookCheck,
	CalendarClock,
	CalendarDays,
	Camera,
	Car,
	Check,
	CircleCheck,
	Clock,
	FileSignature,
	FileText,
	KeyRound,
	Lock,
	Mail,
	MapPin,
	MessageSquareWarning,
	PauseCircle,
	Percent,
	ReceiptText,
	Repeat,
	ShieldCheck,
	Smartphone,
	TrendingUp,
	Undo2,
	Users,
	WifiOff,
	Wrench,
} from "lucide-react";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { GradientCanvas } from "#/components/gradient-canvas";
import { Closing, MoreLink } from "#/components/marketing";
import { PlanTag } from "#/components/plan-tag";
import { DesktopShot, PhoneShot } from "#/components/screens";
import { XeroLogo } from "#/components/xero-logo";
import type { FeatureKey } from "#/content/plans";
import { screens } from "#/content/screens";
import { pageHead, softwareJsonLd } from "#/content/seo";
import { site } from "#/site";

export const Route = createFileRoute("/product")({
	head: () =>
		pageHead(
			"/product",
			"Cleaning business software, from quote to paid — CleanOps",
			"Quotes, recurring jobs, the CleanOps app, photo checklists, review, GST invoices, billing periods, hours for Xero Payroll, profit per job and rework.",
			{ crumb: "Product", jsonLd: [softwareJsonLd] },
		),
	component: Product,
});

type Point = {
	icon: typeof Camera | typeof XeroLogo;
	text: string;
	plan?: FeatureKey;
};
type Stage = {
	id: string;
	step: string;
	icon: typeof Camera;
	title: string;
	lead: string;
	points: Point[];
	visual: React.ReactNode;
};

const shot = (image: {
	src: string;
	width: number;
	height: number;
	alt: string;
}) => <DesktopShot {...image} />;

const stages: Stage[] = [
	{
		id: "quote",
		step: "Quotes",
		icon: FileSignature,
		title: "Quotes your customer accepts online.",
		lead: "Fixed price or hourly. Accepted quotes turn into jobs.",
		points: [
			{ icon: FileText, text: "Service catalogue with prices per line" },
			{ icon: CircleCheck, text: "Accept or decline from a link, no login" },
			{ icon: Repeat, text: "Becomes a one-off or a recurring job" },
		],
		visual: (
			<div className="relative pr-[22%] pb-10">
				{shot({
					src: "/screens/feat-quotes.webp",
					width: 1400,
					height: 623,
					alt: "Quotes: sent, accepted, declined and expired, with totals including GST and how each was answered.",
				})}
				<PhoneShot
					{...screens.quotePhone}
					className="absolute right-0 -bottom-4 w-[34%] max-w-[230px]"
				/>
			</div>
		),
	},
	{
		id: "plan",
		step: "Scheduling",
		icon: CalendarDays,
		title: "Recurring jobs that book themselves.",
		lead: "Set how often you clean and how often you bill, separately.",
		points: [
			{
				icon: Repeat,
				text: "Weekly, fortnightly or monthly, booked weeks ahead",
			},
			{
				icon: PauseCircle,
				text: "Pause a customer or skip a visit",
			},
			{ icon: Users, text: "Cleaners confirm or decline each job in the app" },
		],
		visual: (
			<div className="grid gap-5">
				{shot({
					src: "/screens/feat-recurring.webp",
					width: 1400,
					height: 727,
					alt: "A recurring job from an accepted quote: a deep clean weekly on Friday, NZ$437 including GST, with its next jobs booked.",
				})}
				{shot(screens.cropSchedule)}
			</div>
		),
	},
	{
		id: "do",
		step: "CleanOps app",
		icon: Smartphone,
		title: "Job details and checklists on site.",
		lead: "iPhone and Android. Works offline.",
		points: [
			{
				icon: Camera,
				text: "Required photos on checklist items",
			},
			{
				icon: KeyRound,
				text: "Door codes shown only around the job day, every view logged",
			},
			{
				icon: WifiOff,
				text: "Works in basements and car parks with no signal",
			},
			{
				icon: Ban,
				text: "Cleaners see only their own jobs, no prices",
			},
		],
		visual: (
			<div className="flex items-start justify-center gap-5">
				<PhoneShot {...screens.fieldJob} className="w-[44%] max-w-[250px]" />
				<PhoneShot
					{...screens.fieldChecklist}
					className="mt-14 w-[44%] max-w-[250px]"
				/>
			</div>
		),
	},
	{
		id: "check",
		step: "Job review",
		icon: BookCheck,
		title: "Review the job, then approve.",
		lead: "Hours, photos and checklist on one screen. Approving sends hours to payroll and the job to billing.",
		points: [
			{ icon: CircleCheck, text: "Approve or send back with a reason" },
			{
				icon: ShieldCheck,
				text: "Hide photos from the customer",
			},
			{
				icon: Mail,
				text: "Completion report emailed in your name",
			},
		],
		visual: (
			<div className="mx-auto max-w-md">
				<DesktopShot {...screens.cropReview} />
			</div>
		),
	},
	{
		id: "bill",
		step: "Invoicing",
		icon: ReceiptText,
		title: "GST invoices from approved jobs.",
		lead: "One invoice per job, or one per customer per period.",
		points: [
			{
				icon: Percent,
				text: "GST calculated for registered companies",
			},
			{
				icon: Lock,
				text: "Void and reissue to correct an invoice",
			},
			{
				icon: XeroLogo,
				text: "Sent to Xero with a Pay now link; payments sync back",
			},
			{
				icon: CalendarClock,
				text: "One invoice per billing period",
				plan: "periodic_billing",
			},
		],
		visual: (
			<div className="grid gap-5">
				<div className="relative pr-[22%] pb-10">
					{shot(screens.cropInvoice)}
					<PhoneShot
						{...screens.invoiceEmail}
						className="absolute right-0 -bottom-4 w-[34%] max-w-[230px]"
					/>
				</div>
				{shot({
					src: "/screens/feat-billing.webp",
					width: 1400,
					height: 400,
					alt: "Billing periods: Ponsonby Apartments billed weekly, this week’s period open and closing by itself on Monday, last week’s invoiced as INV-0013.",
				})}
			</div>
		),
	},
	{
		id: "pay",
		step: "Hours & payroll",
		icon: Clock,
		title: "Hours ready for payroll.",
		lead: "Split into ordinary, weekend, public holiday and travel hours.",
		points: [
			{
				icon: CalendarDays,
				text: "NZ public holidays, including your anniversary day",
			},
			{ icon: Lock, text: "Checked before export, locked after" },
			{ icon: FileText, text: "CSV for any payroll" },
			{
				icon: XeroLogo,
				text: "Timesheets straight to Xero Payroll",
				plan: "xero_payroll",
			},
		],
		visual: (
			<div className="relative pr-[22%] pb-10">
				{shot({
					src: "/screens/feat-hours-exports.webp",
					width: 1400,
					height: 556,
					alt: "Hours exports: pay calendar, period and target, with a weekly period sent to Xero and a CSV ready to download.",
				})}
				<PhoneShot
					{...screens.fieldHours}
					className="absolute right-0 -bottom-4 w-[34%] max-w-[230px]"
				/>
			</div>
		),
	},
	{
		id: "profit",
		step: "Profit & reports",
		icon: TrendingUp,
		title: "See which jobs make money.",
		lead: "Revenue, labour and materials for every approved job, excluding GST.",
		points: [
			{
				icon: TrendingUp,
				text: "Profit and cost per job, from approved hours and job costs",
				plan: "reports",
			},
			{ icon: Undo2, text: "Rework counted as cost, never as revenue" },
			{
				icon: BarChart3,
				text: "Invoicing, jobs, people and quality reports",
				plan: "reports",
			},
			{ icon: FileText, text: "Any date range, with the data to export" },
		],
		visual: shot({
			src: "/screens/feat-profit.webp",
			width: 1400,
			height: 970,
			alt: "Labour and profit for the last 30 days: billable revenue, labour, materials, profit and cost per job, then profit by job, with the jobs that lost money in red.",
		}),
	},
	{
		id: "fix",
		step: "Complaints & rework",
		icon: MessageSquareWarning,
		title: "Complaints and rework, tracked.",
		lead: "Log a complaint from the portal, the app or the office. The original job and invoice stay unchanged.",
		points: [
			{
				icon: MessageSquareWarning,
				text: "Track every complaint to an outcome",
				plan: "service_issues",
			},
			{
				icon: Undo2,
				text: "Rework is a new job, not charged by default",
				plan: "service_issues",
			},
			{ icon: BarChart3, text: "Rework rate and most-reported places" },
		],
		visual: shot({
			src: "/screens/feat-issues.webp",
			width: 1400,
			height: 830,
			alt: "Service issues: complaints from the portal and the office, who is handling each, rework needed, and the rework rate.",
		}),
	},
	{
		id: "run",
		step: "Vehicles & live map",
		icon: Car,
		title: "Vans and equipment, tracked.",
		lead: "WOF and service reminders, and an optional live map of who is on duty.",
		points: [
			{
				icon: Car,
				text: "Vehicles and equipment, with WOF and service dates",
				plan: "assets",
			},
			{
				icon: Wrench,
				text: "Reminders before anything expires",
				plan: "assets",
			},
			{
				icon: MapPin,
				text: "Optional live map while working; never used for hours",
				plan: "gps",
			},
		],
		visual: (
			<div className="grid gap-5">
				{shot({
					src: "/screens/feat-assets.webp",
					width: 1400,
					height: 1006,
					alt: "Assets: vans and equipment, who holds them, and the next WOF, service or registration date.",
				})}
				{shot({
					src: "/screens/feat-map.webp",
					width: 1400,
					height: 873,
					alt: "The live map: who is on duty and where they were last seen, in Auckland.",
				})}
			</div>
		),
	},
];

// Every step from the stages above. The New Zealand details and what stays in Xero are as the help and pricing
// pages say them.
const local = [
	{
		icon: Percent,
		lead: "GST tax invoices.",
		text: "GST added for registered companies, none for unregistered.",
	},
	{
		icon: CalendarDays,
		lead: "Public holidays.",
		text: "National and regional, including anniversary days.",
	},
	{
		icon: XeroLogo,
		lead: "Xero.",
		text: "Invoices, payments and pay calendars.",
	},
	{
		icon: Users,
		lead: "NZD pricing.",
		text: "Pay per cleaner. Office logins are free.",
	},
];

const inXero = [
	"General ledger and bank reconciliation",
	"Card payments",
	"Pay rates, Holidays Act and pay runs",
	"GST returns",
];

function Product() {
	return (
		<div className="home">
			<section className="home-hero page-hero">
				<div className="home-frame">
					<h1>
						<strong>Schedule, record and invoice your cleaning jobs.</strong>{" "}
						Quotes, scheduling, the CleanOps app, job review, invoicing and
						payroll hours.
					</h1>
					<div className="home-actions">
						<ButtonLink href={site.app.register} size="lg" data-cta="product">
							Start a {site.trialDays}-day free trial
						</ButtonLink>
						<MoreLink href="#quote">See each step</MoreLink>
					</div>
					<nav className="page-steps" aria-label="Steps on this page">
						{stages.map((stage, index) => (
							<a key={stage.id} href={`#${stage.id}`}>
								<span aria-hidden="true">
									{String(index + 1).padStart(2, "0")}
								</span>
								{stage.step}
							</a>
						))}
					</nav>
					<div className="home-stage page-stage">
						<GradientCanvas />
						<div className="page-stage-film">
							<DemoVideo />
						</div>
					</div>
				</div>
			</section>

			{stages.map((stage, index) => {
				const Icon = stage.icon;
				return (
					<section
						key={stage.id}
						id={stage.id}
						className="home-section page-row"
						aria-labelledby={`${stage.id}-title`}
					>
						<div className="home-frame page-row-grid">
							<div className="page-row-copy">
								<p className="page-row-step">
									<span className="page-row-icon" aria-hidden="true">
										<Icon className="size-4" />
									</span>
									{String(index + 1).padStart(2, "0")} · {stage.step}
								</p>
								<h2 id={`${stage.id}-title`} className="page-row-title">
									<strong>{stage.title}</strong> {stage.lead}
								</h2>
								<ul className="page-facts">
									{stage.points.map((point) => {
										const PointIcon = point.icon;
										return (
											<li key={point.text}>
												{PointIcon === XeroLogo ? (
													<XeroLogo />
												) : (
													<PointIcon className="size-4" aria-hidden="true" />
												)}
												<span>
													{point.text}
													{point.plan && <PlanTag feature={point.plan} />}
												</span>
											</li>
										);
									})}
								</ul>
							</div>
							<div className="page-row-art">{stage.visual}</div>
						</div>
					</section>
				);
			})}

			<section className="home-section">
				<div className="home-frame">
					<h2 className="home-title">
						<strong>Built for New Zealand.</strong> The local details are
						already in.
					</h2>
					<ul className="home-trust page-trust-4">
						{local.map(({ icon: Icon, lead, text }) => (
							<li key={lead}>
								{Icon === XeroLogo ? (
									<XeroLogo />
								) : (
									<Icon className="home-trust-icon" aria-hidden="true" />
								)}
								<p>
									<strong>{lead}</strong> {text}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="home-section home-tint">
				<div className="home-frame page-split">
					<h2 className="home-title">
						<strong>Keep your accounting in Xero.</strong> CleanOps runs the
						jobs. Accounting and payroll stay in Xero.
					</h2>
					<ul className="page-list">
						{inXero.map((item) => (
							<li key={item}>
								<Check className="size-4" aria-hidden="true" />
								{item}
							</li>
						))}
					</ul>
				</div>
			</section>

			<Closing />
		</div>
	);
}
