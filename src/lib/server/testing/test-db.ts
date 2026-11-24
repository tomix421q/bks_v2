import { createClient } from '@libsql/client';
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import { generateSQLiteDrizzleJson, generateSQLiteMigration } from 'drizzle-kit/api';
import * as appSchema from '$lib/server/db/schema';

/**
 * Creates a fresh in-memory SQLite database with the given Drizzle schema applied
 * (defaults to the app schema). Every call returns an isolated database.
 */
export function createTestDb(): Promise<LibSQLDatabase<typeof appSchema>>;
export function createTestDb<TSchema extends Record<string, unknown>>(
	schema: TSchema
): Promise<LibSQLDatabase<TSchema>>;
export async function createTestDb(
	schema: Record<string, unknown> = appSchema
): Promise<LibSQLDatabase<Record<string, unknown>>> {
	const client = createClient({ url: ':memory:' });
	const db = drizzle(client, { schema });

	const empty = await generateSQLiteDrizzleJson({});
	const target = await generateSQLiteDrizzleJson(schema);
	const statements = await generateSQLiteMigration(empty, target);
	for (const statement of statements) {
		await client.execute(statement);
	}

	return db;
}
