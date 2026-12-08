import { useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { site } from "#/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { SiteLink } from "./site-link";
import { ThemeToggle } from "./theme-toggle";

// Links between pages go through the router (site-link.tsx), which marks the current page; the header stays mounted.
const nav = [
	{ href: "/product", label: "Product" },
	{ href: "/pricing", label: "Pricing" },
	{ href: "/app", label: "CleanOps app" },
	{ href: "/help", label: "Help" },
] as const;

// The rail above the board: the mark, where you can go (the current page under a strip of tape), the theme, and the
// two ways into the app. Below 960px the links fold into one menu, a <details> so it opens before any script loads;
// it closes when the page changes, on Escape, and when focus or a press lands outside it.
export function SiteHeader() {
	const path = useRouterState({ select: (state) => state.location.pathname });
	const menu = useRef<HTMLDetailsElement>(null);

	// biome-ignore lint/correctness/useExhaustiveDependencies: the page changing is what closes the menu.
	useEffect(() => {
		if (menu.current) menu.current.open = false;
	}, [path]);
	useEffect(() => {
		const el = menu.current;
		if (!el) return;
		const outside = (event: Event) => {
			if (el.open && !el.contains(event.target as Node)) el.open = false;
		};
		const onEscape = (event: KeyboardEvent) => {
			if (event.key !== "Escape" || !el.open) return;
			el.open = false;
			el.querySelector("summary")?.focus();
		};
		document.addEventListener("pointerdown", outside);
		document.addEventListener("focusin", outside);
		document.addEventListener("keydown", onEscape);
		return () => {
			document.removeEventListener("pointerdown", outside);
			document.removeEventListener("focusin", outside);
			document.removeEventListener("keydown", onEscape);
		};
	}, []);

	return (
		<header className="rail">
			<div className="rail-in">
				<SiteLink href="/" aria-label="CleanOps home" className="rail-logo">
					<Logo />
				</SiteLink>
				<nav aria-label="Main" className="rail-nav">
					{nav.map((item) => (
						<SiteLink key={item.href} href={item.href}>
							{item.label}
						</SiteLink>
					))}
				</nav>
				<div className="rail-end">
					<ThemeToggle />
					<ButtonLink
						href={site.app.signIn}
						intent="ghost"
						className="rail-signin"
					>
						Sign in
					</ButtonLink>
					<ButtonLink href={site.app.register} data-cta="header">
						Start free trial
					</ButtonLink>
					<details ref={menu} className="menu">
						<summary aria-label="Menu">
							<Menu className="menu-open" aria-hidden="true" />
							<X className="menu-close" aria-hidden="true" />
							<span>Menu</span>
						</summary>
						<nav aria-label="Main (menu)" className="menu-list">
							{nav.map((item) => (
								<SiteLink key={item.href} href={item.href}>
									{item.label}
								</SiteLink>
							))}
							<a href={site.app.signIn}>Sign in</a>
						</nav>
					</details>
				</div>
			</div>
		</header>
	);
}
