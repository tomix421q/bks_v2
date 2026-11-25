import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import type { Storage } from './types';

export type R2Config = {
	accountId: string;
	accessKeyId: string;
	secretAccessKey: string;
	bucket: string;
	/** Public address of the bucket (custom domain), without a trailing slash. */
	publicUrl: string;
	/** Only for tests. */
	client?: S3Client;
};

/** Keys are immutable random names, so browsers and the CDN may cache them for good. */
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

/** Cloudflare R2 over its S3 API, bucket in the EU jurisdiction (ADR 0001). */
export function createR2Storage(config: R2Config): Storage {
	const client =
		config.client ??
		new S3Client({
			region: 'auto',
			endpoint: `https://${config.accountId}.eu.r2.cloudflarestorage.com`,
			credentials: { accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey }
		});
	const baseUrl = config.publicUrl.replace(/\/+$/, '');

	return {
		async put(key, bytes, contentType) {
			await client.send(
				new PutObjectCommand({
					Bucket: config.bucket,
					Key: key,
					Body: bytes,
					ContentType: contentType,
					CacheControl: CACHE_CONTROL
				})
			);
		},
		async delete(key) {
			await client.send(new DeleteObjectCommand({ Bucket: config.bucket, Key: key }));
		},
		publicUrl: (key) => `${baseUrl}/${key}`
	};
}
