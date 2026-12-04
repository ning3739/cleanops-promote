import {
	createRouter as createTanStackRouter,
	ErrorComponent,
	type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { routeTree } from "./routeTree.gen";

// The first visit to any page is its prerendered HTML. After that the router draws each page in place: every page link
// fetches its route's code as soon as it is on screen (the site has seven small pages), so a page change waits for
// nothing and the header and footer stay put. The scroll jumps to the top of the new page instead of gliding there,
// which the page's smooth scrolling for anchors would otherwise do.
export function getRouter() {
	const router = createTanStackRouter({
		routeTree,
		scrollRestoration: true,
		scrollRestorationBehavior: "instant",
		defaultPreload: "render",
		defaultErrorComponent: RouteError,
	});

	return router;
}

// A tab left open across a deploy can ask for a route's code by a name the new build no longer has. Then the page is
// loaded in full from the server instead, once per address, so the visitor still gets the page they asked for.
const STALE_CHUNK =
	/dynamically imported module|importing a module script failed|error loading dynamically imported module|failed to fetch/i;

function RouteError({ error }: ErrorComponentProps) {
	const stale = error instanceof Error && STALE_CHUNK.test(error.message);
	const [reloading, setReloading] = useState(stale);
	useEffect(() => {
		if (!stale) return;
		const key = `cleanops-reloaded:${location.pathname}`;
		if (sessionStorage.getItem(key)) {
			setReloading(false);
			return;
		}
		sessionStorage.setItem(key, "1");
		location.reload();
	}, [stale]);
	return reloading ? null : <ErrorComponent error={error} />;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
