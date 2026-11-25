import { error, type RequestEvent } from '@sveltejs/kit';
import { ADMIN_TEXT, type AdminListKind } from '$lib/content/admin';
import { FORM_KEYS } from '$lib/utils/adminForm';
import { formAnswer } from '$lib/server/admin-form';
import { requireAdmin } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { addListItem, deleteListItem, moveListItem, updateListItem } from '$lib/server/content';

const E = ADMIN_TEXT.errors;

/**
 * Form actions for the ordered lists shown on one admin tab (add, update, delete, move).
 * Only the listed kinds are accepted, so a tab never changes a list it does not show.
 */
export function listActions(kinds: AdminListKind[]) {
	async function readListForm(request: Request) {
		const input = Object.fromEntries(await request.formData());
		const kind = kinds.find((k) => k === input.kind);
		if (!kind) error(400, E.unknownList);
		return { input, kind };
	}

	async function readItemForm(request: Request) {
		const form = await readListForm(request);
		const id = Number(form.input.id);
		if (!Number.isInteger(id) || id <= 0) error(400, E.missingItem);
		return { ...form, id };
	}

	return {
		addItem: async ({ locals, request }: RequestEvent) => {
			requireAdmin(locals);
			const { input, kind } = await readListForm(request);
			return formAnswer(FORM_KEYS.add(kind), await addListItem(db, kind, input));
		},
		updateItem: async ({ locals, request }: RequestEvent) => {
			requireAdmin(locals);
			const { input, kind, id } = await readItemForm(request);
			return formAnswer(FORM_KEYS.item(kind, id), await updateListItem(db, kind, id, input));
		},
		deleteItem: async ({ locals, request }: RequestEvent) => {
			requireAdmin(locals);
			const { kind, id } = await readItemForm(request);
			await deleteListItem(db, kind, id);
			return { form: FORM_KEYS.list(kind), saved: true };
		},
		moveItem: async ({ locals, request }: RequestEvent) => {
			requireAdmin(locals);
			const { input, kind, id } = await readItemForm(request);
			await moveListItem(db, kind, id, input.direction === 'up' ? 'up' : 'down');
			return { form: FORM_KEYS.list(kind), saved: true };
		}
	};
}
