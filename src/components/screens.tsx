import { Pause, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

// Real screens from the product, captured from the demo company (Sparkle Cleaning) and served from public/screens.

type ShotProps = {
	src: string;
	alt: string;
	width: number;
	height: number;
	className?: string;
	priority?: boolean;
};

// A desktop capture of the office app, pinned flat to the board inside a hairline. On a phone a full-width desktop
// capture is too small to read, so it is drawn at 1.6× and cut on the right (styles.css, .desktop-shot).
export function DesktopShot({
	src,
	alt,
	width,
	height,
	className = "",
	priority = false,
	children,
}: ShotProps & { children?: React.ReactNode }) {
	return (
		<figure className={`desktop-shot ${className}`}>
			<img
				src={src}
				alt={alt}
				width={width}
				height={height}
				loading={priority ? "eager" : "lazy"}
				fetchPriority={priority ? "high" : undefined}
				decoding="async"
			/>
			{children}
		</figure>
	);
}

type DeviceKind = "iphone" | "android";

// The hardware around a screen (styles/device.css): the band, its buttons, the glass, and the front camera on top of
// whatever the screen shows.
function Device({
	kind,
	label,
	control,
	className = "",
	children,
}: {
	kind: DeviceKind;
	label?: string;
	// A button that belongs to what is on the screen (a clip's pause), under the phone beside its name.
	control?: ReactNode;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<figure className={`device-host iphone-host min-w-0 shrink-0 ${className}`}>
			<div className={`device device-${kind}`}>
				{kind === "iphone" ? (
					<>
						<span
							className="device-button is-left device-action"
							aria-hidden="true"
						/>
						<span
							className="device-button is-left device-volume-up"
							aria-hidden="true"
						/>
						<span
							className="device-button is-left device-volume-down"
							aria-hidden="true"
						/>
						<span
							className="device-button is-right device-side"
							aria-hidden="true"
						/>
						<span
							className="device-button device-camera-control"
							aria-hidden="true"
						/>
					</>
				) : (
					<>
						<span className="device-button device-power" aria-hidden="true" />
						<span className="device-button device-volume" aria-hidden="true" />
					</>
				)}
				<div className="device-band">
					<div className="device-glass">
						<div className="device-screen">
							{children}
							<span className="device-island" aria-hidden="true" />
						</div>
					</div>
				</div>
			</div>
			{label || control ? (
				<figcaption className="device-label">
					{label}
					{control}
				</figcaption>
			) : null}
		</figure>
	);
}

// A capture of the portal, a quote or an email on the customer's phone (402 points wide, with the status bar already
// in it), in the iPhone body.
export function PhoneShot({
	src,
	alt,
	width,
	height,
	className = "",
	priority = false,
}: ShotProps) {
	return (
		<Device kind="iphone" className={className}>
			<img
				src={src}
				alt={alt}
				width={width}
				height={height}
				loading={priority ? "eager" : "lazy"}
				decoding="async"
			/>
		</Device>
	);
}

export type Clip = {
	src: string;
	poster: string;
	width: number;
	height: number;
	alt: string;
};

// A recording of the field app from the iPhone simulator or the Android emulator, playing in that phone's body. It
// loops without sound while it is on screen and stops when it is not; before it loads, with scripts off, or when the
// visitor asked for less motion, the phone shows the recording's first frame.
export function PhoneClip({
	clip,
	device,
	label,
	className = "",
	priority = false,
}: {
	clip: Clip;
	device: DeviceKind;
	label?: string;
	className?: string;
	priority?: boolean;
}) {
	const video = useRef<HTMLVideoElement>(null);
	// The clip loops for as long as it is on screen, so it has its own pause (WCAG 2.2.2). Pausing one clip leaves
	// the others alone.
	const [paused, setPaused] = useState(false);
	const pausedRef = useRef(paused);
	pausedRef.current = paused;
	const [moves, setMoves] = useState(false);
	useEffect(() => {
		const el = video.current;
		if (!el || !("IntersectionObserver" in window)) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setMoves(true);
		const watch = new IntersectionObserver(
			([entry]) => {
				el.dataset.seen = entry?.isIntersecting ? "1" : "";
				if (entry?.isIntersecting && !pausedRef.current)
					void el.play().catch(() => {});
				else el.pause();
			},
			{ threshold: 0.35 },
		);
		watch.observe(el);
		return () => watch.disconnect();
	}, []);
	const toggle = () => {
		const el = video.current;
		const next = !paused;
		setPaused(next);
		if (!el) return;
		if (next) el.pause();
		else if (el.dataset.seen) void el.play().catch(() => {});
	};
	const name = label ?? "phone";
	return (
		<Device
			kind={device}
			label={label}
			className={className}
			control={
				moves ? (
					<button
						type="button"
						className="clip-pause"
						aria-pressed={paused}
						aria-label={`${paused ? "Play" : "Pause"} the ${name} recording`}
						onClick={toggle}
					>
						{paused ? (
							<Play aria-hidden="true" />
						) : (
							<Pause aria-hidden="true" />
						)}
					</button>
				) : null
			}
		>
			<video
				ref={video}
				src={clip.src}
				poster={clip.poster}
				width={clip.width}
				height={clip.height}
				muted
				loop
				playsInline
				preload={priority ? "metadata" : "none"}
				disablePictureInPicture
				aria-label={clip.alt}
			/>
		</Device>
	);
}
