/** How one kind of image is turned into WebP variants. Ticket 07 adds the gallery preset. */
export type ImagePreset = {
	/** Folder (key prefix) in the storage. */
	folder: string;
	/** Target widths in px, ascending. Smaller originals give fewer variants, see `variantWidths`. */
	widths: readonly number[];
	/** Sized presets put the width in the key (`<base>-1600.webp`), single-variant ones do not. */
	sizedKeys: boolean;
	webp: { quality?: number; lossless?: boolean };
};

export const HERO_PRESET = {
	folder: 'hero',
	widths: [800, 1600, 2000],
	sizedKeys: true,
	webp: { quality: 82 }
} as const satisfies ImagePreset;

/** Gallery wall: 400 px thumbnails (also the admin grid), 1200 px cards, 2000 px for the lightbox. */
export const GALLERY_PRESET = {
	folder: 'gallery',
	widths: [400, 1200, 2000],
	sizedKeys: true,
	webp: { quality: 80 }
} as const satisfies ImagePreset;

/** Logos keep their transparency and sharp edges, so they are stored lossless. */
export const LOGO_PRESET = {
	folder: 'logo',
	widths: [512],
	sizedKeys: false,
	webp: { lossless: true }
} as const satisfies ImagePreset;
