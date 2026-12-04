import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

// After a page change drawn in place, focus moves to the start of the new page's content, as a full page load would
// put it, so a screen reader reads the new page and the next Tab starts there. Not on the first load.
export function RouteFocus() {
	const router = useRouter();
	useEffect(
		() =>
			router.subscribe("onResolved", ({ fromLocation, pathChanged }) => {
				if (!fromLocation || !pathChanged) return;
				document.getElementById("main")?.focus({ preventScroll: true });
			}),
		[router],
	);
	return null;
}
