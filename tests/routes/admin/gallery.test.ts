import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { createMemoryStorage } from '$lib/server/storage/memory';
import { listPhotos } from '$lib/server/gallery';

const holder = vi.hoisted(() => ({ db: undefined as unknown as Db }));
vi.mock('$lib/server/db', () => ({
	get db() {
		return holder.db;
	}
}));
const storage = createMemoryStorage();
vi.mock('$lib/server/storage', () => ({ getStorage: () => storage }));

const page = await import('$routes/admin/(protected)/galeria/+page.server');

function event(isAdmin: boolean, entries: Record<string, File | string | (File | string)[]> = {}) {
	const body = new FormData();
	for (const [key, value] of Object.entries(entries)) {
		for (const v of [value].flat()) body.append(key, v);
	}
	return {
		locals: { isAdmin },
		url: new URL('https://bks.test/admin/galeria'),
		request: new Request('https://bks.test/admin/galeria', { method: 'POST', body })
	} as never;
}

const jpeg = async (name = 'IMG_0001.jpg') =>
	new File(
		[
			await sharp({ create: { width: 800, height: 500, channels: 3, background: '#a33' } })
				.jpeg()
				.toBuffer()
		],
		name,
		{ type: 'image/jpeg' }
	);

beforeEach(async () => {
	holder.db = await createTestDb();
	for (const key of storage.keys()) await storage.delete(key);
});

describe('Galéria admin page', () => {
	it('answers 404 to load, upload and delete without a session', async () => {
		await expect(page.load(event(false))).rejects.toMatchObject({ status: 404 });
		await expect(page.actions.upload(event(false, { files: await jpeg() }))).rejects.toMatchObject({
			status: 404
		});
		await expect(page.actions.delete(event(false, { id: '1' }))).rejects.toMatchObject({
			status: 404
		});
		expect((await listPhotos(holder.db, storage, 1)).photos).toEqual([]);
	});

	it('uploads several files and reports each one, failures included', async () => {
		const broken = new File(['nope'], 'notes.txt', { type: 'text/plain' });
		const answer = await page.actions.upload(
			event(true, { files: [await jpeg('a.jpg'), broken, await jpeg('b.jpg')] })
		);

		expect(answer).toMatchObject({
			form: 'upload',
			results: [
				{ name: 'a.jpg', ok: true },
				{ name: 'notes.txt', ok: false },
				{ name: 'b.jpg', ok: true }
			]
		});
		expect((await listPhotos(holder.db, storage, 1)).photos).toHaveLength(2);
	});

	it('asks for a file when none was sent', async () => {
		await expect(page.actions.upload(event(true))).resolves.toMatchObject({ status: 400 });
	});

	it('deletes a photo by id and rejects a bad id', async () => {
		await page.actions.upload(event(true, { files: await jpeg() }));
		const [{ id }] = (await listPhotos(holder.db, storage, 1)).photos;

		await expect(page.actions.delete(event(true, { id: 'x' }))).resolves.toMatchObject({
			status: 400
		});
		await page.actions.delete(event(true, { id: String(id) }));

		expect((await listPhotos(holder.db, storage, 1)).photos).toEqual([]);
		expect(storage.keys()).toEqual([]);
	});
});
