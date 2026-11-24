import type { Handle } from '@sveltejs/kit';

/** English URLs from the old Next.js site, kept alive for links and search engines. */
const LEGACY_PATHS: Record<string, string> = {
	'/about': '/o-nas',
	'/services': '/sluzby',
	'/gallery': '/galeria',
	'/contact': '/kontakt'
};

export const legacyRedirects: Handle = async ({ event, resolve }) => {
	const { pathname, search } = event.url;
	const target = LEGACY_PATHS[pathname.replace(/\/+$/, '')];

	if (target) {
		return new Response(null, { status: 301, headers: { location: target + search } });
	}

	return resolve(event);
};
