import { error } from '@sveltejs/kit';
import { ADMIN_TEXT } from '$lib/content/admin';
import { FORM_KEYS } from '$lib/utils/adminForm';
import { formAnswer } from '$lib/server/admin-form';
import { requireAdmin } from '$lib/server/auth';
import { db } from '$lib/server/db';
import {
	addListItem,
	deleteListItem,
	getAdminContent,
	isListKind,
	moveListItem,
	saveAbout,
	saveTexts,
	updateListItem
} from '$lib/server/content';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	requireAdmin(locals);
	const { texts, aboutHtml, facts, services, extras } = await getAdminContent(db);
	return { texts, aboutHtml, facts, services, extras };
};

const E = ADMIN_TEXT.errors;

async function readListForm(request: Request) {
	const input = Object.fromEntries(await request.formData());
	if (!isListKind(input.kind)) error(400, E.unknownList);
	return { input, kind: input.kind };
}

async function readItemForm(request: Request) {
	const form = await readListForm(request);
	const id = Number(form.input.id);
	if (!Number.isInteger(id) || id <= 0) error(400, E.missingItem);
	return { ...form, id };
}

export const actions: Actions = {
	texts: async ({ locals, request }) => {
		requireAdmin(locals);
		const input = Object.fromEntries(await request.formData());
		return formAnswer(FORM_KEYS.texts, await saveTexts(db, input));
	},
	about: async ({ locals, request }) => {
		requireAdmin(locals);
		const input = Object.fromEntries(await request.formData());
		return formAnswer(FORM_KEYS.about, await saveAbout(db, input));
	},
	addItem: async ({ locals, request }) => {
		requireAdmin(locals);
		const { input, kind } = await readListForm(request);
		return formAnswer(FORM_KEYS.add(kind), await addListItem(db, kind, input));
	},
	updateItem: async ({ locals, request }) => {
		requireAdmin(locals);
		const { input, kind, id } = await readItemForm(request);
		return formAnswer(FORM_KEYS.item(kind, id), await updateListItem(db, kind, id, input));
	},
	deleteItem: async ({ locals, request }) => {
		requireAdmin(locals);
		const { kind, id } = await readItemForm(request);
		await deleteListItem(db, kind, id);
		return { form: FORM_KEYS.list(kind), saved: true };
	},
	moveItem: async ({ locals, request }) => {
		requireAdmin(locals);
		const { input, kind, id } = await readItemForm(request);
		await moveListItem(db, kind, id, input.direction === 'up' ? 'up' : 'down');
		return { form: FORM_KEYS.list(kind), saved: true };
	}
};
