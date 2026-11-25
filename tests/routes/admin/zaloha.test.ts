import { unzipSync } from 'fflate';
import { describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';

const holder = vi.hoisted(() => ({ db: undefined as unknown as Db }));
vi.mock('$lib/server/db', () => ({
	get db() {
		return holder.db;
	}
}));

const { GET } = await import('$routes/admin/(protected)/zaloha/subor/+server');

const call = (isAdmin: boolean) => GET({ locals: { isAdmin } } as never);

describe('GET /admin/zaloha/subor', () => {
	it('answers 404 without a session', async () => {
		holder.db = await createTestDb();
		await expect(call(false)).rejects.toMatchObject({ status: 404 });
	});

	it('sends a ZIP with the database as a download that is never cached', async () => {
		holder.db = await createTestDb();

		const response = await call(true);

		expect(response.headers.get('content-disposition')).toMatch(
			/^attachment; filename="bks-zaloha-\d{4}-\d{2}-\d{2}\.zip"$/
		);
		expect(response.headers.get('content-type')).toBe('application/zip');
		expect(response.headers.get('cache-control')).toBe('no-store');
		const files = unzipSync(new Uint8Array(await response.arrayBuffer()));
		expect(new TextDecoder().decode(files['bks.db'].slice(0, 15))).toBe('SQLite format 3');
	});
});
