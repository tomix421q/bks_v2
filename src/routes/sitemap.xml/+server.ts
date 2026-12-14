import { sitemapXml } from '$lib/utils/seo';
import type { RequestHandler } from './$types';

// The public pages are fixed, so the sitemap needs no database read.
export const GET: RequestHandler = ({ url }) =>
	new Response(sitemapXml(url.origin), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
