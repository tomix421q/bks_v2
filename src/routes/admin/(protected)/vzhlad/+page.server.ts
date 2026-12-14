import { fail } from '@sveltejs/kit';
import { ADMIN_APPEARANCE_PAGE } from '$lib/content/admin';
import { FORM_KEYS } from '$lib/utils/adminForm';
import { requireAdmin } from '$lib/server/auth';
import { formAnswer } from '$lib/server/admin-form';
import { db } from '$lib/server/db';
import { getAppearance, saveAboutPhoto, saveHero, saveLogo } from '$lib/server/content';
import { getStorage } from '$lib/server/storage';
import type { PageServerLoad, RequestEvent } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	requireAdmin(locals);
	return { appearance: await getAppearance(db, getStorage()) };
};

type Save = typeof saveLogo;

/** One upload action: guard, take the file from the form, hand its bytes to the content module. */
const upload =
	(form: string, save: Save) =>
	async ({ locals, request }: RequestEvent) => {
		requireAdmin(locals);
		const file = (await request.formData()).get('file');
		if (!(file instanceof File) || file.size === 0) {
			return fail(400, { form, errors: { file: ADMIN_APPEARANCE_PAGE.missingFile }, values: {} });
		}
		return formAnswer(form, await save(db, getStorage(), new Uint8Array(await file.arrayBuffer())));
	};

export const actions = {
	logo: upload(FORM_KEYS.logo, saveLogo),
	hero: upload(FORM_KEYS.hero, saveHero),
	aboutPhoto1: upload(FORM_KEYS.aboutPhoto(0), saveAboutPhoto(0)),
	aboutPhoto2: upload(FORM_KEYS.aboutPhoto(1), saveAboutPhoto(1))
};
