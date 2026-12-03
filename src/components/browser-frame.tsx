import { Lock } from "lucide-react";

// A desktop capture of the office app inside a plain browser window: three dots and the app's address. Purely
// decorative chrome; the capture is the content.
export function BrowserFrame({
	src,
	alt,
	width,
	height,
	priority = false,
	className = "",
}: {
	src: string;
	alt: string;
	width: number;
	height: number;
	priority?: boolean;
	className?: string;
}) {
	return (
		<figure className={`browser-frame ${className}`}>
			<div className="browser-bar" aria-hidden="true">
				<span className="browser-dots">
					<span />
					<span />
					<span />
				</span>
				<span className="browser-address">
					<Lock />
					app.cleanops.nz
				</span>
			</div>
			<img
				src={src}
				alt={alt}
				width={width}
				height={height}
				loading={priority ? "eager" : "lazy"}
				fetchPriority={priority ? "high" : undefined}
				decoding="async"
			/>
		</figure>
	);
}
