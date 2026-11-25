import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { describe, expect, it } from 'vitest';
import * as schema from '$lib/server/db/schema';
import { migrateOnStart, shouldMigrate } from '$lib/server/db/migrate';

describe('shouldMigrate', () => {
	it.each(['1', 'true', 'TRUE', 'yes', 'on'])('is on for %j', (value) => {
		expect(shouldMigrate(value)).toBe(true);
	});

	it.each([undefined, '', '0', 'false', 'no', 'off', ' '])('is off for %j', (value) => {
		expect(shouldMigrate(value)).toBe(false);
	});
});

describe('migrateOnStart', () => {
	const freshDb = () => drizzle(createClient({ url: ':memory:' }), { schema });
	const hasTables = async (db: ReturnType<typeof freshDb>) =>
		(
			await db.$client.execute(
				"select name from sqlite_master where type = 'table' and name = 'site_settings'"
			)
		).rows.length === 1;

	it('creates the tables in an empty database when the flag is on', async () => {
		const db = freshDb();
		const log = { info: () => {} };

		expect(await migrateOnStart(db, '1', log)).toBe(true);
		expect(await hasTables(db)).toBe(true);
	});

	it('says what it does in the log', async () => {
		const messages: string[] = [];
		await migrateOnStart(freshDb(), '1', { info: (m) => messages.push(m) });
		expect(messages.join(' ')).toMatch(/MIGRATE_ON_START/);
	});

	it('touches nothing when the flag is off', async () => {
		const db = freshDb();

		expect(await migrateOnStart(db, undefined, { info: () => {} })).toBe(false);
		expect(await hasTables(db)).toBe(false);
	});

	it('can run again on a migrated database', async () => {
		const db = freshDb();
		await migrateOnStart(db, '1', { info: () => {} });
		await expect(migrateOnStart(db, '1', { info: () => {} })).resolves.toBe(true);
	});
});
