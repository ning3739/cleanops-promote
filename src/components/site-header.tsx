import { site } from "#/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { SiteLink } from "./site-link";
import { ThemeToggle } from "./theme-toggle";

// Links between pages go through the router (site-link.tsx), which marks the current page; the header stays mounted.
const nav = [
	{ href: "/product", label: "Product" },
	{ href: "/pricing", label: "Pricing" },
	{ href: "/app", label: "CleanOps app", short: "App" },
	{ href: "/help", label: "Help" },
] as const;

export function SiteHeader() {
	return (
		<header className="site-header sticky top-0 z-40 border-b border-line text-ink">
			<div className="marketing-container flex h-16 items-center gap-3 sm:gap-6">
				<SiteLink
					href="/"
					aria-label="CleanOps home"
					className="flex min-h-11 shrink-0 items-center no-underline"
				>
					<Logo />
				</SiteLink>
				<nav
					aria-label="Main"
					className="ml-8 hidden items-center gap-1 lg:flex"
				>
					{nav.map((item) => (
						<SiteLink
							key={item.label}
							href={item.href}
							className="rounded-md px-3 py-2 text-[14px] font-medium text-ink-muted no-underline hover:text-ink aria-[current=page]:text-ink"
						>
							{item.label}
						</SiteLink>
					))}
				</nav>
				<div className="ml-auto flex items-center gap-1 sm:gap-2">
					<ThemeToggle />
					<ButtonLink
						href={site.app.signIn}
						intent="ghost"
						className="max-sm:h-11 max-sm:px-3"
					>
						Sign in
					</ButtonLink>
					<ButtonLink
						href={site.app.register}
						data-cta="header"
						className="max-sm:h-11 max-sm:px-3.5"
					>
						Start free trial
					</ButtonLink>
				</div>
			</div>
			<nav
				aria-label="Main (mobile)"
				className="border-t border-line lg:hidden"
			>
				<div className="site-nav-row grid grid-cols-4">
					{nav.map((item) => (
						<SiteLink
							key={item.label}
							href={item.href}
							className="flex min-h-11 items-center justify-center text-[14px] text-ink-muted no-underline hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-ink"
						>
							{"short" in item ? item.short : item.label}
						</SiteLink>
					))}
				</div>
			</nav>
		</header>
	);
}
