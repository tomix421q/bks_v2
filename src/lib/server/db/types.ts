import type { Client } from '@libsql/client';
import type { LibSQLDatabase } from 'drizzle-orm/libsql';
import type * as schema from './schema';

/** The app database. Server modules take it as a parameter so tests can pass an in-memory one. */
export type Db = LibSQLDatabase<typeof schema> & { $client: Client };
