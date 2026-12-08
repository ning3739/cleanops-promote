import { createFileRoute } from "@tanstack/react-router";
import {
	Ban,
	BarChart3,
	CalendarClock,
	CalendarDays,
	Camera,
	Car,
	CircleCheck,
	FileText,
	KeyRound,
	Lock,
	Mail,
	MapPin,
	MessageSquareWarning,
	PauseCircle,
	Percent,
	Repeat,
	ShieldCheck,
	TrendingUp,
	Undo2,
	Users,
	WifiOff,
	Wrench,
} from "lucide-react";
import { Fragment } from "react";
import { ButtonLink } from "#/components/button";
import { DemoVideo } from "#/components/demo-video";
import { Edges, useJobEdge } from "#/components/hero-board";
import { Closing, MoreLink, Tick } from "#/components/marketing";
import { PlanTag } from "#/components/plan-tag";
import { DesktopShot, PhoneClip, PhoneShot } from "#/components/screens";
import { SystemMap } from "#/components/system-map";
import { XeroLogo } from "#/components/xero-logo";
import type { FeatureKey } from "#/content/plans";
import { fieldClips, screens } from "#/content/screens";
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
	title: string;
	lead: string;
	// What this step writes onto the job's line at the top of the page (the steps past one job have none).
	cell?: { k: string; v: string };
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
		title: "Quotes your customer accepts online.",
		lead: "Fixed price or hourly. Accepted quotes turn into jobs.",
		cell: { k: "Customer", v: "Kauri Dental" },
		points: [
			{ icon: FileText, text: "Service catalogue with prices per line" },
			{ icon: CircleCheck, text: "Accept or decline from a link, no login" },
			{ icon: Repeat, text: "Becomes a one-off or a recurring job" },
		],
		visual: (
			<div className="pair">
				{shot({
					src: "/screens/feat-quotes.webp",
					width: 1362,
					height: 593,
					alt: "Quotes: sent, accepted, declined and expired, with totals including GST and how each was answered.",
				})}
				<PhoneShot {...screens.quotePhone} />
			</div>
		),
	},
	{
		id: "plan",
		step: "Scheduling",
		title: "Recurring jobs that book themselves.",
		lead: "Set how often you clean and how often you bill, separately.",
		cell: { k: "When", v: "Tue 8 Dec, 11:00–13:00" },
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
					width: 1362,
					height: 793,
					alt: "A recurring job from an accepted quote: a deep clean weekly on Friday, NZ$437 including GST, with its next jobs booked.",
				})}
				{shot(screens.cropSchedule)}
			</div>
		),
	},
	{
		id: "do",
		step: "CleanOps app",
		title: "Job details and checklists on site.",
		lead: "iPhone and Android. Works offline.",
		cell: { k: "Who", v: "Ana Field" },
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
				<PhoneClip
					clip={fieldClips.job.ios}
					device="iphone"
					label="iPhone"
					className="w-[44%] max-w-[250px]"
				/>
				<PhoneClip
					clip={fieldClips.checklist.android}
					device="android"
					label="Android"
					className="mt-14 w-[44%] max-w-[250px]"
				/>
			</div>
		),
	},
	{
		id: "check",
		step: "Job review",
		title: "Review the job, then approve.",
		lead: "Hours, photos and the checklist on one screen. Approval clears jobs for billing and hours for export.",
		cell: { k: "Checklist", v: "15 of 15 · 6 photos" },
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
		title: "GST invoices from approved jobs.",
		lead: "One invoice per job, or one per customer per period.",
		cell: { k: "Invoice", v: "NZ$172.50 incl. GST" },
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
				text: "Connect Xero to send invoices and sync payments",
			},
			{
				icon: CalendarClock,
				text: "One invoice per billing period",
				plan: "periodic_billing",
			},
		],
		visual: (
			<div className="grid gap-5">
				<div className="pair">
					{shot(screens.cropInvoice)}
					<PhoneShot {...screens.invoiceEmail} />
				</div>
				{shot({
					src: "/screens/feat-billing.webp",
					width: 1362,
					height: 473,
					alt: "Billing periods: Ponsonby Apartments billed weekly, one period open and the one before it invoiced as INV-0013.",
				})}
			</div>
		),
	},
	{
		id: "pay",
		step: "Hours & payroll",
		title: "Hours ready for payroll.",
		lead: "Split into ordinary, weekend, public holiday and travel hours.",
		cell: { k: "On site", v: "2h 00m" },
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
			<div className="pair">
				{shot({
					src: "/screens/feat-hours-exports.webp",
					width: 1362,
					height: 528,
					alt: "Hours exports: pay calendar, period and target, with a weekly period sent to Xero and a CSV ready to download.",
				})}
				<PhoneClip clip={fieldClips.hours.android} device="android" />
			</div>
		),
	},
	{
		id: "profit",
		step: "Profit & reports",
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
			width: 1362,
			height: 1153,
			alt: "Labour and profit for the last 30 days: billable revenue, labour, materials, profit and cost per job, then profit by job, with the jobs that lost money in red.",
		}),
	},
	{
		id: "fix",
		step: "Complaints & rework",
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
			width: 1362,
			height: 673,
			alt: "Service issues: complaints from the portal and the office, who is handling each, rework needed, and the rework rate.",
		}),
	},
	{
		id: "run",
		step: "Vehicles & live map",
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
					width: 1362,
					height: 1040,
					alt: "Assets: vans and equipment, who holds them, and the next WOF, service or registration date.",
				})}
				{shot({
					src: "/screens/feat-map.webp",
					width: 1362,
					height: 703,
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
		text: "Priced by team size. Office logins are free.",
	},
];

const inXero = [
	"General ledger and bank reconciliation",
	"Card payments",
	"Pay rates, Holidays Act and pay runs",
	"GST returns",
];

// One job of the demo company, written across one line: what the page's steps add up to. The same job the home page
// follows on its roster, with the figures the screens below show for it.
const jobLine: { k: string; v: React.ReactNode }[] = [
	{ k: "Job", v: "JOB-0213" },
	{ k: "Customer", v: "Kauri Dental" },
	{ k: "When", v: "Tue 8 Dec, 11:00–13:00" },
	{
		k: "Who",
		v: (
			<>
				<span
					className="magnet magnet-sm"
					style={{ background: "var(--avatar-7-surface)" }}
					aria-hidden="true"
				>
					AF
				</span>
				Ana Field
			</>
		),
	},
	{ k: "Checklist", v: "15 of 15" },
	{ k: "Photos", v: "6" },
	{ k: "On site", v: "2h 00m" },
	{ k: "Invoice", v: "NZ$172.50 incl. GST" },
	{ k: "Status", v: <span className="tag tag-ok">Paid</span> },
];

function Product() {
	// The strip under Scheduling plays one job's tile through its states.
	const board = useJobEdge();
	return (
		<>
			<section className="page-hero">
				<h1>Schedule, record and invoice your cleaning jobs.</h1>
				<p className="page-lead">
					Quotes, scheduling, the CleanOps app, job review, invoicing and
					payroll hours.
				</p>
				<div className="actions">
					<ButtonLink href={site.app.register} size="lg" data-cta="product">
						Start a {site.trialDays}-day free trial
					</ButtonLink>
					<MoreLink href="#quote">See each step</MoreLink>
				</div>

				<div className="jobline-wrap">
					<p className="jobline-cap">
						<strong>One job, on one line.</strong>
						<span>Each step below adds to it.</span>
					</p>
					<dl className="ledger jobline">
						{jobLine.map((cell) => (
							<div key={cell.k}>
								<dt>{cell.k}</dt>
								<dd className="v">{cell.v}</dd>
							</div>
						))}
					</dl>
					<nav className="steps-nav" aria-label="Steps on this page">
						{stages.map((stage, index) => (
							<a key={stage.id} href={`#${stage.id}`}>
								<span aria-hidden="true">
									{String(index + 1).padStart(2, "0")}
								</span>
								{stage.step}
							</a>
						))}
					</nav>
				</div>

				<div className="film-stage">
					<DemoVideo />
				</div>
			</section>

			{stages.map((stage, index) => (
				<Fragment key={stage.id}>
					<section
						id={stage.id}
						className="sec stage"
						aria-labelledby={`${stage.id}-title`}
					>
						<div>
							<p className="stage-step">
								<span className="n">{String(index + 1).padStart(2, "0")}</span>
								{stage.step}
								{stage.cell && (
									<span className="stage-cell">
										<span className="k">{stage.cell.k}</span>
										{stage.cell.v}
									</span>
								)}
							</p>
							<h2 id={`${stage.id}-title`}>{stage.title}</h2>
							<p className="sec-lead">{stage.lead}</p>
							<ul className="facts">
								{stage.points.map((point) => {
									const PointIcon = point.icon;
									return (
										<li key={point.text}>
											<span className="glyph" aria-hidden="true">
												{PointIcon === XeroLogo ? <XeroLogo /> : <PointIcon />}
											</span>
											<span>
												{point.text}
												{point.plan && <PlanTag feature={point.plan} />}
											</span>
										</li>
									);
								})}
							</ul>
						</div>
						<div className="stage-art">{stage.visual}</div>
					</section>
					{stage.id === "plan" && <Edges board={board} />}
				</Fragment>
			))}

			<section className="sec">
				<div className="sec-head">
					<h2>How it fits together.</h2>
					<p className="sec-lead">
						Office on the web, cleaners on the app, customers on a link.
					</p>
				</div>
				<SystemMap />
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Built for New Zealand.</h2>
					<p className="sec-lead">The local details are already in.</p>
				</div>
				<ul className="rows">
					{local.map(({ icon: Icon, lead, text }) => (
						<li key={lead}>
							<span className="glyph" aria-hidden="true">
								{Icon === XeroLogo ? <XeroLogo /> : <Icon />}
							</span>
							<p>
								<strong>{lead}</strong> {text}
							</p>
						</li>
					))}
				</ul>
			</section>

			<section className="sec sec-row">
				<div>
					<h2>Keep your accounting in Xero.</h2>
					<p className="sec-lead">
						CleanOps runs the jobs. Accounting and payroll stay in Xero.
					</p>
				</div>
				<ul className="checks">
					{inXero.map((item) => (
						<li key={item}>
							<Tick />
							{item}
						</li>
					))}
				</ul>
			</section>

			<Closing />
		</>
	);
}
