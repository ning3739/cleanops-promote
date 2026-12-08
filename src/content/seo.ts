import { site } from "#/site";
import { plans } from "./plans";
import { recording } from "./screens";

type JsonLd = Record<string, unknown>;

// Head tags for one page: title, description, canonical, the Open Graph pair that share previews read, and the page's
// structured data. Every page but the home page also carries its place in the site (`crumb`, its short name), so search
// results can show "cleanops.nz › Pricing" rather than the bare address.
export function pageHead(
	path: string,
	title: string,
	description: string,
	{ crumb, jsonLd = [] }: { crumb?: string; jsonLd?: JsonLd[] } = {},
) {
	const url = `${site.origin}${path}`;
	const data = crumb ? [...jsonLd, breadcrumbJsonLd(crumb, url)] : jsonLd;
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
		],
		links: [{ rel: "canonical", href: url }],
		scripts: data.map((item) => ({
			type: "application/ld+json",
			children: JSON.stringify(item),
		})),
	};
}

function breadcrumbJsonLd(name: string, url: string): JsonLd {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: site.name,
				item: `${site.origin}/`,
			},
			{ "@type": "ListItem", position: 2, name, item: url },
		],
	};
}

// The site's name for search results ("CleanOps" rather than the domain). Home page only.
export const websiteJsonLd: JsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: site.name,
	url: `${site.origin}/`,
	inLanguage: "en-NZ",
	publisher: { "@type": "Organization", name: site.company.legalName },
};

export const organizationJsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: site.company.legalName,
	brand: site.name,
	url: site.origin,
	logo: `${site.origin}/apple-touch-icon.png`,
	email: site.contact.email,
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "customer support",
		email: site.contact.email,
		areaServed: "NZ",
		availableLanguage: "en",
	},
	address: {
		"@type": "PostalAddress",
		addressLocality: site.company.city,
		addressRegion: site.company.region,
		addressCountry: "NZ",
	},
};

// What CleanOps is and what it costs. Only facts the site states: no ratings or reviews, which CleanOps does not have.
export const softwareJsonLd: JsonLd = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: site.name,
	url: `${site.origin}/`,
	image: `${site.origin}/og.png`,
	screenshot: `${site.origin}/screens/office-today.webp`,
	applicationCategory: "BusinessApplication",
	applicationSubCategory: "Field service management",
	operatingSystem: "Web, iOS, Android",
	inLanguage: "en-NZ",
	description:
		"Job management for New Zealand cleaning companies: quotes, recurring jobs, checklists, photos, hours and GST invoices, with Xero.",
	featureList: [
		"Quotes customers accept online",
		"Recurring jobs and a weekly schedule",
		"Field app for iPhone and Android that works without signal",
		"Photo checklists and job review",
		"GST invoices sent to Xero with a Pay now link",
		"One invoice per billing period",
		"Hours exported to Xero Payroll",
		"Profit per job and reports",
		"Complaints and rework",
		"Customer portal",
	],
	offers: plans.map((plan) => ({
		"@type": "Offer",
		name: plan.name,
		price: plan.monthly,
		priceCurrency: "NZD",
		priceSpecification: {
			"@type": "UnitPriceSpecification",
			price: plan.monthly,
			priceCurrency: "NZD",
			unitText: "MONTH",
			valueAddedTaxIncluded: false,
		},
		description: `${plan.seats} field staff included. Price per month, excluding GST.`,
		url: `${site.origin}/pricing`,
	})),
	publisher: { "@type": "Organization", name: site.company.legalName },
};

// The product film on the home page, so it can appear in video results.
export const filmJsonLd: JsonLd = {
	"@context": "https://schema.org",
	"@type": "VideoObject",
	name: "From quote to paid, in CleanOps",
	description:
		"One cleaning job in CleanOps and Xero: a quote the customer accepts on their phone, a recurring job, the schedule, the field app on iPhone and Android, review, a GST invoice paid by card, hours to payroll, and rework after a complaint.",
	thumbnailUrl: `${site.origin}${recording.poster}`,
	contentUrl: `${site.origin}${recording.src}`,
	uploadDate: recording.published,
	duration: `PT${Math.floor(recording.seconds / 60)}M${recording.seconds % 60}S`,
	inLanguage: "en-NZ",
};

export function faqJsonLd(items: { question: string; answer: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: { "@type": "Answer", text: item.answer },
		})),
	};
}
