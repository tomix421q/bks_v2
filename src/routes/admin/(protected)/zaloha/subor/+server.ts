import { requireAdmin } from '$lib/server/auth';
import { backupFileName, createBackupZip } from '$lib/server/backup/backup';
import { db } from '$lib/server/db';
import { getFsStorage } from '$lib/server/storage';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	requireAdmin(locals);

	// With R2 the photos are not on this server, so the ZIP holds only the database.
	const body = await createBackupZip(db, getFsStorage()?.dir ?? null);
	return new Response(body, {
		headers: {
			'Content-Type': 'application/zip',
			'Content-Disposition': `attachment; filename="${backupFileName(new Date())}"`,
			'Cache-Control': 'no-store'
		}
	});
};
