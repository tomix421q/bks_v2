import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { createMemoryStorage, type MemoryStorage } from '$lib/server/storage/memory';
import {
	MAX_PAGE,
	addPhoto,
	addPhotos,
	deletePhoto,
	listPhotos,
	listPhotosThrough,
	parsePage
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

	it('lists everything up to a page cumulatively', async () => {
		const upTo = await listPhotosThrough(db, storage, 2, 2);
		expect(upTo.photos.map((p) => p.width)).toEqual([140, 130, 120, 110]);
		expect(upTo.hasMore).toBe(true);
		expect(upTo.page).toBe(2);
	});
});
