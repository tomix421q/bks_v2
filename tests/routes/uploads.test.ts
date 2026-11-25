import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { createFsStorage } from '$lib/server/storage/fs';

const dir = await mkdtemp(join(tmpdir(), 'bks-uploads-route-'));
const storage = createFsStorage({ dir });
vi.mock('$lib/server/storage', () => ({ getFsStorage: () => storage }));

const { GET } = await import('$routes/uploads/[...key]/+server');
const call = (key: string) => GET({ params: { key } } as never);

afterAll(() => rm(dir, { recursive: true, force: true }));

describe('GET /uploads/[...key]', () => {
	it('streams a photo with its type and an immutable cache header', async () => {
		const bytes = new Uint8Array([9, 8, 7, 6]);
		await storage.put('gallery/a.webp', bytes, 'image/webp');

		const response = await call('gallery/a.webp');

		expect(response.headers.get('content-type')).toBe('image/webp');
		expect(response.headers.get('content-length')).toBe('4');
		expect(response.headers.get('cache-control')).toBe('public, max-age=31536000, immutable');
		expect(new Uint8Array(await response.arrayBuffer())).toEqual(bytes);
	});

	it.each(['gallery/none.webp', '../etc/passwd', '..%2Fsecret'])(
		'answers 404 for %j',
		async (key) => {
			await expect(call(key)).rejects.toMatchObject({ status: 404 });
		}
	);
});
