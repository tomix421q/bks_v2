import { db } from '$lib/server/db';
import { homePhotos } from '$lib/server/gallery';
import { getStorage } from '$lib/server/storage';
import type { PageServerLoad } from './$types';

// "Ukážka práce": the first photos of the gallery order. Empty gallery hides the section.
export const load: PageServerLoad = async () => ({
	workPreview: await homePhotos(db, getStorage())
});
