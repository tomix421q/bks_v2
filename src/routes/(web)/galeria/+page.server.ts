import { db } from '$lib/server/db';
import { listPhotosThrough, parsePage } from '$lib/server/gallery';
import { getStorage } from '$lib/server/storage';
import type { PageServerLoad } from './$types';

// `?strana=N` is cumulative: it shows every photo up to batch N, so the link works without JS
// and the visitor never loses the photos seen before.
export const load: PageServerLoad = async ({ url }) => ({
	gallery: await listPhotosThrough(db, getStorage(), parsePage(url.searchParams.get('strana')))
});
