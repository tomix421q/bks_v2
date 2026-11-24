import { asc, eq } from 'drizzle-orm';
import { DEFAULT_TEXTS } from '$lib/content/defaults';
import type { CompanyInfo, SiteContent } from '$lib/content/site';
import type { Db } from '$lib/server/db/types';
import { extraService, fact, service, siteSettings } from '$lib/server/db/schema';

export const SETTINGS_ID = 1;

const orDefault = (value: string | undefined, fallback: string) => value?.trim() || fallback;
const orNull = (value: string | undefined) => value?.trim() || null;
// A phone without any digit (e.g. "—") cannot be dialled, so it is treated as missing.
function toPhone(value: string | undefined): CompanyInfo['phone'] {
	const display = value?.trim();
	const dialable = display?.replace(/[^\d+]/g, '');
	return display && /\d/.test(dialable ?? '') ? { display, href: `tel:${dialable}` } : null;
}

/** Everything the public pages show from the DB, read once per request. */
export async function getSiteContent(db: Db): Promise<SiteContent> {
	const [settings, facts, services, extras] = await Promise.all([
		db.select().from(siteSettings).where(eq(siteSettings.id, SETTINGS_ID)).get(),
		db.select().from(fact).orderBy(asc(fact.order), asc(fact.id)),
		db.select().from(service).orderBy(asc(service.order), asc(service.id)),
		db.select().from(extraService).orderBy(asc(extraService.order), asc(extraService.id))
	]);

	return {
		tagline: orDefault(settings?.tagline, DEFAULT_TEXTS.tagline),
		introText: orDefault(settings?.introText, DEFAULT_TEXTS.introText),
		aboutHtml: orDefault(settings?.aboutHtml, DEFAULT_TEXTS.aboutHtml),
		company: {
			phone: toPhone(settings?.phone),
			email: orNull(settings?.email),
			serviceArea: orDefault(settings?.serviceArea, DEFAULT_TEXTS.serviceArea),
			facebookUrl: orNull(settings?.facebookUrl),
			instagramUrl: orNull(settings?.instagramUrl)
		},
		facts: facts.map(({ value, label }) => ({ value, label })),
		services: services.map(({ name, description, spec }) => ({ name, description, spec })),
		extras: extras.map((e) => e.text)
	};
}
