import { fail } from '@sveltejs/kit';
import type { SaveResult } from '$lib/server/content';

/** A database id from a form field; `null` when it is missing or not a whole number >= 1. */
export function parseId(value: FormDataEntryValue | null): number | null {
	const id = Number(value);
	return Number.isInteger(id) && id >= 1 ? id : null;
}

/**
 * Turns a save result into the action answer the admin page expects (`AdminFormAnswer`):
 * `form` names the form on the page, a failure carries the field errors and entered values.
 */
export function formAnswer(form: string, result: SaveResult) {
	if (result.ok) return { form, saved: true };
	return fail(400, { form, errors: result.errors, values: result.values });
}
