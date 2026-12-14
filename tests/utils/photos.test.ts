import { describe, expect, it } from 'vitest';
import type { Photo } from '$lib/content/site';
import { fillPhotos } from '$lib/utils/photos';

const photo = (name: string): Photo => ({ src: `/${name}.webp`, alt: name, title: name });
const placeholders = [photo('p0'), photo('p1'), photo('p2')];

describe('fillPhotos', () => {
	it('uses the gallery photos when there are enough', () => {
		const gallery = [photo('g0'), photo('g1'), photo('g2'), photo('g3')];

		expect(fillPhotos(gallery, placeholders, 3).map((p) => p.src)).toEqual([
			'/g0.webp',
			'/g1.webp',
			'/g2.webp'
		]);
	});

	it('keeps each slot its own placeholder when the gallery is short', () => {
		expect(fillPhotos([photo('g0')], placeholders, 3).map((p) => p.src)).toEqual([
			'/g0.webp',
			'/p1.webp',
			'/p2.webp'
		]);
	});

	it('uses only placeholders for an empty gallery', () => {
		expect(fillPhotos([], placeholders, 3)).toEqual(placeholders);
	});
});
