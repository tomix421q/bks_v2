// SEO helpers shared by the public pages, the layout and `sitemap.xml`. Pure functions: they get
// the site origin and content as arguments, so tests need no request or database.

import { COMPANY, ROUTES, pageTitle, type CompanyInfo } from '$lib/content/site';

/** Image of a shared link; with its size the first share already shows the preview. */
export type SeoImage = { src: string; width: number; height: number; alt: string };

/** What the public layout passes to every page for its head (see `SeoHead`). */
export type SeoContext = {
	/** Public origin of the website, e.g. `https://bks-obkladacskeprace.sk`. */
	origin: string;
	/** Hero photo, first gallery photo or the default; `src` is a site path or URL. */
	image: SeoImage;
};

export type PageMeta = {
	title: string;
	description: string;
	canonical: string;
	/** `src` is absolute. */
	image: SeoImage;
};

/** Absolute URL of a site path; uploaded photos are served from `/uploads/…` (ADR 0002). */
export const absoluteUrl = (origin: string, path: string) => new URL(path, origin).href;

/** Title, description, canonical URL and share image of one public page. */
export function pageMeta(
	seo: SeoContext,
	page: { path: string; title: string; description: string }
): PageMeta {
	return {
		title: pageTitle(page.title),
		description: page.description,
		// Without the query: `?strana=N` of the gallery only adds photos to the same wall.
		canonical: absoluteUrl(seo.origin, page.path),
		image: { ...seo.image, src: absoluteUrl(seo.origin, seo.image.src) }
	};
}

/** Public pages listed in `sitemap.xml`: the five main pages and the privacy notice. */
export const SITEMAP_PATHS: string[] = Object.values(ROUTES);

const escapeXml = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function sitemapXml(origin: string, paths: string[] = SITEMAP_PATHS): string {
	const urls = paths
		.map((path) => `\t<url><loc>${escapeXml(absoluteUrl(origin, path))}</loc></url>`)
		.join('\n');
	return (
		'<?xml version="1.0" encoding="UTF-8"?>\n' +
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
		`${urls}\n</urlset>\n`
	);
}

/** `LocalBusiness` structured data from the current company details; empty values are left out. */
export function localBusinessJsonLd(input: {
	origin: string;
	company: CompanyInfo;
	logo: string;
	image: string;
}): Record<string, unknown> {
	const { origin, company } = input;
	const sameAs = [company.facebookUrl, company.instagramUrl].filter((url): url is string => !!url);
	const data: Record<string, unknown> = {
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		name: COMPANY.name,
		url: absoluteUrl(origin, ROUTES.home),
		logo: absoluteUrl(origin, input.logo),
		image: absoluteUrl(origin, input.image),
		telephone: company.phone?.href.replace(/^tel:/, ''),
		email: company.email,
		areaServed: company.serviceArea.trim(),
		// Google requires an address; without the owner's one the city is the best honest value.
		address: {
			'@type': 'PostalAddress',
			...(company.address ? { streetAddress: company.address } : { addressLocality: 'Bratislava' }),
			addressCountry: 'SK'
		},
		sameAs: sameAs.length ? sameAs : undefined
	};
	return Object.fromEntries(
		Object.entries(data).filter(([, value]) => value != null && value !== '')
	);
}

/**
 * JSON for an inline `<script type="application/ld+json">`. `<` is escaped, so text the owner
 * typed (e.g. `</script>`) cannot close the script tag.
 */
export const jsonLdScript = (data: unknown) =>
	`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
