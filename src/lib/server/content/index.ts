import { asc, eq } from 'drizzle-orm';
import { DEFAULT_TEXTS } from '$lib/content/defaults';
import type { CompanyInfo, Fact, Service, SiteContent } from '$lib/content/site';
import type { Db } from '$lib/server/db/types';
import { extraService, fact, service, siteSettings } from '$lib/server/db/schema';
import { SETTINGS_ID } from './settings';

export { SETTINGS_ID } from './settings';
export * from './write';
export * from './lists';
export * from './images';

const orDefault = (value: string | undefined, fallback: string) => value?.trim() || fallback;
const orNull = (value: string | undefined) => value?.trim() || null;
// A phone without any digit (e.g. "—") cannot be dialled, so it is treated as missing.
function toPhone(value: string | undefined): CompanyInfo['phone'] {
	const display = value?.trim();
	const dialable = display?.replace(/[^\d+]/g, '');
	return display && /\d/.test(dialable ?? '') ? { display, href: `tel:${dialable}` } : null;
}

/** Stored values exactly as the owner entered them, for the admin forms (no defaults). */
export type AdminContent = {
	texts: { tagline: string; introText: string };
	aboutHtml: string;
	company: {
		phone: string;
		email: string;
		inquiryEmail: string;
		companyId: string;
		address: string;
		serviceArea: string;
		facebookUrl: string;
		instagramUrl: string;
	};
	facts: (Fact & { id: number })[];
	services: (Service & { id: number })[];
	extras: { id: number; text: string }[];
};

// The settings row and the three lists in their display order. Ties in `order` fall back to `id`.
const readAll = (db: Db) =>
	Promise.all([
		db.select().from(siteSettings).where(eq(siteSettings.id, SETTINGS_ID)).get(),
		db.select().from(fact).orderBy(asc(fact.order), asc(fact.id)),
		db.select().from(service).orderBy(asc(service.order), asc(service.id)),
		db.select().from(extraService).orderBy(asc(extraService.order), asc(extraService.id))
	]);

export async function getAdminContent(db: Db): Promise<AdminContent> {
	const [s, facts, services, extras] = await readAll(db);

	return {
		texts: { tagline: s?.tagline ?? '', introText: s?.introText ?? '' },
		aboutHtml: s?.aboutHtml ?? '',
		company: {
			phone: s?.phone ?? '',
			email: s?.email ?? '',
			inquiryEmail: s?.inquiryEmail ?? '',
			companyId: s?.companyId ?? '',
			address: s?.address ?? '',
			serviceArea: s?.serviceArea ?? '',
			facebookUrl: s?.facebookUrl ?? '',
			instagramUrl: s?.instagramUrl ?? ''
		},
		facts: facts.map(({ id, value, label }) => ({ id, value, label })),
		services: services.map(({ id, name, description, spec }) => ({ id, name, description, spec })),
		extras: extras.map(({ id, text }) => ({ id, text }))
	};
}

/** Everything the public pages show from the DB, read once per request. */
export async function getSiteContent(db: Db): Promise<SiteContent> {
	const [settings, facts, services, extras] = await readAll(db);

	return {
		tagline: orDefault(settings?.tagline, DEFAULT_TEXTS.tagline),
		introText: orDefault(settings?.introText, DEFAULT_TEXTS.introText),
		aboutHtml: orDefault(settings?.aboutHtml, DEFAULT_TEXTS.aboutHtml),
		company: {
			phone: toPhone(settings?.phone),
			email: orNull(settings?.email),
			serviceArea: orDefault(settings?.serviceArea, DEFAULT_TEXTS.serviceArea),
			address: orNull(settings?.address),
			facebookUrl: orNull(settings?.facebookUrl),
			instagramUrl: orNull(settings?.instagramUrl)
		},
		facts: facts.map(({ value, label }) => ({ value, label })),
		services: services.map(({ name, description, spec }) => ({ name, description, spec })),
		extras: extras.map((e) => e.text)
	};
}
