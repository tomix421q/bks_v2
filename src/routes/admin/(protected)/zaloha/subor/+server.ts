import { requireAdmin } from '$lib/server/auth';
import { backupFileName, createBackup } from '$lib/server/backup/backup';
import { db } from '$lib/server/db';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	requireAdmin(locals);

	const bytes = await createBackup(db);
	return new Response(bytes as BodyInit, {
		headers: {
			'Content-Type': 'application/vnd.sqlite3',
			'Content-Disposition': `attachment; filename="${backupFileName(new Date())}"`,
			'Content-Length': String(bytes.byteLength),
			'Cache-Control': 'no-store'
		}
	});
};
