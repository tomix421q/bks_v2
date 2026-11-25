import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { Readable } from 'node:stream';
import { Zip, ZipDeflate, ZipPassThrough } from 'fflate';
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

/** File name of the download, e.g. `bks-zaloha-2026-11-25.zip`. */
export function backupFileName(date: Date): string {
	return `bks-zaloha-${date.toISOString().slice(0, 10)}.zip`;
}

/** Relative paths (with `/`) of all files below `dir`; an unknown folder has none. */
async function listFiles(dir: string): Promise<string[]> {
	try {
		const entries = await readdir(dir, { recursive: true, withFileTypes: true });
		return entries
			.filter((entry) => entry.isFile())
			.map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'))
			.sort();
	} catch {
		return [];
	}
}

/**
 * The whole backup as a streamed ZIP: `bks.db` (snapshot, deflated) and `uploads/…` with every
 * photo from `uploadsDir` (stored as is, WebP/PNG are compressed already). Photos are read
 * chunk by chunk as the client pulls, so hundreds of MB never sit in memory. `uploadsDir` is
 * `null` when photos live elsewhere (R2); the ZIP then holds only the database.
 */
export async function createBackupZip(
	db: Db,
	uploadsDir: string | null
): Promise<ReadableStream<Uint8Array>> {
	const database = await createBackup(db);
	const names = uploadsDir ? await listFiles(uploadsDir) : [];

	async function* chunks(): AsyncGenerator<Uint8Array> {
		const queue: Uint8Array[] = [];
		let failure: Error | null = null;
		const zip = new Zip((error, chunk) => {
			if (error) failure = error;
			else queue.push(chunk);
		});
		const drain = function* () {
			if (failure) throw failure;
			while (queue.length) yield queue.shift()!;
		};

		const dbEntry = new ZipDeflate('bks.db', { level: 6 });
		zip.add(dbEntry);
		dbEntry.push(database, true);
		yield* drain();

		for (const name of names) {
			const entry = new ZipPassThrough(`uploads/${name}`);
			zip.add(entry);
			const file = createReadStream(join(uploadsDir!, name));
			try {
				for await (const chunk of file) {
					entry.push(chunk as Uint8Array);
					yield* drain();
				}
			} catch (error) {
				// A photo deleted while the backup runs: skip the rest of it, keep the ZIP valid.
				if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
			} finally {
				file.destroy();
			}
			entry.push(new Uint8Array(0), true);
			yield* drain();
		}

		zip.end();
		yield* drain();
	}

	// Readable.from pulls the generator on demand; cancelling the stream stops it (and its finally).
	return Readable.toWeb(
		Readable.from(chunks(), { objectMode: false })
	) as ReadableStream<Uint8Array>;
}
