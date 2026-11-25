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

/** Highest page the `?strana=N` link may ask for (cumulative, so it bounds the query size). */
export const MAX_PAGE = 50;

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

/** A photo as the pages show it: `Photo` for the grid plus what the admin needs. */
export type GalleryPhoto = Photo & {
	id: number;
	/** Smallest variant (400 px), for the admin grid. */
	thumb: string;
	caption: string | null;
	pinned: boolean;
	width: number;
	height: number;
	srcset: string;
	sizes: string;
};

export type GalleryPage = { photos: GalleryPhoto[]; hasMore: boolean; page: number };

export type AddResult = { ok: true; id: number } | { ok: false; error: string };

const toGalleryPhoto = (storage: Storage, row: typeof photo.$inferSelect): GalleryPhoto => {
	const caption = row.caption?.trim() || null;
	return {
		...imageSources(storage, GALLERY_PRESET, row.storageKey, row.width),
		id: row.id,
		width: row.width,
		height: row.height,
		sizes: GALLERY_TEXT.sizes,
		caption,
		pinned: row.pinned,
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
		photos: rows.slice(0, limit).map((row) => toGalleryPhoto(storage, row)),
		hasMore: rows.length > limit,
		page
	} satisfies GalleryPage;
}

/** One batch of the gallery (`page` starts at 1). */
export const listPhotos = (db: Db, storage: Storage, page: number, pageSize = GALLERY_PAGE_SIZE) =>
	read(db, storage, (page - 1) * pageSize, pageSize, page);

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

/** Adds the files one after another; a failing file does not stop the rest. */
export async function addPhotos(db: Db, storage: Storage, files: Uint8Array[]) {
	const results: AddResult[] = [];
	for (const bytes of files) results.push(await addPhoto(db, storage, bytes));
	return results;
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
