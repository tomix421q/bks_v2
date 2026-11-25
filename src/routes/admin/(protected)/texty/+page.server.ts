import { FORM_KEYS } from '$lib/utils/adminForm';
import { formAnswer } from '$lib/server/admin-form';
import { listActions } from '$lib/server/admin-list-actions';
import { requireAdmin } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { getAdminContent, saveTexts } from '$lib/server/content';
import type { Actions, PageServerLoad } from './$types';

// Tab „Úvod“: what the home page shows from the texts (tagline, intro text, facts).
export const load: PageServerLoad = async ({ locals }) => {
	requireAdmin(locals);
	const { texts, facts } = await getAdminContent(db);
	return { texts, facts };
};

export const actions: Actions = {
	texts: async ({ locals, request }) => {
		requireAdmin(locals);
		const input = Object.fromEntries(await request.formData());
		return formAnswer(FORM_KEYS.texts, await saveTexts(db, input));
	},
	...listActions(['facts'])
};
