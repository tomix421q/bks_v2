import { desc, eq } from 'drizzle-orm';
import { GALLERY_TEXT, type Photo } from '$lib/content/site';
import type { Db } from '$lib/server/db/types';
import { photo } from '$lib/server/db/schema';
import { ImageError } from '$lib/server/images/process';
import { GALLERY_PRESET } from '$lib/server/images/presets';
import { deleteImage, imageSources, storeImage } from '$lib/server/images/store';
import type { Storage } from '$lib/server/storage/types';

/** Photos per batch of the public wall and the admin grid. */
export const GALLERY_PAGE_SIZE = 24;

/**
 * Highest page the `?strana=N` link may ask for (cumulative, so it bounds the query size).
 * 200 pages are 4800 photos, far above the expected 300-500; `hasMore` is false on this page,
 * so "show more" never links to a page that clamps back.
 */
export const MAX_PAGE = 200;

/** Page number from the query string; anything but a positive whole number means page 1. */
export function parsePage(value: string | null): number {
	if (!value || !/^\d+$/.test(value)) return 1;
	return Math.min(Math.max(Number(value), 1), MAX_PAGE);
}

const SAVE_FAILED = 'Fotku sa nepodarilo uložiť. Skúste to prosím znova.';

/**
 * The gallery order, defined once: pinned photos first, then newest first. Ties (same
 * millisecond) fall back to `id`, so the order is stable between requests. The home page
 * preview (`homePhotos`, ticket 08) uses the same rule.
 */
export const galleryOrder = () => [desc(photo.pinned), desc(photo.createdAt), desc(photo.id)];

/** How many photos of the gallery order the home page shows ("Ukážka práce"). */
export const HOME_PHOTO_COUNT = 8;

/** Longest caption (it is also the alt text), in characters. */
export const CAPTION_MAX_LENGTH = 200;

/** A photo as the pages show it: `Photo` for the grid plus what the admin needs. */
export type GalleryPhoto = Photo & {
	id: number;
	/** Smallest variant (400 px), for the admin grid. */
	thumb: string;
	caption: string | null;
	pinned: boolean;
	/** Among the first `HOME_PHOTO_COUNT` photos of the gallery order, so shown on the home page. */
	onHome: boolean;
	width: number;
	height: number;
	srcset: string;
	sizes: string;
};

export type GalleryPage = { photos: GalleryPhoto[]; hasMore: boolean; page: number };

export type AddResult = { ok: true; id: number } | { ok: false; error: string };

const toGalleryPhoto = (
	storage: Storage,
	row: typeof photo.$inferSelect,
	position: number
): GalleryPhoto => {
	const caption = row.caption?.trim() || null;
	return {
		...imageSources(storage, GALLERY_PRESET, row.storageKey, row.width),
		id: row.id,
		width: row.width,
		height: row.height,
		sizes: GALLERY_TEXT.sizes,
		caption,
		pinned: row.pinned,
		onHome: position < HOME_PHOTO_COUNT,
		title: caption ?? '',
		alt: caption ?? GALLERY_TEXT.fallbackAlt
	};
};

/** Reads `limit` photos from `offset` in gallery order; one extra row tells whether more follow. */
async function read(db: Db, storage: Storage, offset: number, limit: number, page: number) {
	const rows = await db
		.select()
		.from(photo)
		.orderBy(...galleryOrder())
		.limit(limit + 1)
		.offset(offset);
	return {
		photos: rows.slice(0, limit).map((row, i) => toGalleryPhoto(storage, row, offset + i)),
		hasMore: rows.length > limit && page < MAX_PAGE,
		page
	} satisfies GalleryPage;
}

/** One batch of the gallery (`page` starts at 1). */
export const listPhotos = (db: Db, storage: Storage, page: number, pageSize = GALLERY_PAGE_SIZE) =>
	read(db, storage, (page - 1) * pageSize, pageSize, page);

/** The photos of the home page preview: the first `HOME_PHOTO_COUNT` of the gallery order. */
export const homePhotos = async (db: Db, storage: Storage) =>
	(await read(db, storage, 0, HOME_PHOTO_COUNT, 1)).photos;

/** Everything from the first batch up to `page`, for the no-JS "show more" link. */
export const listPhotosThrough = (
	db: Db,
	storage: Storage,
	page: number,
	pageSize = GALLERY_PAGE_SIZE
) => read(db, storage, 0, page * pageSize, page);

/** Processes and stores one upload and adds it to the gallery. Never throws for a bad file. */
export async function addPhoto(db: Db, storage: Storage, bytes: Uint8Array): Promise<AddResult> {
	let stored;
	try {
		stored = await storeImage(storage, GALLERY_PRESET, bytes);
	} catch (error) {
		if (error instanceof ImageError) return { ok: false, error: error.message };
		console.error('Storing a gallery photo failed', error);
		return { ok: false, error: SAVE_FAILED };
	}

	try {
		const row = await db
			.insert(photo)
			.values({ storageKey: stored.baseKey, width: stored.width, height: stored.height })
			.returning({ id: photo.id })
			.get();
		return { ok: true, id: row.id };
	} catch (error) {
		await deleteImage(storage, GALLERY_PRESET, stored.baseKey, stored.width);
		console.error('Saving a gallery photo failed', error);
		return { ok: false, error: SAVE_FAILED };
	}
}

/**
 * Adds the files one after another (one in memory and in sharp at a time); a failing file does
 * not stop the rest. A file may be given as a function that loads its bytes when its turn comes.
 */
export async function addPhotos(
	db: Db,
	storage: Storage,
	files: (Uint8Array | (() => Promise<Uint8Array>))[]
) {
	const results: AddResult[] = [];
	for (const file of files) {
		const bytes = typeof file === 'function' ? await file() : file;
		results.push(await addPhoto(db, storage, bytes));
	}
	return results;
}

export type CaptionResult = { ok: true; caption: string | null } | { ok: false; error: string };

/** Saves the caption (trimmed; empty clears it). Too long text is rejected, never cut. */
export async function updateCaption(db: Db, id: number, text: string): Promise<CaptionResult> {
	const caption = text.trim() || null;
	if (caption && caption.length > CAPTION_MAX_LENGTH)
		return { ok: false, error: GALLERY_TEXT.captionTooLong(CAPTION_MAX_LENGTH) };
	const row = await db
		.update(photo)
		.set({ caption })
		.where(eq(photo.id, id))
		.returning({ id: photo.id })
		.get();
	return row ? { ok: true, caption } : { ok: false, error: GALLERY_TEXT.photoNotFound };
}

export type PinResult = { ok: true } | { ok: false; error: string };

/** Pins or unpins a photo; an unpinned photo goes back to its place by upload time. */
export async function setPinned(db: Db, id: number, pinned: boolean): Promise<PinResult> {
	const row = await db
		.update(photo)
		.set({ pinned })
		.where(eq(photo.id, id))
		.returning({ id: photo.id })
		.get();
	return row ? { ok: true } : { ok: false, error: GALLERY_TEXT.photoNotFound };
}

/**
 * Removes the variants from the storage first, then the row. A storage failure is logged
 * and the row is deleted anyway, so the photo disappears from the web at once.
 */
export async function deletePhoto(db: Db, storage: Storage, id: number): Promise<void> {
	const row = await db.select().from(photo).where(eq(photo.id, id)).get();
	if (!row) return;
	await deleteImage(storage, GALLERY_PRESET, row.storageKey, row.width);
	await db.delete(photo).where(eq(photo.id, id));
}
