import { ADMIN_TEXT } from '$lib/content/admin';

const E = ADMIN_TEXT.errors;

export type FieldFormat = 'email' | 'phone' | 'companyId' | 'facebook' | 'instagram';

export type FieldRule = {
	max: number;
	required?: boolean;
	/** Checked only when the field is filled in. */
	format?: FieldFormat;
};

export type Validation<K extends string> =
	| { ok: true; data: Record<K, string> }
	| { ok: false; errors: Partial<Record<K, string>>; values: Record<K, string> };

// Slovak numbers: +421, 00421 or 0 followed by 9 digits (e.g. "+421 905 123 456", "0905 123 456",
// "02 1234 5678"). Spaces, slashes and dashes people type as separators are ignored.
const PHONE = /^(\+421|00421|0)\d{9}$/;
const PHONE_SEPARATORS = /[\s/-]/g;
// Pragmatic check: one @, no spaces, a dot in the domain. Delivery is what really proves it.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COMPANY_ID = /^\d{8}$/;
const SOCIAL_HOSTS: Record<'facebook' | 'instagram', RegExp> = {
	facebook: /^((www|m)\.)?facebook\.com$/,
	instagram: /^(www\.)?instagram\.com$/
};

function socialUrl(value: string, network: 'facebook' | 'instagram'): boolean {
	try {
		const url = new URL(value);
		return url.protocol === 'https:' && SOCIAL_HOSTS[network].test(url.hostname);
	} catch {
		return false;
	}
}

/** Stored form of a valid value: spaces are dropped where they carry no meaning. */
function normalize(value: string, format: FieldFormat | undefined): string {
	if (format === 'companyId') return value.replace(/\s/g, '');
	if (format === 'phone') return value.replace(/\s+/g, ' ');
	return value;
}

function check(value: string, rule: FieldRule): string | undefined {
	if (!value) return rule.required ? E.required : undefined;
	if (value.length > rule.max) return E.tooLong(rule.max);
	switch (rule.format) {
		case 'email':
			return EMAIL.test(value) ? undefined : E.email;
		case 'phone':
			return PHONE.test(value.replace(PHONE_SEPARATORS, '')) ? undefined : E.phone;
		case 'companyId':
			return COMPANY_ID.test(value.replace(/\s/g, '')) ? undefined : E.companyId;
		case 'facebook':
		case 'instagram':
			return socialUrl(value, rule.format) ? undefined : E.social[rule.format];
	}
}

/**
 * Validates form input against field rules. Values are trimmed; on failure the trimmed input is
 * returned so the form can be shown again filled in.
 */
export function validate<K extends string>(
	rules: Record<K, FieldRule>,
	input: Record<string, unknown>
): Validation<K> {
	const values = {} as Record<K, string>;
	const errors: Partial<Record<K, string>> = {};

	for (const key of Object.keys(rules) as K[]) {
		const raw = input[key];
		const value = typeof raw === 'string' ? raw.trim() : '';
		values[key] = value;
		const message = check(value, rules[key]);
		if (message) errors[key] = message;
	}

	if (Object.keys(errors).length) return { ok: false, errors, values };

	const data = {} as Record<K, string>;
	for (const key of Object.keys(rules) as K[])
		data[key] = normalize(values[key], rules[key].format);
	return { ok: true, data };
}
