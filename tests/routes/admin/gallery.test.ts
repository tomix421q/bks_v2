import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { createMemoryStorage } from '$lib/server/storage/memory';
import { ADMIN_GALLERY_PAGE } from '$lib/content/admin';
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
			status: 400,
			data: { error: ADMIN_GALLERY_PAGE.photoGone }
		});
		await page.actions.delete(event(true, { id: String(id) }));

		expect((await listPhotos(holder.db, storage, 1)).photos).toEqual([]);
		expect(storage.keys()).toEqual([]);
	});

	it('deletes several selected photos at once and keeps the rest', async () => {
		await page.actions.upload(event(true, { files: [await jpeg('a.jpg'), await jpeg('b.jpg')] }));
		await page.actions.upload(event(true, { files: await jpeg('c.jpg') }));
		const [keep, ...remove] = (await listPhotos(holder.db, storage, 1)).photos;

		const answer = await page.actions.delete(event(true, { id: remove.map((p) => String(p.id)) }));

		expect(answer).toMatchObject({ form: 'delete', deleted: 2 });
		const left = (await listPhotos(holder.db, storage, 1)).photos;
		expect(left.map((p) => p.id)).toEqual([keep.id]);
	});

	it('rejects a selection with no valid id', async () => {
		await expect(page.actions.delete(event(true))).resolves.toMatchObject({ status: 400 });
		await expect(page.actions.delete(event(true, { id: ['x', '0'] }))).resolves.toMatchObject({
			status: 400
		});
	});

	describe('caption and pin', () => {
		const firstPhoto = async () => (await listPhotos(holder.db, storage, 1)).photos[0];

		beforeEach(async () => {
			await page.actions.upload(event(true, { files: await jpeg() }));
		});

		it('answers 404 without a session', async () => {
			const { id } = await firstPhoto();
			await expect(
				page.actions.caption(event(false, { id: String(id), caption: 'x' }))
			).rejects.toMatchObject({ status: 404 });
			await expect(
				page.actions.pin(event(false, { id: String(id), pinned: 'true' }))
			).rejects.toMatchObject({ status: 404 });
			expect((await firstPhoto()).caption).toBeNull();
			expect((await firstPhoto()).pinned).toBe(false);
		});

		it('saves a caption and answers for its own form', async () => {
			const { id } = await firstPhoto();
			const answer = await page.actions.caption(
				event(true, { id: String(id), caption: ' Kúpeľňa ' })
			);
			expect(answer).toMatchObject({ form: `photo:${id}`, saved: true });
			expect((await firstPhoto()).caption).toBe('Kúpeľňa');
		});

		it('rejects a too long caption with the typed text kept', async () => {
			const { id } = await firstPhoto();
			const long = 'x'.repeat(201);
			const answer = await page.actions.caption(event(true, { id: String(id), caption: long }));
			expect(answer).toMatchObject({
				status: 400,
				data: {
					form: `photo:${id}`,
					errors: { caption: expect.any(String) },
					values: { caption: long }
				}
			});
			expect((await firstPhoto()).caption).toBeNull();
		});

		it('rejects a bad id', async () => {
			await expect(
				page.actions.caption(event(true, { id: 'x', caption: 'a' }))
			).resolves.toMatchObject({ status: 400 });
			await expect(
				page.actions.pin(event(true, { id: '0', pinned: 'true' }))
			).resolves.toMatchObject({ status: 400 });
		});

		it('pins and unpins', async () => {
			const { id } = await firstPhoto();
			await page.actions.pin(event(true, { id: String(id), pinned: 'true' }));
			expect((await firstPhoto()).pinned).toBe(true);
			await page.actions.pin(event(true, { id: String(id), pinned: 'false' }));
			expect((await firstPhoto()).pinned).toBe(false);
		});
	});
});
