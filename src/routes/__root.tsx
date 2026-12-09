import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { NotFound } from "#/components/not-found";
import { RouteFocus } from "#/components/route-focus";
import { SiteFooter } from "#/components/site-footer";
import { SiteHeader } from "#/components/site-header";
import { THEME_SCRIPT } from "#/components/theme-toggle";
import { organizationJsonLd } from "#/content/seo";
import { site } from "#/site";
import appCss from "../styles.css?url";

// The share image (public/og.png, drawn by scripts/og.html): what it shows, for people who cannot see it.
const OG_ALT =
	"CleanOps: see every clean done before you send the invoice. For New Zealand cleaning companies, with Xero. Beside it, the office Today screen.";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			// The film's ground under the rail (--film-ground), by day and by night.
			{
				name: "theme-color",
				content: "#e7e9ec",
				media: "(prefers-color-scheme: light)",
			},
			{
				name: "theme-color",
				content: "#08090b",
				media: "(prefers-color-scheme: dark)",
			},
			{ property: "og:site_name", content: site.name },
			{ property: "og:locale", content: "en_NZ" },
			{ property: "og:type", content: "website" },
			{ property: "og:image", content: `${site.origin}/og.png` },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ property: "og:image:alt", content: OG_ALT },
			{ name: "twitter:card", content: "summary_large_image" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48" },
			{
				rel: "icon",
				href: "/favicon-32x32.png",
				type: "image/png",
				sizes: "32x32",
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml",
				sizes: "any",
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180",
			},
		],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(organizationJsonLd),
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en-NZ" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string, applies the saved theme before paint */}
				<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
				<HeadContent />
			</head>
			<body>
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:font-bold focus:text-ink-inverse"
				>
					Skip to content
				</a>
				<SiteHeader />
				<main id="main" tabIndex={-1} className="outline-none">
					{/* The sheet (DESIGN.md): every route opens on film and continues on this surface. */}
					<div className="sheet">{children}</div>
				</main>
				<SiteFooter />
				<RouteFocus />
				<Scripts />
			</body>
		</html>
	);
}
