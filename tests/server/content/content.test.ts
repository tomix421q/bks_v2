import { describe, expect, it } from 'vitest';
import { DEFAULT_TEXTS } from '$lib/content/defaults';
import { createTestDb } from '$lib/server/testing/test-db';
import { extraService, fact, service, siteSettings } from '$lib/server/db/schema';
import { getSiteContent } from '$lib/server/content';

describe('getSiteContent', () => {
	it('falls back to the default texts when nothing has been filled in yet', async () => {
		const db = await createTestDb();

		const content = await getSiteContent(db);

		expect(content.tagline).toBe(DEFAULT_TEXTS.tagline);
		expect(content.introText).toMatch(/^Kúpeľne, WC a celé byty v Bratislave a okolí\./);
		expect(content.aboutHtml).toContain('<p>');
		expect(content.company.serviceArea).toBe(DEFAULT_TEXTS.serviceArea);
		expect(content.facts).toEqual([]);
		expect(content.services).toEqual([]);
		expect(content.extras).toEqual([]);
	});

	it('hides company contacts that are not filled in', async () => {
		const db = await createTestDb();
		await db.insert(siteSettings).values({ id: 1, tagline: '   ', phone: ' — ' });

		const content = await getSiteContent(db);

		expect(content.tagline).toBe(DEFAULT_TEXTS.tagline);
		expect(content.company).toEqual({
			phone: null,
			email: null,
			serviceArea: DEFAULT_TEXTS.serviceArea,
			address: null,
			facebookUrl: null,
			instagramUrl: null
		});
	});

	it('returns the filled-in company data with a dialable phone link', async () => {
		const db = await createTestDb();
		await db.insert(siteSettings).values({
			id: 1,
			tagline: 'Vlastný slogan',
			phone: '+421 905 123 456',
			email: 'majster@example.sk',
			serviceArea: 'Bratislava, Senec, Pezinok',
			address: 'Hlavná 1, 811 01 Bratislava',
			facebookUrl: 'https://www.facebook.com/bks',
			instagramUrl: 'https://www.instagram.com/bks'
		});

		const content = await getSiteContent(db);

		expect(content.tagline).toBe('Vlastný slogan');
		expect(content.company).toEqual({
			phone: { display: '+421 905 123 456', href: 'tel:+421905123456' },
			email: 'majster@example.sk',
			serviceArea: 'Bratislava, Senec, Pezinok',
			address: 'Hlavná 1, 811 01 Bratislava',
			facebookUrl: 'https://www.facebook.com/bks',
			instagramUrl: 'https://www.instagram.com/bks'
		});
	});

	it('returns facts, services and extra services in their set order', async () => {
		const db = await createTestDb();
		await db.insert(fact).values([
			{ value: '2', label: 'druhý', order: 1 },
			{ value: '1', label: 'prvý', order: 0 }
		]);
		await db.insert(service).values([
			{ name: 'Krby', description: 'Obklad krbu.', order: 2 },
			{ name: 'Obklady', description: 'Veľkoformát.', spec: 'do 160×320 cm', order: 0 },
			{ name: 'Sanita', description: 'Závesné WC.', order: 1 }
		]);
		await db.insert(extraService).values([
			{ text: 'Poradenstvo', order: 5 },
			{ text: 'Dovoz materiálu', order: 3 }
		]);

		const content = await getSiteContent(db);

		expect(content.facts).toEqual([
			{ value: '1', label: 'prvý' },
			{ value: '2', label: 'druhý' }
		]);
		expect(content.services).toEqual([
			{ name: 'Obklady', description: 'Veľkoformát.', spec: 'do 160×320 cm' },
			{ name: 'Sanita', description: 'Závesné WC.', spec: '' },
			{ name: 'Krby', description: 'Obklad krbu.', spec: '' }
		]);
		expect(content.extras).toEqual(['Dovoz materiálu', 'Poradenstvo']);
	});
});
