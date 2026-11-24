import { error, type Handle } from '@sveltejs/kit';
import { ADMIN_COOKIE, type AdminAuth } from './auth';

export const ADMIN_LOGIN_PATH = '/admin/login';

const isAdminPath = (pathname: string) => pathname === '/admin' || pathname.startsWith('/admin/');

/**
 * Sets `locals.isAdmin` from the signed cookie and answers 404 to every `/admin/*` request
 * except the login page when it is not set. Loads and actions still check the flag themselves.
 */
export function createAdminGuard(auth: AdminAuth): Handle {
	return async ({ event, resolve }) => {
		event.locals.isAdmin = auth.isValidSession(event.cookies.get(ADMIN_COOKIE), Date.now());

		const { pathname } = event.url;
		if (!event.locals.isAdmin && isAdminPath(pathname) && pathname !== ADMIN_LOGIN_PATH) {
			error(404, 'Stránka sa nenašla.');
		}

		return resolve(event);
	};
}
