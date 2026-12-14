import type { Photo } from '$lib/content/site';

/**
 * `count` photos for fixed slots: the owner's photos first, and every slot the gallery cannot
 * fill keeps its own placeholder from `fallback` (same index), so a young gallery never leaves
 * a hole and never shifts the placeholders around.
 */
export function fillPhotos<T extends Photo>(chosen: T[], fallback: Photo[], count: number) {
	return Array.from({ length: count }, (_, i): Photo => chosen[i] ?? fallback[i]);
}
