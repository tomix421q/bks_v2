import { FORM_KEYS } from '$lib/utils/adminForm';
import { requireAdmin } from '$lib/server/auth';
import { formAnswer } from '$lib/server/admin-form';
import { db } from '$lib/server/db';
import { getAdminContent, saveCompany } from '$lib/server/content';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	requireAdmin(locals);
	return { company: (await getAdminContent(db)).company };
};

export const actions: Actions = {
	company: async ({ locals, request }) => {
		requireAdmin(locals);
		const input = Object.fromEntries(await request.formData());
		return formAnswer(FORM_KEYS.company, await saveCompany(db, input));
	}
};
