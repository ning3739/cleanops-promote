import { site } from "#/site";

// Two sentences at most per answer. Every claim here is checked against the product (产品报告, plans.py); change the
// product first, then this.
// Every general question, in full on /help.
export const helpFaq = [
	{
		question: "What if there is no signal?",
		answer:
			"The app keeps working. Work is saved on the phone and sent when signal returns.",
	},
	{
		question: "Do my cleaners need their own phones?",
		answer: "Yes, a recent iPhone or Android phone.",
	},
	{
		question: "Can I move across from spreadsheets?",
		answer: "Yes. Import customers and properties, then add current jobs.",
	},
	{
		question: "Is this monitoring my staff?",
		answer:
			"No. Location is off by default, runs only while someone is working, and never sets hours.",
	},
	{
		question: "Does it work with Xero?",
		answer:
			"Yes. Invoices go to Xero and payments sync back. Timesheets go to Xero Payroll on Pro and Business.",
	},
	{
		question: "Do you do payroll or accounting?",
		answer:
			"No. CleanOps sends invoices and hours to Xero; Xero handles pay runs and GST returns.",
	},
	{
		question: "What happens if I stop paying?",
		answer:
			"The account goes read-only and you can still export everything. Data is kept 30 days after a trial and 90 days after a paid plan, and we email before deleting.",
	},
	{
		question: "Who makes CleanOps?",
		answer: `${site.company.name}, a software company in ${site.company.city}, New Zealand.`,
	},
];

// The home page asks only the three an owner raises before trying it: the cost of switching, what the cleaners will
// make of it, and the way out. The rest are /help's.
const first = [
	"Can I move across from spreadsheets?",
	"Is this monitoring my staff?",
	"What happens if I stop paying?",
];
export const homeFaq = helpFaq.filter((item) => first.includes(item.question));

export const pricingFaq = [
	{
		question: "What counts as a seat?",
		answer:
			"A seat covers an active field worker, including contractors, or a pending invitation for a new field worker. Office logins are free.",
	},
	{
		question: "Can I change plan later?",
		answer: "Yes, up or down, any time. Downgrading never deletes data.",
	},
	{
		question: "What happens when the trial ends?",
		answer:
			"Without a paid plan, you have 30 days of read-only access to export your data before it’s deleted.",
	},
	{
		question: "Is there an annual price?",
		answer:
			"Yes. Yearly costs ten months instead of twelve. Extra seats and storage are billed monthly.",
	},
];
