import { eq } from 'drizzle-orm';
import { DEFAULT_TEXTS } from '$lib/content/defaults';
import type { Db } from '$lib/server/db/types';
import { extraService, fact, service, siteSettings } from '$lib/server/db/schema';
import { SETTINGS_ID } from './index';

// Draft content from the old website. The owner edits it in the admin (ticket 04).
const FACTS = [
	{ value: '25+', label: 'rokov skúseností s obkladom a dlažbou' },
	{ value: '30–40 %', label: 'zľava na materiál u našich dodávateľov' },
	{ value: '0 €', label: 'kompletná cenová ponuka' },
	{ value: '160×320', label: 'cm, najväčší formát, ktorý položíme' }
];

const SERVICES = [
	{
		name: 'Obklady a dlažby',
		description: 'Klasické aj veľkoformátové, rektifikované aj s kalibrovanou hranou.',
		spec: 'do 160×320 cm'
	},
	{
		name: 'Rekonštrukcie bytov a domov',
		description: 'Kúpeľňa, WC aj kuchyňa od búrania po odovzdanie.',
		spec: 'na kľúč'
	},
	{
		name: 'Jolly hrany',
		description: 'Rohy obkladu rezané pod uhlom namiesto plastových líšt.',
		spec: '45°'
	},
	{
		name: 'Exteriérové dlažby na terče',
		description: 'Terasy a balkóny bez lepidla, s odtokom vody pod dlažbou.',
		spec: 'dlažba 2 cm'
	},
	{
		name: 'Montáž sanity',
		description: 'Závesné WC, sprchové žľaby, batérie a umývadlá.',
		spec: 'vrátane osadenia'
	},
	{
		name: 'Murárske práce a sadrokartóny',
		description: 'Predsteny, niky do sprchy, vyrovnanie podkladu a maľovanie.',
		spec: 'príprava podkladu'
	},
	{
		name: 'Obklady krbov',
		description: 'Obklad krbu a jeho okolia veľkoformátom alebo kameňom. Krb vieme aj postaviť.',
		spec: 'veľkoformát, kameň'
	}
];

const EXTRAS = [
	'Dovoz materiálu na stavbu',
	'Materiál so zľavou 30–40 %',
	'Poradenstvo pri výbere obkladu a dlažby',
	'Vodoinštalatéra, elektrikára a ďalších remeselníkov'
];

/**
 * Fills an empty database with draft texts on the first start. Does nothing once the settings
 * row exists, so it never overwrites what the owner has changed. Company contacts stay empty
 * until the owner fills them in.
 */
export async function seedSiteContent(db: Db): Promise<void> {
	const existing = await db
		.select({ id: siteSettings.id })
		.from(siteSettings)
		.where(eq(siteSettings.id, SETTINGS_ID))
		.get();
	if (existing) return;

	await db.batch([
		db.insert(siteSettings).values({
			id: SETTINGS_ID,
			tagline: DEFAULT_TEXTS.tagline,
			introText: DEFAULT_TEXTS.introText,
			aboutHtml: DEFAULT_TEXTS.aboutHtml,
			serviceArea: DEFAULT_TEXTS.serviceArea
		}),
		db.insert(fact).values(FACTS.map((f, order) => ({ ...f, order }))),
		db.insert(service).values(SERVICES.map((s, order) => ({ ...s, order }))),
		db.insert(extraService).values(EXTRAS.map((text, order) => ({ text, order })))
	]);
}
