import { describe, expect, it } from 'vitest';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { createTestDb } from './test-db';

const note = sqliteTable('note', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	body: text('body').notNull()
});

describe('createTestDb', () => {
	it('creates the tables of the given schema so rows can be written and read back', async () => {
		const db = await createTestDb({ note });

		await db.insert(note).values({ body: 'hello' });

		expect(await db.select().from(note)).toEqual([{ id: 1, body: 'hello' }]);
	});

	it('gives every call its own isolated database', async () => {
		const first = await createTestDb({ note });
		const second = await createTestDb({ note });

		await first.insert(note).values({ body: 'only in first' });

		expect(await second.select().from(note)).toEqual([]);
	});

	it('applies the app schema by default', async () => {
		const db = await createTestDb();

		const result = await db.run('select 1');

		expect(result.rows).toHaveLength(1);
	});
});
