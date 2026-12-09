// The footage behind the story pages: real cleaning work, one clip per scene. The clips are from Pexels, used under
// the Pexels License (free for commercial use, no attribution required, may be modified; credited here anyway). Four
// show people cleaning bright, modern homes; the one behind the roster is a weatherboard house in South Auckland,
// where the job is. Each is cut to ten seconds or less, scaled from a 1440p or 1080p original to 1080p and encoded
// without sound (H.264 and VP9), with its first frame as the poster. A page that shows a still instead (every page
// but the home page) gets the sharpest frame of the clip, saved on its own at the original's full size (2560px
// wide; the roster's is 1920px) with a 1600px copy for small screens. Footage is never blurred. They set the scene: the people in them are not CleanOps staff or customers, so the site never names,
// quotes or captions them as such.
export type Footage = {
	mp4: string;
	webm: string;
	poster: string;
	// The still for a page's opening, as a `srcset`: the full-size frame and its 1600px copy.
	still: string;
	stillSet: string;
	credit: string;
};

const clip = (
	name: string,
	author: string,
	pexelsId: number,
	fullWidth = 2560,
): Footage => ({
	mp4: `/media/film/${name}.mp4`,
	webm: `/media/film/${name}.webm`,
	poster: `/media/film/${name}.webp`,
	still: `/media/film/${name}-still.webp`,
	stillSet: `/media/film/${name}-still-1600.webp 1600w, /media/film/${name}-still.webp ${fullWidth}w`,
	credit: `${author}, pexels.com/video/${pexelsId}`,
});

export const footage = {
	// A cleaner mopping the floor of an open kitchen and dining room.
	hero: clip("hero", "SHVETS production", 7551100),
	// The address on the roster: a weatherboard house on a South Auckland street.
	roster: clip("roster", "Kiwi and Camera", 39192950, 1920),
	// A flat mop crossing a dark timber floor, close.
	site: clip("site", "SHVETS production", 7551110),
	// A cleaner in gloves polishing a round mirror: the last look before the job is signed off.
	review: clip("review", "SHVETS production", 7551343),
	// Two housekeepers in uniform finishing a bed.
	paid: clip("paid", "Liliana Drew", 9472830),
} as const;

export type FootageId = keyof typeof footage;

// The job the line follows, as it stands at each scene. The same job as the roster and the product page's ledger
// (JOB-0213, the development seed); the states are the product's own names for a job tile's edge.
export type JobState = "quote" | "confirmed" | "run" | "review" | "paid";

export const job = {
	number: "JOB-0213",
	customer: "Kauri Dental",
	when: "Tue 8 Dec, 11:00–13:00",
	who: "Ana Field",
	checklist: "15 of 15",
	photos: "6",
	onSite: "2h 00m",
	invoice: "NZ$172.50 incl. GST",
} as const;
