import { fail, redirect } from '@sveltejs/kit';
import { ADMIN_ROUTES, ADMIN_TEXT } from '$lib/content/admin';
import { adminAuth, setSessionCookie } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.isAdmin) redirect(303, ADMIN_ROUTES.home);
};

export const actions: Actions = {
	default: async ({ request, cookies, getClientAddress }) => {
		const password = String((await request.formData()).get('password') ?? '');
		const result = adminAuth().login(password, getClientAddress(), Date.now());

		if (result.status === 'blocked') return fail(429, { message: ADMIN_TEXT.login.blocked });
		if (result.status === 'invalid') return fail(401, { message: ADMIN_TEXT.login.invalid });

		setSessionCookie(cookies, result.token);
		redirect(303, ADMIN_ROUTES.home);
	}
};
