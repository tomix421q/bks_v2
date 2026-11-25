import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import type { StoredObject } from './memory';
import type { Storage } from './types';

/** Public path the dev server serves the files from (`src/routes/uploads`). */
export const UPLOADS_PATH = '/uploads';

/** File-system storage for development. `read` backs the route that serves the files. */
export interface FsStorage extends Storage {
	read(key: string): Promise<StoredObject | null>;
}

// Content types are kept in the file extension, keys are made by this app (always .webp).
const CONTENT_TYPES: Record<string, string> = {
	webp: 'image/webp',
	jpg: 'image/jpeg',
	png: 'image/png'
};

export function createFsStorage({ dir }: { dir: string }): FsStorage {
	const root = resolve(dir);

	/** Absolute path of a key; a key that could leave the folder is refused. */
	function pathOf(key: string): string {
		const path = resolve(join(root, key));
		const ok =
			key !== '' && !key.includes('\0') && !key.startsWith('/') && path.startsWith(root + sep);
		if (!ok) throw new Error(`Invalid storage key: ${JSON.stringify(key)}`);
		return path;
	}

	return {
		async put(key, bytes) {
			const path = pathOf(key);
			await mkdir(dirname(path), { recursive: true });
			await writeFile(path, bytes);
		},
		async delete(key) {
			await rm(pathOf(key), { force: true });
		},
		publicUrl: (key) => `${UPLOADS_PATH}/${key}`,
		async read(key) {
			let path: string;
			try {
				path = pathOf(key);
			} catch {
				return null;
			}
			try {
				const bytes = new Uint8Array(await readFile(path));
				const extension = key.split('.').pop() ?? '';
				return { bytes, contentType: CONTENT_TYPES[extension] ?? 'application/octet-stream' };
			} catch {
				return null;
			}
		}
	};
}
