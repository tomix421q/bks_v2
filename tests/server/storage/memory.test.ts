import { describe, expect, it } from 'vitest';
import { createMemoryStorage } from '$lib/server/storage/memory';

const bytes = new Uint8Array([1, 2, 3]);

describe('memory storage', () => {
	it('keeps a stored object with its content type', async () => {
		const storage = createMemoryStorage();

		await storage.put('abc-640.webp', bytes, 'image/webp');

		expect(storage.get('abc-640.webp')).toEqual({ bytes, contentType: 'image/webp' });
		expect(storage.keys()).toEqual(['abc-640.webp']);
	});

	it('removes a deleted object', async () => {
		const storage = createMemoryStorage();
		await storage.put('abc-640.webp', bytes, 'image/webp');

		await storage.delete('abc-640.webp');

		expect(storage.get('abc-640.webp')).toBeUndefined();
		expect(storage.keys()).toEqual([]);
	});

	it('treats deleting a missing key as a no-op', async () => {
		const storage = createMemoryStorage();

		await expect(storage.delete('missing.webp')).resolves.toBeUndefined();
	});

	it('builds the public URL from the base URL and the key', () => {
		const storage = createMemoryStorage({ baseUrl: 'https://img.example.test' });

		expect(storage.publicUrl('abc-640.webp')).toBe('https://img.example.test/abc-640.webp');
	});
});
