import { db } from '$lib/server/db';
import { getAppearance, getSiteContent } from '$lib/server/content';
import { getStorage } from '$lib/server/storage';
import type { LayoutServerLoad } from './$types';

// One read of the owner-editable content per request; pages, header and footer share it.
// `isAdmin` only switches the AdminCorner, admin data itself is guarded on the server.
export const load: LayoutServerLoad = async ({ locals }) => ({
	content: await getSiteContent(db),
	// Uploaded logo and hero photo; `null` means the defaults from `static/`.
	appearance: await getAppearance(db, getStorage()),
	isAdmin: locals.isAdmin
});
