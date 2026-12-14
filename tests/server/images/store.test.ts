import sharp from 'sharp';
import { describe, expect, it, vi } from 'vitest';
import { HERO_PRESET, LOGO_PRESET } from '$lib/server/images/presets';
import {
	deleteImage,
	imageSources,
	imageUrl,
	largestVariantSize,
	storeImage
} from '$lib/server/images/store';
import { createMemoryStorage } from '$lib/server/storage/memory';

const photo = async (width: number) =>
	new Uint8Array(
		await sharp({ create: { width, height: width / 2, channels: 3, background: '#a33' } })
			.jpeg()
			.toBuffer()
	);

describe('storeImage', () => {
	it('stores every variant under a random key that has no filename in it', async () => {
		const storage = createMemoryStorage();

		const stored = await storeImage(storage, HERO_PRESET, await photo(3000));

		expect(stored.width).toBe(3000);
		expect(stored.height).toBe(1500);
		expect(stored.baseKey).toMatch(/^hero\/[0-9a-f-]{36}$/);
		expect(storage.keys().sort()).toEqual(
			[800, 1600, 2000].map((w) => `${stored.baseKey}-${w}.webp`).sort()
		);
		expect(storage.get(`${stored.baseKey}-800.webp`)?.contentType).toBe('image/webp');
	});

	it('uses a new key every time', async () => {
		const storage = createMemoryStorage();
		const bytes = await photo(900);

		const a = await storeImage(storage, HERO_PRESET, bytes);
		const b = await storeImage(storage, HERO_PRESET, bytes);

		expect(a.baseKey).not.toBe(b.baseKey);
	});

	it('stores the logo as one file without a size in the key', async () => {
		const storage = createMemoryStorage();

		const stored = await storeImage(storage, LOGO_PRESET, await photo(900));

		expect(storage.keys()).toEqual([`${stored.baseKey}.webp`]);
	});

	it('stores nothing for a file that is not an image', async () => {
		const storage = createMemoryStorage();

		await expect(
			storeImage(storage, HERO_PRESET, new TextEncoder().encode('nope'))
		).rejects.toMatchObject({ code: 'unsupported' });
		expect(storage.keys()).toEqual([]);
	});

	it('removes the variants already written when a later write fails', async () => {
		const storage = createMemoryStorage();
		const put = storage.put;
		let calls = 0;
		storage.put = async (...args) => {
			if (++calls === 3) throw new Error('storage down');
			return put(...args);
		};

		await expect(storeImage(storage, HERO_PRESET, await photo(3000))).rejects.toThrow(
			'storage down'
		);
		expect(storage.keys()).toEqual([]);
	});
});

describe('deleteImage', () => {
	it('removes the variants the width implies and nothing else', async () => {
		const storage = createMemoryStorage();
		const a = await storeImage(storage, HERO_PRESET, await photo(1000));
		const b = await storeImage(storage, HERO_PRESET, await photo(3000));

		await deleteImage(storage, HERO_PRESET, a.baseKey, a.width);

		expect(storage.keys().every((k) => k.startsWith(b.baseKey))).toBe(true);
		expect(storage.keys()).toHaveLength(3);
	});

	it('keeps going and does not throw when the storage fails', async () => {
		const storage = createMemoryStorage();
		const stored = await storeImage(storage, HERO_PRESET, await photo(3000));
		const del = storage.delete;
		storage.delete = async (key) => {
			if (key.endsWith('-800.webp')) throw new Error('storage down');
			return del(key);
		};
		const log = vi.spyOn(console, 'error').mockImplementation(() => {});

		await expect(
			deleteImage(storage, HERO_PRESET, stored.baseKey, stored.width)
		).resolves.toBeUndefined();

		expect(storage.keys()).toEqual([`${stored.baseKey}-800.webp`]);
		expect(log).toHaveBeenCalled();
		log.mockRestore();
	});
});

describe('imageSources', () => {
	it('derives the srcset from the base key and the original width', () => {
		const storage = createMemoryStorage({ baseUrl: 'https://img.test' });

		const sources = imageSources(storage, HERO_PRESET, 'hero/abc', 1000);

		expect(sources).toEqual({
			src: 'https://img.test/hero/abc-1000.webp',
			thumb: 'https://img.test/hero/abc-800.webp',
			srcset: 'https://img.test/hero/abc-800.webp 800w, https://img.test/hero/abc-1000.webp 1000w'
		});
	});

	it('gives the single logo URL', () => {
		const storage = createMemoryStorage({ baseUrl: 'https://img.test' });

		expect(imageUrl(storage, LOGO_PRESET, 'logo/abc')).toBe('https://img.test/logo/abc.webp');
	});
});

describe('largestVariantSize', () => {
	it('gives the size of the largest variant, scaled from a bigger original', () => {
		expect(largestVariantSize(HERO_PRESET, 2624, 1632)).toEqual({ width: 2000, height: 1244 });
	});

	it('keeps the original size when it is smaller than the largest target', () => {
		expect(largestVariantSize(HERO_PRESET, 1000, 750)).toEqual({ width: 1000, height: 750 });
	});
});
