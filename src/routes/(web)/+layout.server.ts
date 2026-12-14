import { env } from '$env/dynamic/private';
import { db } from '$lib/server/db';
import { getAppearance, getSiteContent } from '$lib/server/content';
import { listPhotos } from '$lib/server/gallery';
import { GALLERY_PRESET, HERO_PRESET } from '$lib/server/images/presets';
import { largestVariantSize } from '$lib/server/images/store';
import { getStorage } from '$lib/server/storage';
import { DEFAULT_LOGO_SRC, DEFAULT_SHARE_IMAGE, UI_TEXT } from '$lib/content/site';
import { localBusinessJsonLd, type SeoContext, type SeoImage } from '$lib/utils/seo';
import type { LayoutServerLoad } from './$types';

/** Umami script, only when both variables are set (see `.env.example`). */
function analytics() {
	const src = env.UMAMI_SCRIPT_URL?.trim();
	const websiteId = env.UMAMI_WEBSITE_ID?.trim();
	return src && websiteId ? { src, websiteId } : null;
}

// One read of the owner-editable content per request; pages, header and footer share it.
// `isAdmin` only switches the AdminCorner, admin data itself is guarded on the server.
export const load: LayoutServerLoad = async ({ locals, url }) => {
	const storage = getStorage();
	const [content, appearance] = await Promise.all([
		getSiteContent(db),
		// Uploaded logo and hero photo; `null` means the defaults from `static/`.
		getAppearance(db, storage)
	]);

	// Share image: the hero photo, else the first gallery photo, else the default photo.
	const hero = appearance.hero;
	const first = hero ? undefined : (await listPhotos(db, storage, 1, 1)).photos[0];
	// The size is that of the served variant, not of the original upload.
	const image: SeoImage = hero
		? {
				src: hero.src,
				...largestVariantSize(HERO_PRESET, hero.width, hero.height),
				alt: UI_TEXT.hero.uploadedAlt
			}
		: first
			? {
					src: first.src,
					...largestVariantSize(GALLERY_PRESET, first.width, first.height),
					alt: first.alt
				}
			: DEFAULT_SHARE_IMAGE;
	// `url.origin` is the public address: adapter-node takes it from ORIGIN behind the proxy.
	const seo: SeoContext = { origin: url.origin, image };

	return {
		content,
		appearance,
		isAdmin: locals.isAdmin,
		seo,
		localBusiness: localBusinessJsonLd({
			origin: url.origin,
			company: content.company,
			logo: appearance.logo?.src ?? DEFAULT_LOGO_SRC,
			image: image.src
		}),
		analytics: analytics()
	};
};
