import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { createMemoryStorage, type MemoryStorage } from '$lib/server/storage/memory';
import { photo as photoTable } from '$lib/server/db/schema';
import {
	CAPTION_MAX_LENGTH,
	GALLERY_PAGE_SIZE,
	HOME_PHOTO_COUNT,
	MAX_PAGE,
	addPhoto,
	addPhotos,
	deletePhoto,
	homePhotos,
	listPhotos,
	listPhotosThrough,
	parsePage,
	setPinned,
	updateCaption
} from '$lib/server/gallery';

const jpeg = async (width = 3000) =>
	new Uint8Array(
		await sharp({ create: { width, height: width / 2, channels: 3, background: '#a33' } })
			.jpeg()
			.toBuffer()
	);

let db: Db;
let storage: MemoryStorage;

beforeEach(async () => {
	db = await createTestDb();
	storage = createMemoryStorage({ baseUrl: 'https://img.test' });
});

describe('parsePage', () => {
	it.each([
		[null, 1],
		['', 1],
		['3', 3],
		['0', 1],
		['-2', 1],
		['abc', 1],
		['2.5', 1],
		['99999999', MAX_PAGE]
	])('reads %j as page %i', (value, page) => {
		expect(parsePage(value)).toBe(page);
	});
});

describe('addPhoto', () => {
	it('puts the photo in the list with its variants in the storage', async () => {
		const result = await addPhoto(db, storage, await jpeg());
		expect(result.ok).toBe(true);

		const { photos } = await listPhotos(db, storage, 1);
		expect(photos).toHaveLength(1);
		expect(photos[0]).toMatchObject({ width: 3000, height: 1500 });
		expect(photos[0].srcset.split(', ')).toHaveLength(3);
		expect(photos[0].srcset).toMatch(/gallery\/[0-9a-f-]{36}-400\.webp 400w/);
		expect(photos[0].src).toMatch(/gallery\/[0-9a-f-]{36}-2000\.webp$/);
		expect(photos[0].thumb).toMatch(/gallery\/[0-9a-f-]{36}-400\.webp$/);
		expect(storage.keys().sort()).toHaveLength(3);
		for (const url of photos[0].srcset.split(', ')) {
			expect(storage.get(url.split(' ')[0].replace('https://img.test/', ''))).toBeDefined();
		}
	});

	it('reports an unusable file and stores nothing', async () => {
		const result = await addPhoto(db, storage, new TextEncoder().encode('not an image'));
		expect(result.ok).toBe(false);
		if (!result.ok) expect(result.error).toMatch(/nepodarilo načítať/);
		expect((await listPhotos(db, storage, 1)).photos).toEqual([]);
		expect(storage.keys()).toEqual([]);
	});

	it('uses a generic alt text while the photo has no caption', async () => {
		await addPhoto(db, storage, await jpeg(500));
		const [photo] = (await listPhotos(db, storage, 1)).photos;
		expect(photo.alt).toBe('Obkladačská práca BKS');
	});
});

describe('addPhotos', () => {
	it('lets one broken file fail without stopping the others', async () => {
		const results = await addPhotos(db, storage, [
			await jpeg(500),
			new TextEncoder().encode('broken'),
			await jpeg(600)
		]);
		expect(results.map((r) => r.ok)).toEqual([true, false, true]);
		expect((await listPhotos(db, storage, 1)).photos).toHaveLength(2);
	});
});

describe('deletePhoto', () => {
	it('removes the photo from the list and its variants from the storage', async () => {
		await addPhoto(db, storage, await jpeg());
		const keep = await addPhoto(db, storage, await jpeg());
		const [newest] = (await listPhotos(db, storage, 1)).photos;
		expect(storage.keys()).toHaveLength(6);

		await deletePhoto(db, storage, newest.id);

		const { photos } = await listPhotos(db, storage, 1);
		expect(photos).toHaveLength(1);
		expect(photos.map((p) => p.id)).not.toContain(newest.id);
		expect(storage.keys()).toHaveLength(3);
		expect(keep.ok).toBe(true);
	});

	it('logs a failing storage and still deletes the row', async () => {
		await addPhoto(db, storage, await jpeg());
		const [photo] = (await listPhotos(db, storage, 1)).photos;
		vi.spyOn(storage, 'delete').mockRejectedValue(new Error('storage down'));
		const log = vi.spyOn(console, 'error').mockImplementation(() => {});

		await deletePhoto(db, storage, photo.id);

		expect(log).toHaveBeenCalled();
		expect((await listPhotos(db, storage, 1)).photos).toEqual([]);
		log.mockRestore();
	});

	it('ignores an unknown id', async () => {
		await expect(deletePhoto(db, storage, 999)).resolves.toBeUndefined();
	});
});

describe('listPhotos', () => {
	beforeEach(async () => {
		for (let i = 0; i < 5; i++) await addPhoto(db, storage, await jpeg(100 + i * 10));
	});

	it('is empty for an empty gallery', async () => {
		const empty = await listPhotos(await createTestDb(), storage, 1);
		expect(empty).toEqual({ photos: [], hasMore: false, page: 1 });
	});

	it('returns batches, newest first, and tells whether more follow', async () => {
		const first = await listPhotos(db, storage, 1, 2);
		const second = await listPhotos(db, storage, 2, 2);
		const third = await listPhotos(db, storage, 3, 2);

		// Widths 100..140 were uploaded in that order, so the newest has width 140.
		expect(first.photos.map((p) => p.width)).toEqual([140, 130]);
		expect(first.hasMore).toBe(true);
		expect(second.photos.map((p) => p.width)).toEqual([120, 110]);
		expect(second.hasMore).toBe(true);
		expect(third.photos.map((p) => p.width)).toEqual([100]);
		expect(third.hasMore).toBe(false);
	});

	it('has no more when the last batch is exactly full', async () => {
		expect((await listPhotos(db, storage, 1, 5)).hasMore).toBe(false);
	});

	it('returns nothing beyond the last page', async () => {
		const page = await listPhotos(db, storage, 9, 2);
		expect(page).toEqual({ photos: [], hasMore: false, page: 9 });
	});

	it('stops offering more on the last page the link may ask for', async () => {
		// One photo more than the cap needs at one photo per page; seed() is slow, so insert directly.
		await db.insert(photoTable).values(
			Array.from({ length: MAX_PAGE + 1 }, (_, i) => ({
				storageKey: `k${i}`,
				width: 1000,
				height: 700,
				createdAt: new Date(1_700_000_000_000 + i * 1000)
			}))
		);

		expect((await listPhotos(db, storage, MAX_PAGE - 1, 1)).hasMore).toBe(true);
		expect((await listPhotos(db, storage, MAX_PAGE, 1)).hasMore).toBe(false);
		expect((await listPhotosThrough(db, storage, MAX_PAGE, 1)).hasMore).toBe(false);
	});

	it('reaches photos far beyond the old 1200 limit', () => {
		expect(MAX_PAGE * GALLERY_PAGE_SIZE).toBeGreaterThanOrEqual(4000);
	});

	it('lists everything up to a page cumulatively', async () => {
		const upTo = await listPhotosThrough(db, storage, 2, 2);
		expect(upTo.photos.map((p) => p.width)).toEqual([140, 130, 120, 110]);
		expect(upTo.hasMore).toBe(true);
		expect(upTo.page).toBe(2);
	});
});

/** Inserts `count` photos, the first one oldest (`createdAt` is 1 s apart, so the order is exact). */
async function seed(count: number) {
	const ids: number[] = [];
	for (let i = 0; i < count; i++) {
		const row = await db
			.insert(photoTable)
			.values({
				storageKey: `k${i}`,
				width: 1000 + i,
				height: 700,
				createdAt: new Date(1_700_000_000_000 + i * 1000)
			})
			.returning({ id: photoTable.id })
			.get();
		ids.push(row.id);
	}
	return ids;
}

const idsOf = (photos: { id: number }[]) => photos.map((p) => p.id);

describe('homePhotos', () => {
	it('is empty for an empty gallery', async () => {
		expect(await homePhotos(db, storage)).toEqual([]);
	});

	it('returns every photo when there are fewer than 8', async () => {
		const ids = await seed(3);
		expect(idsOf(await homePhotos(db, storage))).toEqual([...ids].reverse());
	});

	it('shows the 8 newest photos when nothing is pinned', async () => {
		const ids = await seed(10);
		expect(HOME_PHOTO_COUNT).toBe(8);
		expect(idsOf(await homePhotos(db, storage))).toEqual(ids.slice(2).reverse());
	});

	it('returns at most 8 photos in the gallery order', async () => {
		const ids = await seed(12);
		await setPinned(db, ids[0], true);
		const home = idsOf(await homePhotos(db, storage));
		const wall = idsOf((await listPhotos(db, storage, 1, 50)).photos).slice(0, 8);
		expect(home).toHaveLength(8);
		expect(home).toEqual(wall);
	});
});

describe('setPinned', () => {
	it('puts a pinned photo first, even when it is the oldest', async () => {
		const ids = await seed(10);
		await setPinned(db, ids[0], true);
		const { photos } = await listPhotos(db, storage, 1);
		expect(photos[0].id).toBe(ids[0]);
		expect(photos[0].pinned).toBe(true);
		expect(idsOf(await homePhotos(db, storage))[0]).toBe(ids[0]);
	});

	it('orders several pinned photos newest first, before the others', async () => {
		const ids = await seed(5);
		await setPinned(db, ids[1], true);
		await setPinned(db, ids[3], true);
		expect(idsOf((await listPhotos(db, storage, 1)).photos)).toEqual([
			ids[3],
			ids[1],
			ids[4],
			ids[2],
			ids[0]
		]);
	});

	it('returns an unpinned photo to its place by upload time', async () => {
		const ids = await seed(5);
		const before = idsOf((await listPhotos(db, storage, 1)).photos);
		await setPinned(db, ids[0], true);
		await setPinned(db, ids[0], false);
		expect(idsOf((await listPhotos(db, storage, 1)).photos)).toEqual(before);
	});

	it('reports an unknown id', async () => {
		expect(await setPinned(db, 999, true)).toEqual({ ok: false, error: expect.any(String) });
	});
});

describe('on home flag', () => {
	it('marks exactly the first 8 photos of the gallery order', async () => {
		const ids = await seed(10);
		await setPinned(db, ids[0], true);
		const { photos } = await listPhotos(db, storage, 1, 50);
		expect(photos.filter((p) => p.onHome).map((p) => p.id)).toEqual(
			idsOf(await homePhotos(db, storage))
		);
		expect(photos.filter((p) => p.onHome)).toHaveLength(8);
	});

	it('counts across batches', async () => {
		await seed(10);
		const second = await listPhotos(db, storage, 2, 6);
		expect(second.photos.map((p) => p.onHome)).toEqual([true, true, false, false]);
	});
});

describe('updateCaption', () => {
	it('stores a trimmed caption that becomes the alt text', async () => {
		const [id] = await seed(1);
		expect(await updateCaption(db, id, '  Kúpeľňa v Nitre  ')).toEqual({
			ok: true,
			caption: 'Kúpeľňa v Nitre'
		});
		const [p] = (await listPhotos(db, storage, 1)).photos;
		expect(p.caption).toBe('Kúpeľňa v Nitre');
		expect(p.alt).toBe('Kúpeľňa v Nitre');
	});

	it('clears the caption on empty text and falls back to the generic alt', async () => {
		const [id] = await seed(1);
		await updateCaption(db, id, 'Niečo');
		expect(await updateCaption(db, id, '   ')).toEqual({ ok: true, caption: null });
		const [p] = (await listPhotos(db, storage, 1)).photos;
		expect(p.caption).toBeNull();
		expect(p.alt).toBe('Obkladačská práca BKS');
	});

	it('accepts the maximum length and rejects longer text without changing the caption', async () => {
		const [id] = await seed(1);
		expect((await updateCaption(db, id, 'a'.repeat(CAPTION_MAX_LENGTH))).ok).toBe(true);
		const tooLong = await updateCaption(db, id, 'b'.repeat(CAPTION_MAX_LENGTH + 1));
		expect(tooLong).toEqual({ ok: false, error: expect.any(String) });
		const [p] = (await listPhotos(db, storage, 1)).photos;
		expect(p.caption).toBe('a'.repeat(CAPTION_MAX_LENGTH));
	});

	it('reports an unknown id', async () => {
		expect(await updateCaption(db, 999, 'x')).toEqual({ ok: false, error: expect.any(String) });
	});
});
