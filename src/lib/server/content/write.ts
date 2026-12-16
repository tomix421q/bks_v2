import type { Db } from '$lib/server/db/types';
import { siteSettings } from '$lib/server/db/schema';
import { bindPrepositionsHtml } from '$lib/utils/prepositions';
import { sanitizeAboutHtml } from './sanitize';
import { SETTINGS_ID } from './settings';
import { validate, type FieldRule } from './validate';

/** Result of an admin save. On failure `errors` are per field and `values` refill the form. */
export type SaveResult<K extends string = string> =
	{ ok: true } | { ok: false; errors: Partial<Record<K, string>>; values: Record<K, string> };

type FormInput = Record<string, unknown>;
type SettingsPatch = Partial<Omit<typeof siteSettings.$inferInsert, 'id'>>;

async function saveSettings(db: Db, patch: SettingsPatch): Promise<void> {
	await db
		.insert(siteSettings)
		.values({ id: SETTINGS_ID, ...patch })
		.onConflictDoUpdate({ target: siteSettings.id, set: patch });
}

export const TEXT_RULES = {
	tagline: { max: 120 },
	introText: { max: 600 }
} satisfies Record<string, FieldRule>;

type SettingsField = keyof SettingsPatch & string;

/** A save function for one admin section stored in the settings row. */
function settingsSection<K extends SettingsField>(rules: Record<K, FieldRule>) {
	return async (db: Db, input: FormInput): Promise<SaveResult<K>> => {
		const result = validate(rules, input);
		if (!result.ok) return result;
		await saveSettings(db, result.data as SettingsPatch);
		return { ok: true };
	};
}

/** Tagline and intro text of the home page. Empty values fall back to the default texts. */
export const saveTexts = settingsSection(TEXT_RULES);

export const ABOUT_RULES = {
	aboutHtml: { max: 10_000 }
} satisfies Record<string, FieldRule>;

// The editor sends "<p></p>" for an empty text; without any visible text it counts as empty.
const hasText = (html: string) =>
	html
		.replace(/<[^>]*>/g, '')
		.replace(/&nbsp;/g, ' ')
		.trim() !== '';

/** The "O nás" text from the editor, cleaned on the server. Empty falls back to the default. */
export async function saveAbout(
	db: Db,
	input: FormInput
): Promise<SaveResult<keyof typeof ABOUT_RULES>> {
	const result = validate(ABOUT_RULES, input);
	if (!result.ok) return result;
	// Cleaned first, then the one-letter prepositions are glued to their word (Slovak typesetting).
	const clean = bindPrepositionsHtml(sanitizeAboutHtml(result.data.aboutHtml));
	await saveSettings(db, { aboutHtml: hasText(clean) ? clean : '' });
	return { ok: true };
}

export const COMPANY_RULES = {
	phone: { max: 30, format: 'phone' },
	email: { max: 254, format: 'email' },
	inquiryEmail: { max: 254, format: 'email' },
	companyId: { max: 12, format: 'companyId' },
	address: { max: 200 },
	serviceArea: { max: 200 },
	facebookUrl: { max: 300, format: 'facebook' },
	instagramUrl: { max: 300, format: 'instagram' }
} satisfies Record<string, FieldRule>;

/** Firemné údaje. All fields are optional, filled-in ones must have a valid format. */
export const saveCompany = settingsSection(COMPANY_RULES);
