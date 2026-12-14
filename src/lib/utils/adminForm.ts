import type { AdminListKind } from '$lib/content/admin';

/** Names of the forms on the admin pages, shared by the actions and the pages. */
export const FORM_KEYS = {
	texts: 'texts',
	about: 'about',
	company: 'company',
	logo: 'logo',
	hero: 'hero',
	/** The two photos of the "O nás" page. */
	aboutPhoto: (slot: 0 | 1) => `aboutPhoto${slot + 1}`,
	/** Caption form of one gallery photo. */
	photo: (id: number) => `photo:${id}`,
	add: (kind: AdminListKind) => `${kind}:new`,
	item: (kind: AdminListKind, id: number) => `${kind}:${id}`,
	/** Move and delete: they change the whole list, not one form. */
	list: (kind: AdminListKind) => `${kind}:list`
};

/**
 * What an admin action answers. `form` names the form on the page it belongs to (an admin page
 * has many forms: one per list item), so only that form shows the errors and refilled values.
 */
export type AdminFormAnswer = {
	form: string;
	saved?: boolean;
	errors?: Record<string, string | undefined>;
	values?: Record<string, string>;
};

/** Errors and the values to show in the form `key`, falling back to the stored ones. */
export function formState<T extends Record<string, string>>(
	answer: AdminFormAnswer | null | undefined,
	key: string,
	stored: T
): { errors: Partial<Record<keyof T, string>>; values: T } {
	if (answer?.form !== key || !answer.errors) return { errors: {}, values: stored };
	return {
		errors: answer.errors as Partial<Record<keyof T, string>>,
		values: { ...stored, ...answer.values }
	};
}
