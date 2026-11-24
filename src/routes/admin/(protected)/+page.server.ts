import { redirect } from '@sveltejs/kit';
import { ADMIN_ROUTES } from '$lib/content/admin';
import { clearSessionCookie, requireAdmin } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	requireAdmin(locals);
};

export const actions: Actions = {
	logout: ({ locals, cookies }) => {
		requireAdmin(locals);
		clearSessionCookie(cookies);
		redirect(303, ADMIN_ROUTES.login);
	}
};
