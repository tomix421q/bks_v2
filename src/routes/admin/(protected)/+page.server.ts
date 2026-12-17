import { redirect } from '@sveltejs/kit';
import { ADMIN_ROUTES } from '$lib/content/admin';
import { UMAMI } from '$lib/content/analytics';
import { clearSessionCookie, requireAdmin } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	requireAdmin(locals);
	return { analyticsUrl: UMAMI.shareUrl };
};

export const actions: Actions = {
	logout: ({ locals, cookies }) => {
		requireAdmin(locals);
		clearSessionCookie(cookies);
		redirect(303, ADMIN_ROUTES.login);
	}
};
