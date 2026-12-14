import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { createMemoryStorage } from '$lib/server/storage/memory';
import { getAppearance } from '$lib/server/content';

const holder = vi.hoisted(() => ({ db: undefined as unknown as Db }));
vi.mock('$lib/server/db', () => ({
	get db() {
		return holder.db;
	}
}));
const storage = createMemoryStorage();
vi.mock('$lib/server/storage', () => ({ getStorage: () => storage }));

const page = await import('$routes/admin/(protected)/vzhlad/+page.server');

function event(isAdmin: boolean, file?: File) {
	const body = new FormData();
	if (file) body.set('file', file);
	return {
		locals: { isAdmin },
		request: new Request('https://bks.test/admin/vzhlad', { method: 'POST', body })
	} as never;
}

const jpeg = async () =>
	new File(
		[
			await sharp({ create: { width: 1000, height: 600, channels: 3, background: '#a33' } })
				.jpeg()
				.toBuffer()
		],
		'IMG_0001.jpg',
		{ type: 'image/jpeg' }
	);

beforeEach(async () => {
	holder.db = await createTestDb();
});

describe('Vzhľad admin page', () => {
	it.each(['logo', 'hero', 'aboutPhoto1', 'aboutPhoto2'] as const)(
		'%s upload answers 404 without a session',
		async (name) => {
			await expect(page.actions[name](event(false, await jpeg()))).rejects.toMatchObject({
				status: 404
			});
			expect(await getAppearance(holder.db, storage)).toEqual({
				logo: null,
				hero: null,
				about: [null, null]
			});
		}
	);

	it('load answers 404 without a session', async () => {
		await expect(page.load({ locals: { isAdmin: false } } as never)).rejects.toMatchObject({
			status: 404
		});
	});

	it('saves an uploaded hero photo under a random key, not the file name', async () => {
		await page.actions.hero(event(true, await jpeg()));

		const { hero } = await getAppearance(holder.db, storage);
		expect(hero?.width).toBe(1000);
		expect(hero?.src).not.toContain('IMG_0001');
	});

	it('asks for a file when none is sent', async () => {
		const result = await page.actions.logo(event(true));

		expect(result).toMatchObject({
			status: 400,
			data: { form: 'logo', errors: { file: expect.any(String) } }
		});
	});

	it('shows the error for a file that is not an image', async () => {
		const result = await page.actions.hero(event(true, new File(['text'], 'a.jpg')));

		expect(result).toMatchObject({
			status: 400,
			data: { form: 'hero', errors: { file: expect.stringContaining('JPEG') } }
		});
	});
});
