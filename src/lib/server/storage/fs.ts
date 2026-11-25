import { createReadStream } from 'node:fs';
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { Readable } from 'node:stream';
import type { Storage } from './types';

/** Public path the app serves the files from (`src/routes/uploads`). */
export const UPLOADS_PATH = '/uploads';

/** A stored file opened for streaming to a client. */
export interface OpenedFile {
	body: ReadableStream<Uint8Array>;
	contentType: string;
	size: number;
}

/** File-system storage (production default, ADR 0002). `open` backs the route serving the files. */
export interface FsStorage extends Storage {
	/** Absolute folder the files live in (the backup packs it). */
	readonly dir: string;
	/** Streams the file instead of loading it; `null` for a missing or invalid key. */
	open(key: string): Promise<OpenedFile | null>;
}

// Content types are kept in the file extension. Every stored file is a WebP made by
// `processImage` (the logo too, it is stored as lossless WebP), so keys always end in .webp.
const CONTENT_TYPES: Record<string, string> = { webp: 'image/webp' };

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

	const contentTypeOf = (key: string) =>
		CONTENT_TYPES[key.split('.').pop() ?? ''] ?? 'application/octet-stream';

	return {
		dir: root,
		async open(key) {
			try {
				const path = pathOf(key);
				const info = await stat(path);
				if (!info.isFile()) return null;
				const body = Readable.toWeb(createReadStream(path)) as ReadableStream<Uint8Array>;
				return { body, contentType: contentTypeOf(key), size: info.size };
			} catch {
				return null;
			}
		},
		async put(key, bytes) {
			const path = pathOf(key);
			await mkdir(dirname(path), { recursive: true });
			await writeFile(path, bytes);
		},
		async delete(key) {
			await rm(pathOf(key), { force: true });
		},
		publicUrl: (key) => `${UPLOADS_PATH}/${key}`
	};
}
