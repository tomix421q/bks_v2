import { redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { ADMIN_ROUTES } from '$lib/content/admin';
import { clearSessionCookie, requireAdmin } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

/** Umami share link, only a valid https address (see `.env.example`). */
function analyticsUrl(): string | null {
	const value = env.UMAMI_SHARE_URL?.trim();
	return value && value.startsWith('https://') && URL.canParse(value) ? value : null;
}

export const load: PageServerLoad = ({ locals }) => {
	requireAdmin(locals);
	return { analyticsUrl: analyticsUrl() };
};

export const actions: Actions = {
	logout: ({ locals, cookies }) => {
		requireAdmin(locals);
		clearSessionCookie(cookies);
		redirect(303, ADMIN_ROUTES.login);
	}
};
