// The heading block that opens a section: a small label, the title and an optional lead, centred or left-aligned.
export function SectionHead({
	label,
	title,
	lead,
	align = "center",
	children,
}: {
	label: string;
	title: React.ReactNode;
	lead?: React.ReactNode;
	align?: "center" | "start";
	children?: React.ReactNode;
}) {
	return (
		<div className={`section-head section-head-${align}`}>
			<p className="section-label">{label}</p>
			<h2>{title}</h2>
			{lead && <p className="section-lead">{lead}</p>}
			{children}
		</div>
	);
}
