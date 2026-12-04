import { Link, type LinkProps } from "@tanstack/react-router";
import type { AnchorHTMLAttributes } from "react";

// A link that stays in the page when it can. A path on this site ("/pricing") goes through the router: the first visit
// is the prerendered HTML, and every page after it is drawn in place, with the header and footer kept. Anything else (the
// app, the stores, an email address, an anchor on the same page) is a plain link. The current page is marked with
// aria-current, matched exactly so that "/" is not current everywhere.
export function SiteLink({
	href,
	...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
	if (href.startsWith("/") && !href.startsWith("//")) {
		const [to, hash] = href.split("#");
		return (
			<Link
				{...props}
				to={to as LinkProps["to"]}
				hash={hash}
				activeOptions={{ exact: true, includeHash: false }}
			/>
		);
	}
	return <a {...props} href={href} />;
}
