import { db } from '$lib/server/db';
import { getSiteContent } from '$lib/server/content';
import type { LayoutServerLoad } from './$types';

// One read of the owner-editable content per request; pages, header and footer share it.
// `isAdmin` only switches the AdminCorner, admin data itself is guarded on the server.
export const load: LayoutServerLoad = async ({ locals }) => ({
	content: await getSiteContent(db),
	isAdmin: locals.isAdmin
});
