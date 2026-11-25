import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { ImageError, MAX_IMAGE_BYTES, processImage } from '$lib/server/images/process';
import { HERO_PRESET, LOGO_PRESET } from '$lib/server/images/presets';

type Format = 'jpeg' | 'png' | 'webp';

async function fixture(width: number, height: number, format: Format = 'jpeg') {
	return new Uint8Array(
		await sharp({ create: { width, height, channels: 3, background: '#a33' } })
			[format]()
			.toBuffer()
	);
}

/** A photo as a phone takes it: sideways pixels, an orientation flag and a GPS position. */
async function phonePhoto(width: number, height: number) {
	return new Uint8Array(
		await sharp({ create: { width, height, channels: 3, background: '#33a' } })
			.jpeg()
			.withMetadata({
				orientation: 6,
				exif: {
					IFD0: { Make: 'TestPhone' },
					IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '48/1 8/1 0/1' }
				}
			})
			.toBuffer()
	);
}

const widthsOf = (r: { variants: { width: number }[] }) => r.variants.map((v) => v.width);

describe('processImage', () => {
	it('makes the three hero variants of a large photo', async () => {
		const result = await processImage(await fixture(3000, 2000), HERO_PRESET);

		expect(widthsOf(result)).toEqual([800, 1600, 2000]);
		expect(result.width).toBe(3000);
		expect(result.height).toBe(2000);
		expect(result.variants.every((v) => v.contentType === 'image/webp')).toBe(true);
	});

	it('never makes a variant wider than the original and never repeats a width', async () => {
		expect(widthsOf(await processImage(await fixture(1000, 700), HERO_PRESET))).toEqual([
			800, 1000
		]);
		expect(widthsOf(await processImage(await fixture(500, 300), HERO_PRESET))).toEqual([500]);
		expect(widthsOf(await processImage(await fixture(800, 600), HERO_PRESET))).toEqual([800]);
	});

	it('keeps the aspect ratio in every variant', async () => {
		const result = await processImage(await fixture(3000, 2000), HERO_PRESET);

		expect(result.variants.map((v) => v.height)).toEqual([533, 1067, 1333]);
	});

	it('returns real WebP bytes with the declared size', async () => {
		const [first] = (await processImage(await fixture(1200, 900), HERO_PRESET)).variants;
		const meta = await sharp(first.bytes).metadata();

		expect(meta.format).toBe('webp');
		expect(meta.width).toBe(first.width);
	});

	it('keeps the logo at 512 px at most, with transparency', async () => {
		const logo = new Uint8Array(
			await sharp({
				create: { width: 900, height: 600, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
			})
				.png()
				.toBuffer()
		);

		const result = await processImage(logo, LOGO_PRESET);
		const meta = await sharp(result.variants[0].bytes).metadata();

		expect(widthsOf(result)).toEqual([512]);
		expect(meta.hasAlpha).toBe(true);
	});

	it('does not enlarge a small logo', async () => {
		expect(widthsOf(await processImage(await fixture(300, 200, 'png'), LOGO_PRESET))).toEqual([
			300
		]);
	});

	it('applies the EXIF orientation', async () => {
		const result = await processImage(await phonePhoto(600, 400), HERO_PRESET);

		// Orientation 6 means the photo is shown rotated, so it ends up portrait.
		expect(result.width).toBe(400);
		expect(result.height).toBe(600);
		expect(result.variants[0].width).toBe(400);
		expect(result.variants[0].height).toBe(600);
	});

	it('strips EXIF and GPS from every variant', async () => {
		const input = await phonePhoto(2400, 1600);
		expect((await sharp(input).metadata()).exif).toBeDefined();

		const { variants } = await processImage(input, HERO_PRESET);

		for (const v of variants) {
			const meta = await sharp(v.bytes).metadata();
			expect(meta.exif).toBeUndefined();
			expect(Buffer.from(v.bytes).includes('TestPhone')).toBe(false);
		}
	});

	it('accepts PNG and WebP by their content', async () => {
		expect((await processImage(await fixture(900, 600, 'png'), HERO_PRESET)).width).toBe(900);
		expect((await processImage(await fixture(900, 600, 'webp'), HERO_PRESET)).width).toBe(900);
	});

	it('refuses a file that is not an image, whatever its name says', async () => {
		const text = new TextEncoder().encode('Toto nie je fotka.');

		await expect(processImage(text, HERO_PRESET)).rejects.toMatchObject({
			name: 'ImageError',
			code: 'unsupported'
		});
		await expect(processImage(text, HERO_PRESET)).rejects.toThrow(/JPEG, PNG alebo WebP/);
	});

	it('refuses an image format the site does not accept', async () => {
		const gif = new Uint8Array(
			await sharp({ create: { width: 10, height: 10, channels: 3, background: '#000' } })
				.gif()
				.toBuffer()
		);

		await expect(processImage(gif, HERO_PRESET)).rejects.toMatchObject({ code: 'unsupported' });
	});

	it('refuses a small file with absurd dimensions (pixel bomb) as too large', async () => {
		// 9000 x 9000 = 81 MP, a single colour, so the PNG is only a few kB.
		const bomb = await fixture(9000, 9000, 'png');
		expect(bomb.byteLength).toBeLessThan(MAX_IMAGE_BYTES);

		const error = await processImage(bomb, HERO_PRESET).catch((e) => e);

		expect(error).toBeInstanceOf(ImageError);
		expect(error.code).toBe('too-large');
	});

	it('still accepts a 48 MP phone photo', async () => {
		const result = await processImage(await fixture(8000, 6000, 'png'), HERO_PRESET);
		expect(result.width).toBe(8000);
	});

	it('refuses a file over 15 MB with a clear message', async () => {
		const huge = new Uint8Array(15 * 1024 * 1024 + 1);

		const error = await processImage(huge, HERO_PRESET).catch((e) => e);

		expect(error).toBeInstanceOf(ImageError);
		expect(error.code).toBe('too-large');
		expect(error.message).toMatch(/15 MB/);
	});

	it('refuses an empty file', async () => {
		await expect(processImage(new Uint8Array(), HERO_PRESET)).rejects.toMatchObject({
			code: 'unsupported'
		});
	});
});
