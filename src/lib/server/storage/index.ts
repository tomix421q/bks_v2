import { env } from '$env/dynamic/private';
import { createFsStorage, type FsStorage } from './fs';
import { createR2Storage } from './r2';
import type { Storage } from './types';

export type { Storage } from './types';

let instance: Storage | undefined;

/** Used when `UPLOADS_DIR` is not set (dev). Production sets `/data/uploads` (ADR 0002). */
const DEFAULT_UPLOADS_DIR = '.uploads';

/**
 * App-wide storage chosen from the environment: R2 when all R2_* variables are set (optional),
 * otherwise the file system in `UPLOADS_DIR` (default `.uploads/`). The rest of the app never
 * knows which one runs.
 */
export function getStorage(): Storage {
	instance ??= createStorage();
	return instance;
}

/** The file storage, or `null` when R2 runs (the `/uploads` route then answers 404). */
export function getFsStorage(): FsStorage | null {
	const storage = getStorage();
	return 'read' in storage ? (storage as FsStorage) : null;
}

function createStorage(): Storage {
	const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_URL } = env;
	if (R2_ACCOUNT_ID && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY && R2_BUCKET && R2_PUBLIC_URL) {
		return createR2Storage({
			accountId: R2_ACCOUNT_ID,
			accessKeyId: R2_ACCESS_KEY_ID,
			secretAccessKey: R2_SECRET_ACCESS_KEY,
			bucket: R2_BUCKET,
			publicUrl: R2_PUBLIC_URL
		});
	}
	return createFsStorage({ dir: env.UPLOADS_DIR || DEFAULT_UPLOADS_DIR });
}
