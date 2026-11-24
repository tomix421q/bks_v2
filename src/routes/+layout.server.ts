import { db } from '$lib/server/db';
import { getSiteContent } from '$lib/server/content';
import type { LayoutServerLoad } from './$types';

// One read of the owner-editable content per request; pages, header and footer share it.
export const load: LayoutServerLoad = async () => ({
	content: await getSiteContent(db)
});
