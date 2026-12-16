import { describe, expect, it } from 'vitest';
import { DEFAULT_TEXTS } from '$lib/content/defaults';
import { createTestDb } from '$lib/server/testing/test-db';
import { siteSettings } from '$lib/server/db/schema';
import { getSiteContent } from '$lib/server/content';
import { seedSiteContent } from '$lib/server/content/seed';

describe('seedSiteContent', () => {
	it('fills a fresh database with draft texts the owner only has to adjust', async () => {
		const db = await createTestDb();

		await seedSiteContent(db);
		const content = await getSiteContent(db);

		expect(content.tagline).toBe(DEFAULT_TEXTS.tagline);
		expect(content.facts.map((f) => f.value)).toEqual(['25+', '30–40 %', '0 €', '160×320']);
		expect(content.services).toHaveLength(7);
		expect(content.services[0]).toEqual({
			name: 'Obklady a dlažby',
			description: 'Klasické aj veľkoformátové, rektifikované aj s kalibrovanou hranou.',
			spec: 'do 160×320 cm'
		});
		expect(content.extras).toContain('Dovoz materiálu na stavbu');
		// The default text has its one-letter prepositions bound (non-breaking space).
		expect(content.aboutHtml).toContain('s citom pre detail');
	});

	it('leaves company contacts empty and the service area at its default', async () => {
		const db = await createTestDb();

		await seedSiteContent(db);
		const { company } = await getSiteContent(db);

		expect(company.phone).toBeNull();
		expect(company.email).toBeNull();
		expect(company.serviceArea).toBe(DEFAULT_TEXTS.serviceArea);
	});

	it('does not touch a database that already has content', async () => {
		const db = await createTestDb();
		await seedSiteContent(db);
		await db.update(siteSettings).set({ tagline: 'Upravený slogan' });

		await seedSiteContent(db);
		const content = await getSiteContent(db);

		expect(content.tagline).toBe('Upravený slogan');
		expect(content.services).toHaveLength(7);
		expect(content.facts).toHaveLength(4);
	});
});
