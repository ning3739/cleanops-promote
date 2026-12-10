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
import { Fragment, useEffect, useRef, useState } from "react";
import { ButtonLink } from "#/components/button";
import { Edges, useJobEdge } from "#/components/hero-board";
import { Closing, MoreLink, Tick } from "#/components/marketing";
import { OpenCopy, Opening } from "#/components/opening";
import { PlanTag } from "#/components/plan-tag";
import { DesktopShot, PhoneClip, PhoneShot } from "#/components/screens";
import { SystemMap } from "#/components/system-map";
import { XeroLogo } from "#/components/xero-logo";
import { job } from "#/content/film";
import { type FeatureKey, hasFeature, plans } from "#/content/plans";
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
	// What this step writes onto the job's line at the top of the page. The steps past one job have none: they name
	// the feature the plans sell them by (`plan`), and their station says which plans have it.
	cell?: { k: string; v: string };
	plan?: FeatureKey;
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
					clip={fieldClips.today.ios}
					device="iphone"
					label="Today · iPhone"
					className="w-[44%] max-w-[250px]"
				/>
				<PhoneClip
					clip={fieldClips.photos.android}
					device="android"
					label="Photos · Android"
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
		plan: "reports",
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
		plan: "service_issues",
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
		plan: "assets",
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

// One job of the demo company, written as one line of words: what the page's steps add up to. The same job the home
// page follows (content/film.ts), with the figures the screens below show for it.
const jobLine = [
	job.number,
	job.customer,
	job.when,
	job.who,
	`Checklist ${job.checklist}`,
	`${job.photos} photos`,
	`${job.onSite} on site`,
	job.invoice,
];

// Which step the reader is in, for the steps bar: the last step whose section has reached the upper part of the
// window. Without scripts the bar is a plain list of links.
function useCurrentStep(ids: string[]) {
	const [current, setCurrent] = useState<string | null>(null);
	useEffect(() => {
		const sections = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);
		let frame = 0;
		const read = () => {
			frame = 0;
			const line = window.innerHeight * 0.4;
			let found: string | null = null;
			for (const section of sections) {
				if (section.getBoundingClientRect().top <= line) found = section.id;
			}
			const last = sections[sections.length - 1];
			if (last && last.getBoundingClientRect().bottom < line) found = null;
			setCurrent(found);
		};
		const queue = () => {
			if (!frame) frame = requestAnimationFrame(read);
		};
		read();
		window.addEventListener("scroll", queue, { passive: true });
		window.addEventListener("resize", queue);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", queue);
			window.removeEventListener("resize", queue);
		};
	}, [ids]);
	return current;
}

const stageIds = stages.map((stage) => stage.id);

// Which plans a feature is on, as a station says it: "On Pro and Business".
const plansWith = (key: FeatureKey) =>
	`On ${plans
		.filter((plan) => hasFeature(plan, key))
		.map((plan) => plan.name)
		.join(" and ")}`;

// Each step's ink: the first five are the job's own (quote, roster, on site, review, paid); what the plans add after
// that alternates tape black with the white sheet.
const tones = [
	"quote",
	"roster",
	"site",
	"review",
	"paid",
	"quote",
	null,
	"quote",
	null,
] as const;

function Product() {
	// The strip under Scheduling plays one job's tile through its states.
	const board = useJobEdge();
	const current = useCurrentStep(stageIds);
	// Where the steps bar is one row that scrolls sideways, the step being read is kept in view.
	const stepsNav = useRef<HTMLElement>(null);
	useEffect(() => {
		const nav = stepsNav.current;
		const link = nav?.querySelector<HTMLElement>(`a[href="#${current}"]`);
		if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
		const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		nav.scrollTo({
			left: link.offsetLeft - 24,
			behavior: calm ? "auto" : "smooth",
		});
	}, [current]);
	return (
		<>
			<Opening tone="quote" titleId="product-title">
				<OpenCopy>
					<h1 id="product-title">
						Schedule, record and invoice your cleaning jobs.
					</h1>
					<p>
						Quotes, scheduling, the CleanOps app, job review, invoicing and
						payroll hours.
					</p>
					<div className="actions">
						<ButtonLink href={site.app.register} size="lg" data-cta="product">
							Start free trial
						</ButtonLink>
						<MoreLink href="#quote">See each step</MoreLink>
					</div>
				</OpenCopy>
			</Opening>

			<div className="rise">
				<p className="jobline">
					<strong>One job, on one line.</strong>
					{jobLine.map((fact) => (
						<span key={fact}>{fact}</span>
					))}
					<span className="jobline-state">Paid</span>
				</p>
				<nav
					ref={stepsNav}
					className="steps-nav"
					aria-label="Steps on this page"
				>
					{stages.map((stage, index) => (
						<a
							key={stage.id}
							href={`#${stage.id}`}
							aria-current={current === stage.id ? "step" : undefined}
						>
							<span aria-hidden="true">
								{String(index + 1).padStart(2, "0")}
							</span>
							{stage.step}
						</a>
					))}
				</nav>

				{stages.map((stage, index) => (
					<Fragment key={stage.id}>
						<section
							id={stage.id}
							className={
								tones[index]
									? `band stage ${tones[index] === "roster" ? "band-ink" : ""}`
									: "sec stage"
							}
							data-tone={tones[index] ?? undefined}
							data-theme={
								tones[index] && tones[index] !== "roster" ? "dark" : undefined
							}
							aria-labelledby={`${stage.id}-title`}
						>
							<div>
								<h2 id={`${stage.id}-title`}>{stage.title}</h2>
								<p className="sec-lead">{stage.lead}</p>
								<ul className="facts">
									{stage.points.map((point) => {
										const PointIcon = point.icon;
										return (
											<li key={point.text}>
												<span className="glyph" aria-hidden="true">
													{PointIcon === XeroLogo ? (
														<XeroLogo />
													) : (
														<PointIcon />
													)}
												</span>
												<span>
													{point.text}
													{point.plan && <PlanTag feature={point.plan} />}
												</span>
											</li>
										);
									})}
								</ul>
								{/* Where this step sits on the line, and what it writes onto the job. */}
								<p className="station">
									<i className="station-node" aria-hidden="true" />
									<b>
										<span className="n">
											{String(index + 1).padStart(2, "0")}
										</span>{" "}
										{stage.step}
									</b>
									{stage.cell && (
										<span>
											{stage.cell.k}: {stage.cell.v}
										</span>
									)}
									{stage.plan && <span>{plansWith(stage.plan)}</span>}
								</p>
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

				<section className="band band-rows band-ink" data-tone="roster">
					<div>
						<h2>Built for New Zealand.</h2>
						<p className="sec-lead">The local details are already in.</p>
					</div>
					<ul className="rows rows-1">
						{local.map(({ icon: Icon, lead, text }) => (
							<li key={lead}>
								<span className="glyph" aria-hidden="true">
									<Icon />
								</span>
								<p>
									<strong>{lead}</strong> {text}
								</p>
							</li>
						))}
					</ul>
				</section>

				<section className="band band-rows" data-tone="paid" data-theme="dark">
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
			</div>
		</>
	);
}
