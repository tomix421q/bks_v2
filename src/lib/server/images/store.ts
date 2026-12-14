import type { Storage } from '$lib/server/storage/types';
import type { ImagePreset } from './presets';
import { processImage } from './process';
import { variantWidths } from './variants';

/** What the DB keeps of a stored image: the base key (no size, no extension) and the size. */
export type StoredImage = {
	baseKey: string;
	width: number;
	height: number;
	/** Size of every stored variant, ascending (a single-variant preset has one entry). */
	variants: { width: number; height: number }[];
};

/** `hero/<uuid>-1600.webp` for sized presets, `logo/<uuid>.webp` for single-variant ones. */
function variantKey(preset: ImagePreset, baseKey: string, width: number): string {
	return preset.sizedKeys ? `${baseKey}-${width}.webp` : `${baseKey}.webp`;
}

/** Keys of all variants. Single-variant presets do not need `originalWidth`. */
function variantKeys(preset: ImagePreset, baseKey: string, originalWidth = Infinity) {
	return variantWidths(preset, originalWidth).map((width) => ({
		width,
		key: variantKey(preset, baseKey, width)
	}));
}

/**
 * Processes an upload and writes all its variants under a new random key (never the uploaded
 * filename). Throws `ImageError` for an unusable file; when a write fails nothing stays behind.
 */
export async function storeImage(
	storage: Storage,
	preset: ImagePreset,
	bytes: Uint8Array
): Promise<StoredImage> {
	const image = await processImage(bytes, preset);
	const baseKey = `${preset.folder}/${crypto.randomUUID()}`;
	const written: string[] = [];

	try {
		for (const v of image.variants) {
			const key = variantKey(preset, baseKey, v.width);
			await storage.put(key, v.bytes, v.contentType);
			written.push(key);
		}
	} catch (error) {
		await Promise.allSettled(written.map((key) => storage.delete(key)));
		throw error;
	}
	return {
		baseKey,
		width: image.width,
		height: image.height,
		variants: image.variants.map(({ width, height }) => ({ width, height }))
	};
}

/** Deletes all variants of an image. A failing storage is logged, never thrown. */
export async function deleteImage(
	storage: Storage,
	preset: ImagePreset,
	baseKey: string,
	originalWidth?: number
): Promise<void> {
	await Promise.all(
		variantKeys(preset, baseKey, originalWidth).map(async ({ key }) => {
			try {
				await storage.delete(key);
			} catch (error) {
				console.error(`Could not delete ${key} from the storage`, error);
			}
		})
	);
}

/** URL of the only variant of a single-variant preset (logo). */
export function imageUrl(storage: Storage, preset: ImagePreset, baseKey: string): string {
	return storage.publicUrl(variantKey(preset, baseKey, preset.widths[0]));
}

/** Size of the largest stored variant (the `src` of `imageSources`) of a sized image. */
export function largestVariantSize(preset: ImagePreset, width: number, height: number) {
	const variantWidth = variantWidths(preset, width).at(-1) ?? width;
	return { width: variantWidth, height: Math.round((height * variantWidth) / width) };
}

/**
 * `src` (the largest variant), `thumb` (the smallest one) and `srcset` of a sized image,
 * derived like the upload did.
 */
export function imageSources(
	storage: Storage,
	preset: ImagePreset,
	baseKey: string,
	originalWidth: number
): { src: string; thumb: string; srcset: string } {
	const variants = variantKeys(preset, baseKey, originalWidth).map(({ width, key }) => ({
		width,
		url: storage.publicUrl(key)
	}));
	return {
		src: variants.at(-1)!.url,
		thumb: variants[0].url,
		srcset: variants.map((v) => `${v.url} ${v.width}w`).join(', ')
	};
}
