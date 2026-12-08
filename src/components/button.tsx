import type { AnchorHTMLAttributes } from "react";
import { SiteLink } from "./site-link";

// primary: tape black. secondary: outlined in tape. ghost: bare. inverse and inverse-quiet: on the black panel.
type Intent = "primary" | "secondary" | "ghost" | "inverse" | "inverse-quiet";
type Size = "md" | "lg";

// Every call to action on the site is a link: to the app, to another page, or to an email address.
export function ButtonLink({
	intent = "primary",
	size = "md",
	className = "",
	...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
	href: string;
	intent?: Intent;
	size?: Size;
}) {
	return (
		<SiteLink
			{...props}
			className={`btn btn-${intent} btn-${size} ${className}`}
		/>
	);
}
