/**
 * Storage adapter for photo files. The app never knows which adapter runs:
 * File system in production and dev (ADR 0002), optional R2, memory in tests.
 */
export interface Storage {
	put(key: string, bytes: Uint8Array, contentType: string): Promise<void>;
	/** Deleting a missing key is a no-op. */
	delete(key: string): Promise<void>;
	publicUrl(key: string): string;
}
