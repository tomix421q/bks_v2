import { db } from '$lib/server/db';
import { homePhotos } from '$lib/server/gallery';
import { getStorage } from '$lib/server/storage';
import type { PageServerLoad } from './$types';

// The two photos beside the text come from the gallery (the owner's own work); an empty gallery
// keeps the placeholders.
export const load: PageServerLoad = async () => ({
	photos: await homePhotos(db, getStorage())
});
