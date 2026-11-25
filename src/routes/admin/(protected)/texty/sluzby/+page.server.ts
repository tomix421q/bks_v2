import { listActions } from '$lib/server/admin-list-actions';
import { requireAdmin } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { getAdminContent } from '$lib/server/content';
import type { Actions, PageServerLoad } from './$types';

// Tab „Služby“: services and extra services of the Služby page.
export const load: PageServerLoad = async ({ locals }) => {
	requireAdmin(locals);
	const { services, extras } = await getAdminContent(db);
	return { services, extras };
};

export const actions: Actions = listActions(['services', 'extras']);
