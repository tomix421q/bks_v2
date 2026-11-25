import { DeleteObjectCommand, PutObjectCommand, type S3Client } from '@aws-sdk/client-s3';
import { describe, expect, it, vi } from 'vitest';
import { createR2Storage } from '$lib/server/storage/r2';

function setup() {
	const send = vi.fn().mockResolvedValue({});
	const storage = createR2Storage({
		accountId: 'acc',
		accessKeyId: 'id',
		secretAccessKey: 'secret',
		bucket: 'bks',
		publicUrl: 'https://img.bks.test/',
		client: { send } as unknown as S3Client
	});
	return { storage, send };
}

describe('R2 storage', () => {
	it('puts the object with its content type and a one-year immutable cache', async () => {
		const { storage, send } = setup();
		const bytes = new Uint8Array([1, 2, 3]);

		await storage.put('hero/abc-800.webp', bytes, 'image/webp');

		const command = send.mock.calls[0][0] as PutObjectCommand;
		expect(command).toBeInstanceOf(PutObjectCommand);
		expect(command.input).toMatchObject({
			Bucket: 'bks',
			Key: 'hero/abc-800.webp',
			Body: bytes,
			ContentType: 'image/webp',
			CacheControl: 'public, max-age=31536000, immutable'
		});
	});

	it('deletes the object', async () => {
		const { storage, send } = setup();

		await storage.delete('hero/abc-800.webp');

		const command = send.mock.calls[0][0] as DeleteObjectCommand;
		expect(command).toBeInstanceOf(DeleteObjectCommand);
		expect(command.input).toEqual({ Bucket: 'bks', Key: 'hero/abc-800.webp' });
	});

	it('builds the public URL from the configured address without a double slash', () => {
		expect(setup().storage.publicUrl('hero/abc-800.webp')).toBe(
			'https://img.bks.test/hero/abc-800.webp'
		);
	});
});
