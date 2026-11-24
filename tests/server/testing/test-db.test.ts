import { describe, expect, it } from 'vitest';
import { createTestDb } from '$lib/server/testing/test-db';

describe('createTestDb', () => {
	it('applies the migrations from drizzle/, including the migration journal', async () => {
		const db = await createTestDb();

		const result = await db.run('select count(*) as n from __drizzle_migrations');

		expect(Number(result.rows[0].n)).toBeGreaterThan(0);
	});

	it('gives every call its own isolated database', async () => {
		const first = await createTestDb();
		const second = await createTestDb();

		await first.run('insert into extra_service (text, "order") values (\'only in first\', 0)');

		expect((await second.run('select * from extra_service')).rows).toEqual([]);
	});
});
