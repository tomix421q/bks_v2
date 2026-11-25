import { error } from '@sveltejs/kit';
import { FILE_NOT_FOUND } from '$lib/content/errors';
import { getFsStorage } from '$lib/server/storage';
import type { RequestHandler } from './$types';

// Serves the photos from the file storage (ADR 0002). With R2 the files come from its own
// address, so this is a 404. Keys are random UUIDs and never change, hence `immutable`.
export const GET: RequestHandler = async ({ params }) => {
	const file = await getFsStorage()?.open(params.key);
	if (!file) error(404, FILE_NOT_FOUND);

	return new Response(file.body, {
		headers: {
			'content-type': file.contentType,
			'content-length': String(file.size),
			'cache-control': 'public, max-age=31536000, immutable',
			'x-content-type-options': 'nosniff'
		}
	});
};
