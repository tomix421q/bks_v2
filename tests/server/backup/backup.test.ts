import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createClient } from '@libsql/client';
import { afterEach, describe, expect, it } from 'vitest';
import { addListItem, saveTexts } from '$lib/server/content';
import { createBackup } from '$lib/server/backup/backup';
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
