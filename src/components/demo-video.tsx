import {
	Maximize,
	Minimize,
	Pause,
	Play,
	RotateCcw,
	Volume2,
	VolumeX,
} from "lucide-react";
import {
	type CSSProperties,
	type KeyboardEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { recording, screens } from "#/content/screens";

// The total rounds, like the "111s" on the start button; the position counts whole seconds gone.
const clock = (seconds: number, round = Math.floor) => {
	const s = Math.max(0, round(seconds));
	return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// Fullscreen on the player itself keeps these controls; iPhone Safari only puts the video element fullscreen, with
// its own controls.
type WebkitVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

// The overview starts on request and then plays with the site's own controls: play and pause, a scrubber, sound and
// fullscreen, from the pointer or the keyboard (space or K, arrows, M, F). While it plays they fade after a moment
// without movement, even under a resting pointer, leaving a thin progress line; they stay while the scrubber is
// dragged or the keyboard is in them.
export function DemoVideo() {
	const player = useRef<HTMLDivElement>(null);
	const ref = useRef<HTMLVideoElement>(null);
	const idleTimer = useRef<number | undefined>(undefined);
	const [started, setStarted] = useState(false);
	const [playing, setPlaying] = useState(false);
	const [ended, setEnded] = useState(false);
	const [time, setTime] = useState(0);
	const [duration, setDuration] = useState<number>(recording.seconds);
	const [buffered, setBuffered] = useState(0);
	const [muted, setMuted] = useState(false);
	const [fullscreen, setFullscreen] = useState(false);
	const [idle, setIdle] = useState(false);

	// Any movement brings the controls back; while playing they leave again after a moment.
	const wake = useCallback(() => {
		setIdle(false);
		window.clearTimeout(idleTimer.current);
		idleTimer.current = window.setTimeout(() => {
			const video = ref.current;
			const busy = player.current
				?.querySelector(".demo-controls")
				?.matches(":active, :has(:active), :has(:focus-visible)");
			if (video && !video.paused && !busy) setIdle(true);
		}, 2500);
	}, []);

	useEffect(() => () => window.clearTimeout(idleTimer.current), []);
	useEffect(() => {
		const change = () =>
			setFullscreen(document.fullscreenElement === player.current);
		document.addEventListener("fullscreenchange", change);
		return () => document.removeEventListener("fullscreenchange", change);
	}, []);

	const start = () => {
		const video = ref.current;
		if (!video) return;
		setStarted(true);
		video.play().catch(() => setPlaying(false));
		wake();
	};
	const toggle = () => {
		const video = ref.current;
		if (!video) return;
		if (video.paused || video.ended)
			video.play().catch(() => setPlaying(false));
		else video.pause();
		wake();
	};
	const seek = (to: number) => {
		const video = ref.current;
		if (!video) return;
		video.currentTime = Math.min(Math.max(to, 0), duration);
		setTime(video.currentTime);
		wake();
	};
	const toggleMute = () => {
		const video = ref.current;
		if (!video) return;
		video.muted = !video.muted;
		setMuted(video.muted);
		wake();
	};
	const toggleFullscreen = () => {
		const video = ref.current as WebkitVideo | null;
		const box = player.current;
		if (!video || !box) return;
		if (document.fullscreenElement) void document.exitFullscreen();
		else if (box.requestFullscreen)
			void box.requestFullscreen().catch(() => video.webkitEnterFullscreen?.());
		else video.webkitEnterFullscreen?.();
		wake();
	};
	const keys = (event: KeyboardEvent<HTMLDivElement>) => {
		if (!started || event.target instanceof HTMLInputElement) return;
		const actions: Record<string, () => void> = {
			" ": toggle,
			k: toggle,
			ArrowLeft: () => seek(time - 5),
			ArrowRight: () => seek(time + 5),
			m: toggleMute,
			f: toggleFullscreen,
		};
		const action = actions[event.key];
		if (
			!action ||
			(event.key === " " && event.target instanceof HTMLButtonElement)
		)
			return;
		event.preventDefault();
		action();
	};

	const progress = duration ? (time / duration) * 100 : 0;
	const loaded = duration ? (buffered / duration) * 100 : 0;
	const showControls = started && (!playing || !idle);

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: the keys are shortcuts; every control is also a button
		<div
			ref={player}
			className="demo-player"
			data-started={started || undefined}
			data-idle={(started && playing && idle) || undefined}
			onPointerMove={started ? wake : undefined}
			onKeyDown={keys}
		>
			<video
				ref={ref}
				playsInline
				preload="none"
				poster={screens.officeToday.src}
				aria-label="CleanOps product walkthrough"
				className="block aspect-video w-full bg-surface object-cover"
				onClick={started ? toggle : start}
				onPlay={() => {
					setPlaying(true);
					setEnded(false);
				}}
				onPause={() => {
					setPlaying(false);
					setIdle(false);
				}}
				onEnded={() => {
					setEnded(true);
					setIdle(false);
				}}
				onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
				onLoadedMetadata={(event) =>
					setDuration(event.currentTarget.duration || recording.seconds)
				}
				onProgress={(event) => {
					const ranges = event.currentTarget.buffered;
					if (ranges.length) setBuffered(ranges.end(ranges.length - 1));
				}}
				onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
			>
				{/* Phones get 720p; browsers that play AV1 get the smaller WebM. The first match wins. */}
				{recording.sources.map((source) => (
					<source
						key={source.src}
						src={source.src}
						type={source.type}
						media={source.media}
					/>
				))}
				<track
					kind="captions"
					src="/media/how-it-works.en.vtt"
					srcLang="en"
					label="English"
				/>
				<a href={recording.src}>Download the product walkthrough</a>
			</video>

			{!started && (
				<button
					type="button"
					onClick={start}
					className="demo-play-button"
					aria-label={`Play the ${recording.seconds}-second CleanOps product walkthrough with sound`}
				>
					<span>
						<Play className="size-5" aria-hidden="true" />
						Watch the overview
						<span className="demo-duration">{recording.seconds}s</span>
					</span>
				</button>
			)}

			{started && (
				<div
					className="demo-progress-line"
					aria-hidden="true"
					style={{ transform: `scaleX(${progress / 100})` }}
				/>
			)}
			{started && (
				<div className="demo-controls" data-shown={showControls || undefined}>
					<button
						type="button"
						className="demo-control"
						onClick={toggle}
						aria-label={playing ? "Pause" : ended ? "Watch again" : "Play"}
					>
						{playing ? (
							<Pause aria-hidden="true" />
						) : ended ? (
							<RotateCcw aria-hidden="true" />
						) : (
							<Play aria-hidden="true" />
						)}
					</button>
					<span className="demo-time">
						{clock(time)}
						<span aria-hidden="true"> / </span>
						<span className="sr-only"> of </span>
						{clock(duration, Math.round)}
					</span>
					<input
						type="range"
						className="demo-scrubber"
						min={0}
						max={duration}
						step={0.1}
						value={time}
						onChange={(event) => seek(Number(event.target.value))}
						aria-label="Position in the walkthrough"
						aria-valuetext={`${clock(time)} of ${clock(duration, Math.round)}`}
						style={
							{
								"--played": `${progress}%`,
								"--loaded": `${loaded}%`,
							} as CSSProperties
						}
					/>
					<button
						type="button"
						className="demo-control"
						onClick={toggleMute}
						aria-label={muted ? "Turn sound on" : "Mute"}
					>
						{muted ? (
							<VolumeX aria-hidden="true" />
						) : (
							<Volume2 aria-hidden="true" />
						)}
					</button>
					<button
						type="button"
						className="demo-control"
						onClick={toggleFullscreen}
						aria-label={fullscreen ? "Leave full screen" : "Full screen"}
					>
						{fullscreen ? (
							<Minimize aria-hidden="true" />
						) : (
							<Maximize aria-hidden="true" />
						)}
					</button>
				</div>
			)}
		</div>
	);
}
