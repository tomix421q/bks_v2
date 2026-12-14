import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { createMemoryStorage, type MemoryStorage } from '$lib/server/storage/memory';
import { getAppearance, saveAboutPhoto, saveHero, saveLogo } from '$lib/server/content';

const photo = async (width: number) =>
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

describe('getAppearance', () => {
	it('has neither logo nor hero photo before anything is uploaded', async () => {
		expect(await getAppearance(db, storage)).toEqual({
			logo: null,
			hero: null,
			about: [null, null]
		});
	});
});

describe('saveHero', () => {
	it('stores the photo and exposes srcset, size and the largest variant', async () => {
		expect(await saveHero(db, storage, await photo(3000))).toEqual({ ok: true });

		const { hero } = await getAppearance(db, storage);
		expect(hero).toMatchObject({ width: 3000, height: 1500 });
		expect(hero?.srcset.split(', ')).toHaveLength(3);
		expect(hero?.srcset).toMatch(/hero\/[0-9a-f-]{36}-800\.webp 800w/);
		expect(hero?.src).toMatch(/^https:\/\/img\.test\/hero\/[0-9a-f-]{36}-2000\.webp$/);
		expect(storage.keys()).toHaveLength(3);
	});

	it('deletes the old variants when the photo is replaced', async () => {
		await saveHero(db, storage, await photo(3000));
		const oldKeys = storage.keys();

		await saveHero(db, storage, await photo(1000));

		const keys = storage.keys();
		expect(keys).toHaveLength(2);
		expect(keys.filter((k) => oldKeys.includes(k))).toEqual([]);
		const { hero } = await getAppearance(db, storage);
		expect(hero?.width).toBe(1000);
		expect(hero?.srcset.split(', ')).toHaveLength(2);
	});

	it('still saves the new photo when deleting the old one fails', async () => {
		await saveHero(db, storage, await photo(3000));
		storage.delete = async () => {
			throw new Error('storage down');
		};
		const log = vi.spyOn(console, 'error').mockImplementation(() => {});

		expect(await saveHero(db, storage, await photo(1000))).toEqual({ ok: true });

		expect((await getAppearance(db, storage)).hero?.width).toBe(1000);
		log.mockRestore();
	});

	it('keeps the current photo and stores nothing new for an unusable file', async () => {
		await saveHero(db, storage, await photo(3000));
		const keys = storage.keys();

		const result = await saveHero(db, storage, new TextEncoder().encode('nie fotka'));

		expect(result).toMatchObject({ ok: false, errors: { file: expect.stringContaining('JPEG') } });
		expect(storage.keys()).toEqual(keys);
		expect((await getAppearance(db, storage)).hero?.width).toBe(3000);
	});

	it('does not touch the logo', async () => {
		await saveLogo(db, storage, await photo(600));
		const { logo } = await getAppearance(db, storage);

		await saveHero(db, storage, await photo(3000));

		expect((await getAppearance(db, storage)).logo).toEqual(logo);
	});
});

describe('saveAboutPhoto', () => {
	it('stores each of the two photos in its own slot and leaves the other one alone', async () => {
		expect(await saveAboutPhoto(0)(db, storage, await photo(1000))).toEqual({ ok: true });
		expect(await saveAboutPhoto(1)(db, storage, await photo(600))).toEqual({ ok: true });

		const { about } = await getAppearance(db, storage);
		expect(about[0]).toMatchObject({ width: 1000, height: 500 });
		expect(about[1]).toMatchObject({ width: 600, height: 300 });
		expect(about[0]?.srcset).toMatch(/gallery\/[0-9a-f-]{36}-400\.webp 400w/);
	});

	it('deletes only the replaced photo and keeps hero and logo', async () => {
		await saveHero(db, storage, await photo(1000));
		await saveAboutPhoto(0)(db, storage, await photo(1000));
		await saveAboutPhoto(1)(db, storage, await photo(1000));
		const before = await getAppearance(db, storage);

		await saveAboutPhoto(0)(db, storage, await photo(600));

		const after = await getAppearance(db, storage);
		expect(after.about[0]?.width).toBe(600);
		expect(after.about[1]).toEqual(before.about[1]);
		expect(after.hero).toEqual(before.hero);
	});

	it('keeps the current photo for an unusable file', async () => {
		await saveAboutPhoto(1)(db, storage, await photo(1000));

		const result = await saveAboutPhoto(1)(db, storage, new TextEncoder().encode('nie fotka'));

		expect(result).toMatchObject({ ok: false });
		expect((await getAppearance(db, storage)).about[1]?.width).toBe(1000);
	});
});

describe('saveLogo', () => {
	it('stores the logo and exposes its URL', async () => {
		expect(await saveLogo(db, storage, await photo(900))).toEqual({ ok: true });

		const { logo } = await getAppearance(db, storage);
		expect(logo?.src).toMatch(/^https:\/\/img\.test\/logo\/[0-9a-f-]{36}\.webp$/);
		expect(storage.keys()).toHaveLength(1);
	});

	it('stores the size of the stored logo (shrunk to 512 px) so the header can reserve its space', async () => {
		await saveLogo(db, storage, await photo(900));
		expect((await getAppearance(db, storage)).logo).toMatchObject({ width: 512, height: 256 });

		await saveLogo(db, storage, await photo(300));
		expect((await getAppearance(db, storage)).logo).toMatchObject({ width: 300, height: 150 });
	});

	it('deletes the old logo when it is replaced', async () => {
		await saveLogo(db, storage, await photo(900));
		const [old] = storage.keys();

		await saveLogo(db, storage, await photo(900));

		expect(storage.keys()).toHaveLength(1);
		expect(storage.keys()).not.toContain(old);
	});

	it('refuses a file over the size limit', async () => {
		const result = await saveLogo(db, storage, new Uint8Array(16 * 1024 * 1024));

		expect(result).toMatchObject({ ok: false, errors: { file: expect.stringContaining('15 MB') } });
		expect(storage.keys()).toEqual([]);
	});
});
