import { resolve } from 'node:path';
import { migrate } from 'drizzle-orm/libsql/migrator';
import type { Db } from './types';

/**
 * Migrations are never run without the human's consent: only `MIGRATE_ON_START` set to a
 * truthy value (`1`, `true`, `yes`, `on`) turns them on.
 */
export function shouldMigrate(value: string | undefined): boolean {
	return ['1', 'true', 'yes', 'on'].includes(value?.trim().toLowerCase() ?? '');
}

/**
 * Where the migration files are. The Docker image keeps them in `/app/drizzle` and starts the
 * server from `/app`, so the working directory is the base.
 */
export const MIGRATIONS_FOLDER = resolve(process.cwd(), 'drizzle');

/**
 * Applies the pending migrations from `drizzle/` when `MIGRATE_ON_START` is on. Returns whether
 * it ran. Already applied migrations are skipped, so running it on every start is safe.
 */
export async function migrateOnStart(
	db: Db,
	flag: string | undefined,
	log: { info: (message: string) => void } = console,
	migrationsFolder = MIGRATIONS_FOLDER
): Promise<boolean> {
	if (!shouldMigrate(flag)) return false;
	log.info(`MIGRATE_ON_START is set: applying database migrations from ${migrationsFolder}`);
	await migrate(db, { migrationsFolder });
	log.info('Database migrations are up to date.');
	return true;
}
