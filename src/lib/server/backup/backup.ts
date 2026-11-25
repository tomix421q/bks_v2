import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Db } from '$lib/server/db/types';

/**
 * A consistent copy of the whole database as the bytes of a SQLite file.
 * `VACUUM INTO` writes a snapshot even while the app keeps writing; the temporary file
 * is always removed again.
 */
export async function createBackup(db: Db): Promise<Uint8Array> {
	const dir = await mkdtemp(join(tmpdir(), 'bks-backup-'));
	try {
		const file = join(dir, `${randomUUID()}.db`);
		// The path is generated here (no user input); quotes are doubled anyway for SQL safety.
		await db.$client.execute(`VACUUM INTO '${file.replaceAll("'", "''")}'`);
		return new Uint8Array(await readFile(file));
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

/** File name of the download, e.g. `bks-zaloha-2026-11-25.db`. */
export function backupFileName(date: Date): string {
	return `bks-zaloha-${date.toISOString().slice(0, 10)}.db`;
}
