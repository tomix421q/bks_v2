import { FORM_KEYS } from '$lib/utils/adminForm';
import { formAnswer } from '$lib/server/admin-form';
import { requireAdmin } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { getAdminContent, saveAbout } from '$lib/server/content';
import type { Actions, PageServerLoad } from './$types';

// Tab „O nás“: the text of the O nás page in the editor.
export const load: PageServerLoad = async ({ locals }) => {
	requireAdmin(locals);
	return { aboutHtml: (await getAdminContent(db)).aboutHtml };
};

export const actions: Actions = {
	about: async ({ locals, request }) => {
		requireAdmin(locals);
		const input = Object.fromEntries(await request.formData());
		return formAnswer(FORM_KEYS.about, await saveAbout(db, input));
	}
};
