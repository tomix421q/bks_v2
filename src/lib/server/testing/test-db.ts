import { fileURLToPath } from 'node:url';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { migrate } from 'drizzle-orm/libsql/migrator';
import * as schema from '$lib/server/db/schema';
import type { Db } from '$lib/server/db/types';

const migrationsFolder = fileURLToPath(new URL('../../../../drizzle', import.meta.url));

/**
 * Creates a fresh in-memory SQLite database with the migrations from `drizzle/` applied,
 * so tests run against the same tables as production. Every call returns an isolated database.
 */
export async function createTestDb(): Promise<Db> {
	const db = drizzle(createClient({ url: ':memory:' }), { schema });
	await migrate(db, { migrationsFolder });
	return db;
}
