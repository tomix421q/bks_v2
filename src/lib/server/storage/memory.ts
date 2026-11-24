import type { Storage } from './types';

export interface StoredObject {
	bytes: Uint8Array;
	contentType: string;
}

/** In-memory storage for tests. Extra `get`/`keys` let tests inspect what was stored. */
export interface MemoryStorage extends Storage {
	get(key: string): StoredObject | undefined;
	keys(): string[];
}

export function createMemoryStorage({
	baseUrl = 'https://storage.test'
}: { baseUrl?: string } = {}): MemoryStorage {
	const objects = new Map<string, StoredObject>();

	return {
		async put(key, bytes, contentType) {
			objects.set(key, { bytes, contentType });
		},
		async delete(key) {
			objects.delete(key);
		},
		publicUrl(key) {
			return `${baseUrl}/${key}`;
		},
		get(key) {
			return objects.get(key);
		},
		keys() {
			return [...objects.keys()];
		}
	};
}
