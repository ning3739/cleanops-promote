// The demo job the site follows from quote to paid: the run on the home page and the ledger on the product page.
// The same job as the roster (JOB-0213, the development seed).
export const job = {
	number: "JOB-0213",
	customer: "Kauri Dental",
	when: "Tue 8 Dec, 11:00–13:00",
	who: "Ana Field",
	checklist: "15 of 15",
	photos: "6",
	onSite: "2h 00m",
	invoice: "NZ$172.50 incl. GST",
} as const;
