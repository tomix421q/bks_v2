import sharp from 'sharp';
import { IMAGE_ERRORS } from '$lib/content/errors';
import type { ImagePreset } from './presets';
import { variantWidths } from './variants';

export const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

const ACCEPTED_FORMATS = new Set(['jpeg', 'png', 'webp', 'heif', 'avif']);

/**
 * Most pixels sharp decodes (its default is 268 MP). 60 MP covers a 48 MP phone photo with room
 * to spare, while a small file that unpacks to billions of pixels (decompression bomb) is refused
 * before it eats the memory.
 */
export const MAX_INPUT_PIXELS = 60_000_000;

const MESSAGES = {
	unsupported: IMAGE_ERRORS.unsupported,
	'too-large': IMAGE_ERRORS.tooLarge(MAX_IMAGE_BYTES / (1024 * 1024))
} as const;

/** The upload cannot be processed; `message` is Slovak text safe to show to the owner. */
export class ImageError extends Error {
	override name = 'ImageError';
	constructor(readonly code: keyof typeof MESSAGES) {
		super(MESSAGES[code]);
	}
}

export type ImageVariant = {
	width: number;
	height: number;
	bytes: Uint8Array;
	contentType: 'image/webp';
};

export type ProcessedImage = {
	/** Size of the original after the EXIF rotation. The variant widths derive from `width`. */
	width: number;
	height: number;
	variants: ImageVariant[];
};

/**
 * Turns an upload into WebP variants of the preset: recognises the file by its content, applies the
 * EXIF rotation, drops all metadata (GPS included) and never enlarges. Throws `ImageError`.
 */
export async function processImage(
	input: Uint8Array,
	preset: ImagePreset
): Promise<ProcessedImage> {
	if (input.byteLength > MAX_IMAGE_BYTES) throw new ImageError('too-large');
	if (input.byteLength === 0) throw new ImageError('unsupported');

	try {
		const source = sharp(input, { failOn: 'error', limitInputPixels: MAX_INPUT_PIXELS });
		const meta = await source.metadata();
		if (!meta.format || !ACCEPTED_FORMATS.has(meta.format) || !meta.width || !meta.height) {
			throw new ImageError('unsupported');
		}

		// EXIF orientations 5-8 turn the photo by 90 degrees.
		const sideways = (meta.orientation ?? 1) >= 5;
		const width = sideways ? meta.height : meta.width;
		const height = sideways ? meta.width : meta.height;

		const variants = await Promise.all(
			variantWidths(preset, width).map(async (w) => {
				// `.rotate()` applies the orientation; metadata is dropped because none is requested.
				const { data, info } = await source
					.clone()
					.rotate()
					.resize({ width: w, withoutEnlargement: true })
					.webp(preset.webp)
					.toBuffer({ resolveWithObject: true });
				return {
					width: info.width,
					height: info.height,
					bytes: new Uint8Array(data),
					contentType: 'image/webp' as const
				};
			})
		);

		return { width, height, variants };
	} catch (error) {
		if (error instanceof ImageError) throw error;
		// sharp: "Input image exceeds pixel limit"
		if (error instanceof Error && /pixel limit/i.test(error.message)) {
			throw new ImageError('too-large');
		}
		throw new ImageError('unsupported');
	}
}
