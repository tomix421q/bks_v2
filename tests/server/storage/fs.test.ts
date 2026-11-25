import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createFsStorage, type FsStorage } from '$lib/server/storage/fs';

let dir: string;
let storage: FsStorage;
const bytes = new Uint8Array([1, 2, 3]);

const bytesOf = async (key: string) => {
	const file = await storage.open(key);
	return file && new Uint8Array(await new Response(file.body).arrayBuffer());
};

beforeEach(async () => {
	dir = await mkdtemp(join(tmpdir(), 'bks-storage-'));
	storage = createFsStorage({ dir });
});
afterEach(() => rm(dir, { recursive: true, force: true }));

describe('file system storage', () => {
	it('opens a stored file as a stream with its size and content type', async () => {
		await storage.put('hero/abc-800.webp', bytes, 'image/webp');

		const file = await storage.open('hero/abc-800.webp');

		expect(file).toMatchObject({ contentType: 'image/webp', size: 3 });
		expect(await bytesOf('hero/abc-800.webp')).toEqual(bytes);
	});

	it('serves an unknown extension as a plain binary', async () => {
		await storage.put('gallery/a.bin', bytes, 'application/octet-stream');
		expect(await storage.open('gallery/a.bin')).toMatchObject({
			contentType: 'application/octet-stream'
		});
	});

	it.each(['hero/none.webp', '../secret.webp', 'hero'])('opens nothing for %j', async (key) => {
		await storage.put('hero/x.webp', bytes, 'image/webp');
		expect(await storage.open(key)).toBeNull();
	});

	it('exposes its folder so the backup can pack it', () => {
		expect(storage.dir).toBe(dir);
	});

	it('serves files from the /uploads route', () => {
		expect(storage.publicUrl('hero/abc-800.webp')).toBe('/uploads/hero/abc-800.webp');
	});

	it('deletes a file, and a missing key is a no-op', async () => {
		await storage.put('logo/abc.webp', bytes, 'image/webp');

		await storage.delete('logo/abc.webp');
		await storage.delete('logo/abc.webp');

		expect(await storage.open('logo/abc.webp')).toBeNull();
	});

	it.each(['../secret.webp', 'hero/../../secret.webp', '/etc/passwd', 'hero/a\0b.webp', '..', ''])(
		'refuses the key %j and writes nothing outside the folder',
		async (key) => {
			await expect(storage.put(key, bytes, 'image/webp')).rejects.toThrow(/key/i);
			expect(await storage.open(key)).toBeNull();
			expect(await readdir(dir)).toEqual([]);
		}
	);
});
