/**
 * Storage adapter for photo files. The app never knows which adapter runs:
 * R2 in production (ticket 06), file system in dev, memory in tests.
 */
export interface Storage {
	put(key: string, bytes: Uint8Array, contentType: string): Promise<void>;
	/** Deleting a missing key is a no-op. */
	delete(key: string): Promise<void>;
	publicUrl(key: string): string;
}
