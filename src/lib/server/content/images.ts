import { eq } from 'drizzle-orm';
import { SAVE_FAILED } from '$lib/content/errors';
import type { Appearance } from '$lib/content/site';
import type { Db } from '$lib/server/db/types';
import { siteSettings } from '$lib/server/db/schema';
import { ImageError } from '$lib/server/images/process';
import {
	GALLERY_PRESET,
	HERO_PRESET,
	LOGO_PRESET,
	type ImagePreset
} from '$lib/server/images/presets';
import {
	deleteImage,
	imageSources,
	imageUrl,
	storeImage,
	type StoredImage
} from '$lib/server/images/store';
import type { Storage } from '$lib/server/storage/types';
import type { SaveResult } from './write';
import { SETTINGS_ID } from './settings';

/** Columns of the two "O nás" photos in the settings row. */
const ABOUT_SLOTS = [
	{ key: 'aboutPhoto1Key', width: 'aboutPhoto1Width', height: 'aboutPhoto1Height' },
	{ key: 'aboutPhoto2Key', width: 'aboutPhoto2Width', height: 'aboutPhoto2Height' }
] as const;

/** Logo, hero and "O nás" photos as the pages show them; `null` means "not uploaded, use the default". */
export async function getAppearance(db: Db, storage: Storage): Promise<Appearance> {
	const row = await db.select().from(siteSettings).where(eq(siteSettings.id, SETTINGS_ID)).get();
	const { logoKey, logoWidth, logoHeight, heroKey, heroWidth, heroHeight } = row ?? {};

	const about = ABOUT_SLOTS.map((slot) => {
		const key = row?.[slot.key];
		const width = row?.[slot.width];
		const height = row?.[slot.height];
		return key && width && height
			? { ...imageSources(storage, GALLERY_PRESET, key, width), width, height }
			: null;
	}) as Appearance['about'];

	return {
		logo: logoKey
			? {
					src: imageUrl(storage, LOGO_PRESET, logoKey),
					width: logoWidth ?? null,
					height: logoHeight ?? null
				}
			: null,
		hero:
			heroKey && heroWidth && heroHeight
				? {
						...imageSources(storage, HERO_PRESET, heroKey, heroWidth),
						width: heroWidth,
						height: heroHeight
					}
				: null,
		about
	};
}

type Current = { baseKey: string | null; width?: number | null };

/**
 * Processes and stores a new image, saves it in the settings row and only then removes the old
 * variants, so a failure never leaves the site without an image.
 */
async function replaceImage(
	db: Db,
	storage: Storage,
	preset: ImagePreset,
	bytes: Uint8Array,
	read: (row: typeof siteSettings.$inferSelect | undefined) => Current,
	patch: (stored: StoredImage) => Partial<typeof siteSettings.$inferInsert>
): Promise<SaveResult<'file'>> {
	const fail = (message: string): SaveResult<'file'> => ({
		ok: false,
		errors: { file: message },
		values: { file: '' }
	});

	const before = read(
		await db.select().from(siteSettings).where(eq(siteSettings.id, SETTINGS_ID)).get()
	);

	let stored;
	try {
		stored = await storeImage(storage, preset, bytes);
	} catch (error) {
		if (error instanceof ImageError) return fail(error.message);
		console.error('Storing an image failed', error);
		return fail(SAVE_FAILED);
	}

	try {
		const values = patch(stored);
		await db
			.insert(siteSettings)
			.values({ id: SETTINGS_ID, ...values })
			.onConflictDoUpdate({ target: siteSettings.id, set: values });
	} catch (error) {
		await deleteImage(storage, preset, stored.baseKey, stored.width);
		console.error('Saving an image failed', error);
		return fail(SAVE_FAILED);
	}

	if (before.baseKey) {
		await deleteImage(storage, preset, before.baseKey, before.width ?? undefined);
	}
	return { ok: true };
}

/** The logo from the Vzhľad page (one variant, max 512 px, transparency kept). */
export const saveLogo = (db: Db, storage: Storage, bytes: Uint8Array) =>
	replaceImage(
		db,
		storage,
		LOGO_PRESET,
		bytes,
		(row) => ({ baseKey: row?.logoKey ?? null }),
		({ baseKey, variants }) => ({
			logoKey: baseKey,
			logoWidth: variants[0].width,
			logoHeight: variants[0].height
		})
	);

/** The hero photo of the home page (800/1600/2000 px WebP variants). */
export const saveHero = (db: Db, storage: Storage, bytes: Uint8Array) =>
	replaceImage(
		db,
		storage,
		HERO_PRESET,
		bytes,
		(row) => ({ baseKey: row?.heroKey ?? null, width: row?.heroWidth }),
		({ baseKey, width, height }) => ({ heroKey: baseKey, heroWidth: width, heroHeight: height })
	);

/** One of the two photos beside the "O nás" text (`slot` 0 or 1; gallery-sized WebP variants). */
export const saveAboutPhoto = (slot: 0 | 1) => (db: Db, storage: Storage, bytes: Uint8Array) => {
	const { key, width: widthColumn, height: heightColumn } = ABOUT_SLOTS[slot];
	return replaceImage(
		db,
		storage,
		GALLERY_PRESET,
		bytes,
		(row) => ({ baseKey: row?.[key] ?? null, width: row?.[widthColumn] }),
		({ baseKey, width, height }) => ({
			[key]: baseKey,
			[widthColumn]: width,
			[heightColumn]: height
		})
	);
};
