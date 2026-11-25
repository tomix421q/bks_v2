import { error } from '@sveltejs/kit';
import { getFsStorage } from '$lib/server/storage';
import type { RequestHandler } from './$types';

// Serves the dev file storage. With R2 the files come from its own address, so this is a 404.
export const GET: RequestHandler = async ({ params }) => {
	const object = await getFsStorage()?.read(params.key);
	if (!object) error(404, 'Súbor sa nenašiel.');

	return new Response(object.bytes as BodyInit, {
		headers: {
			'content-type': object.contentType,
			'cache-control': 'public, max-age=31536000, immutable'
		}
	});
};
