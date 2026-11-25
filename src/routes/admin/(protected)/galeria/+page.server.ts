import { fail } from '@sveltejs/kit';
import { ADMIN_GALLERY_PAGE as P } from '$lib/content/admin';
import { requireAdmin } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { addPhotos, deletePhoto, listPhotosThrough, parsePage } from '$lib/server/gallery';
import { getStorage } from '$lib/server/storage';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	requireAdmin(locals);
	const gallery = await listPhotosThrough(
		db,
		getStorage(),
		parsePage(url.searchParams.get('strana'))
	);
	return { gallery };
};

/** Outcome of one uploaded file, in the order the files were sent. */
export type UploadResult = { name: string; ok: boolean; error?: string };

export const actions = {
	/**
	 * Adds every file of the `files` field, one after another. With JS the page sends one file per
	 * request (progress per file); without JS all files arrive in one request. Either way a bad
	 * file only fails its own result.
	 */
	upload: async ({ locals, request }) => {
		requireAdmin(locals);
		const files = (await request.formData())
			.getAll('files')
			.filter((f): f is File => f instanceof File && f.size > 0);
		if (!files.length) return fail(400, { form: 'upload', error: P.missingFiles });

		const outcomes = await addPhotos(
			db,
			getStorage(),
			await Promise.all(files.map(async (f) => new Uint8Array(await f.arrayBuffer())))
		);
		const results: UploadResult[] = outcomes.map((r, i) => ({
			name: files[i].name,
			ok: r.ok,
			error: r.ok ? undefined : r.error
		}));
		return { form: 'upload', results };
	},

	delete: async ({ locals, request }) => {
		requireAdmin(locals);
		const id = Number((await request.formData()).get('id'));
		if (!Number.isInteger(id) || id < 1)
			return fail(400, { form: 'delete', error: P.uploadFailed });
		await deletePhoto(db, getStorage(), id);
		return { form: 'delete', deleted: true };
	}
} satisfies Actions;
