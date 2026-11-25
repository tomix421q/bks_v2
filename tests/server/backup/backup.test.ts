import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createClient } from '@libsql/client';
import { afterEach, describe, expect, it } from 'vitest';
import { addListItem, saveTexts } from '$lib/server/content';
import { unzipSync } from 'fflate';
import { createBackup, createBackupZip } from '$lib/server/backup/backup';
import { createFsStorage } from '$lib/server/storage/fs';
import { createTestDb } from '$lib/server/testing/test-db';

const dirs: string[] = [];
afterEach(() => {
	for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

async function openCopy(bytes: Uint8Array) {
	const dir = mkdtempSync(join(tmpdir(), 'bks-copy-test-'));
	dirs.push(dir);
	const file = join(dir, 'copy.db');
	writeFileSync(file, bytes);
	return createClient({ url: `file:${file}` });
}

const leftovers = () => readdirSync(tmpdir()).filter((name) => name.startsWith('bks-backup-'));

describe('createBackup', () => {
	it('returns a SQLite file that can be opened and holds the saved content', async () => {
		const db = await createTestDb();
		await saveTexts(db, { tagline: 'Obklady na mieru', introText: '' });
		await addListItem(db, 'services', { name: 'Kúpeľne', description: 'Komplet', spec: '' });

		const copy = await openCopy(await createBackup(db));

		const settings = await copy.execute('SELECT tagline FROM site_settings');
		expect(settings.rows[0].tagline).toBe('Obklady na mieru');
		const services = await copy.execute('SELECT name FROM service');
		expect(services.rows.map((row) => row.name)).toContain('Kúpeľne');
		copy.close();
	});

	it('removes its temporary file', async () => {
		const before = leftovers();
		await createBackup(await createTestDb());
		expect(leftovers()).toEqual(before);
	});

	it('removes its temporary file when the backup fails', async () => {
		const db = await createTestDb();
		db.$client.close();
		const before = leftovers();
		await expect(createBackup(db)).rejects.toThrow();
		expect(leftovers()).toEqual(before);
	});
});

async function readAll(stream: ReadableStream<Uint8Array>) {
	return new Uint8Array(await new Response(stream).arrayBuffer());
}

describe('createBackupZip', () => {
	it('contains the database and every photo with identical bytes', async () => {
		const db = await createTestDb();
		await saveTexts(db, { tagline: 'Obklady na mieru', introText: '' });
		const dir = mkdtempSync(join(tmpdir(), 'bks-uploads-test-'));
		dirs.push(dir);
		const storage = createFsStorage({ dir });
		const photo = new Uint8Array(200_000).map((_, i) => (i * 7) % 256);
		await storage.put('gallery/a-1200.webp', photo, 'image/webp');
		await storage.put('logo/b.png', new Uint8Array([1, 2, 3]), 'image/png');

		const files = unzipSync(await readAll(await createBackupZip(db, dir)));

		expect(Object.keys(files).sort()).toEqual([
			'bks.db',
			'uploads/gallery/a-1200.webp',
			'uploads/logo/b.png'
		]);
		expect(files['uploads/gallery/a-1200.webp']).toEqual(photo);
		const copy = await openCopy(files['bks.db']);
		const settings = await copy.execute('SELECT tagline FROM site_settings');
		expect(settings.rows[0].tagline).toBe('Obklady na mieru');
		copy.close();
	});

	it('holds only the database without an uploads folder', async () => {
		const files = unzipSync(await readAll(await createBackupZip(await createTestDb(), null)));
		expect(Object.keys(files)).toEqual(['bks.db']);
	});

	it('copes with an uploads folder that does not exist yet', async () => {
		const missing = join(tmpdir(), 'bks-missing-dir');
		const files = unzipSync(await readAll(await createBackupZip(await createTestDb(), missing)));
		expect(Object.keys(files)).toEqual(['bks.db']);
	});

	it('removes its temporary file, also when the client cancels the download', async () => {
		const before = leftovers();
		const stream = await createBackupZip(await createTestDb(), null);
		await stream.cancel();
		expect(leftovers()).toEqual(before);
	});
});
