import type { Handle } from '@sveltejs/kit';
import { ROUTES } from '$lib/content/site';

/** Pages that existed on the old Next.js site under their English route key (e.g. `/about`). */
const LEGACY_ROUTE_KEYS = [
	'about',
	'services',
	'gallery',
	'contact'
] as const satisfies readonly (keyof typeof ROUTES)[];

/** English URLs from the old Next.js site, kept alive for links and search engines. */
const LEGACY_PATHS: ReadonlyMap<string, string> = new Map(
	LEGACY_ROUTE_KEYS.map((key) => [`/${key}`, ROUTES[key]])
);

export const legacyRedirects: Handle = async ({ event, resolve }) => {
	const { pathname, search } = event.url;
	const target = LEGACY_PATHS.get(pathname.replace(/\/+$/, ''));

	if (target) {
		return new Response(null, { status: 301, headers: { location: target + search } });
	}

	return resolve(event);
};
