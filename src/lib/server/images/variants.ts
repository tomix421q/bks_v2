import type { ImagePreset } from './presets';

/**
 * Widths of the stored variants of an image whose original is `originalWidth` px wide: the
 * preset widths that fit, plus the original width itself when it is smaller than the largest
 * target (so the best available quality is kept). Ascending, no repeats, none wider than the
 * original. Used on upload and again on render, so the DB only has to keep `originalWidth`.
 */
export function variantWidths(preset: ImagePreset, originalWidth: number): number[] {
	const fitting = preset.widths.filter((w) => w < originalWidth);
	const largest = preset.widths.at(-1) ?? 0;
	return originalWidth >= largest ? [...preset.widths] : [...fitting, originalWidth];
}
