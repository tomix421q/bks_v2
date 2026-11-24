import { error, type Cookies } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { ADMIN_COOKIE, SESSION_SECONDS, createAdminAuth, type AdminAuth } from './auth';

export { ADMIN_COOKIE, type LoginResult } from './auth';

let instance: AdminAuth | undefined;

/** App-wide auth configured from the environment (ADMIN_PASSWORD, ADMIN_SESSION_SECRET). */
export function adminAuth(): AdminAuth {
	instance ??= createAdminAuth({
		password: env.ADMIN_PASSWORD,
		secret: env.ADMIN_SESSION_SECRET
	});
	return instance;
}

/**
 * Every admin load and action calls this, the hook and the UI alone are not enough.
 * A 404 instead of a redirect, so the existence of the admin area is not revealed.
 */
export function requireAdmin(locals: App.Locals): void {
	if (!locals.isAdmin) error(404, 'Stránka sa nenašla.');
}

export function setSessionCookie(cookies: Cookies, token: string): void {
	cookies.set(ADMIN_COOKIE, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev,
		maxAge: SESSION_SECONDS
	});
}

export function clearSessionCookie(cookies: Cookies): void {
	cookies.delete(ADMIN_COOKIE, { path: '/' });
}
