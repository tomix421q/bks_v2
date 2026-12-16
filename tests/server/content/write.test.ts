import { describe, expect, it } from 'vitest';
import { createTestDb } from '$lib/server/testing/test-db';
import {
	getAdminContent,
	getSiteContent,
	saveAbout,
	saveCompany,
	saveTexts
} from '$lib/server/content';

describe('saveTexts', () => {
	it('stores the tagline and intro text so the public pages show them', async () => {
		const db = await createTestDb();

		const result = await saveTexts(db, { tagline: '  Nový slogan ', introText: 'Nový úvod.' });

		expect(result).toEqual({ ok: true });
		const content = await getSiteContent(db);
		expect(content.tagline).toBe('Nový slogan');
		expect(content.introText).toBe('Nový úvod.');
	});

	it('rejects a too long tagline with a field error, keeps the input and stores nothing', async () => {
		const db = await createTestDb();
		const tagline = 'a'.repeat(121);

		const result = await saveTexts(db, { tagline, introText: 'Úvod.' });

		expect(result).toEqual({
			ok: false,
			errors: { tagline: 'Najviac 120 znakov.' },
			values: { tagline, introText: 'Úvod.' }
		});
		expect((await getSiteContent(db)).introText).not.toBe('Úvod.');
	});
});

describe('saveAbout', () => {
	it('stores the cleaned "O nás" text for the public page', async () => {
		const db = await createTestDb();

		const result = await saveAbout(db, {
			aboutHtml: '<p onclick="x()">Robíme <strong>poctivo</strong>.</p><script>alert(1)</script>'
		});

		expect(result).toEqual({ ok: true });
		expect((await getSiteContent(db)).aboutHtml).toBe('<p>Robíme <strong>poctivo</strong>.</p>');
	});

	it('keeps a one-letter preposition on the line of its word', async () => {
		const db = await createTestDb();

		await saveAbout(db, { aboutHtml: '<p>Poradíme s výberom.</p>' });

		expect((await getSiteContent(db)).aboutHtml).toBe('<p>Poradíme s výberom.</p>');
	});

	it.each(['', '<p></p>', '<p> <br></p>', '<script>alert(1)</script>'])(
		'falls back to the default text when the editor sends %j',
		async (aboutHtml) => {
			const db = await createTestDb();
			await saveAbout(db, { aboutHtml: '<p>Starý text.</p>' });

			expect(await saveAbout(db, { aboutHtml })).toEqual({ ok: true });

			expect((await getSiteContent(db)).aboutHtml).toContain('<p>');
			expect((await getSiteContent(db)).aboutHtml).not.toContain('Starý text.');
			expect((await getAdminContent(db)).aboutHtml).toBe('');
		}
	);

	it('rejects a text over the length limit and keeps it in the form', async () => {
		const db = await createTestDb();
		const aboutHtml = `<p>${'a'.repeat(10_001)}</p>`;

		const result = await saveAbout(db, { aboutHtml });

		expect(result).toEqual({
			ok: false,
			errors: { aboutHtml: 'Najviac 10000 znakov.' },
			values: { aboutHtml }
		});
	});
});

const COMPANY = {
	phone: '+421 905 123 456',
	email: 'info@bks.sk',
	inquiryEmail: 'dopyty@bks.sk',
	companyId: '12 345 678',
	address: 'Hlavná 1, 900 01 Senec',
	serviceArea: 'Bratislava, Senec, Pezinok',
	facebookUrl: 'https://www.facebook.com/bks',
	instagramUrl: 'https://www.instagram.com/bks'
};

describe('saveCompany', () => {
	it('stores the company data, the inquiry address separately from the public e-mail', async () => {
		const db = await createTestDb();

		expect(await saveCompany(db, COMPANY)).toEqual({ ok: true });

		const admin = await getAdminContent(db);
		expect(admin.company).toEqual({ ...COMPANY, companyId: '12345678' });
		expect((await getSiteContent(db)).company).toEqual({
			phone: { display: '+421 905 123 456', href: 'tel:+421905123456' },
			email: 'info@bks.sk',
			serviceArea: 'Bratislava, Senec, Pezinok',
			address: 'Hlavná 1, 900 01 Senec',
			facebookUrl: 'https://www.facebook.com/bks',
			instagramUrl: 'https://www.instagram.com/bks'
		});
	});

	it('accepts empty optional fields', async () => {
		const db = await createTestDb();
		const empty = Object.fromEntries(Object.keys(COMPANY).map((k) => [k, '']));

		expect(await saveCompany(db, empty)).toEqual({ ok: true });
	});

	it('returns an error for each invalid field together with the entered values', async () => {
		const db = await createTestDb();
		const input = {
			...COMPANY,
			phone: '905 12',
			email: 'info@bks',
			inquiryEmail: 'dopyty bks.sk',
			companyId: '1234',
			facebookUrl: 'http://www.facebook.com/bks',
			instagramUrl: 'https://evil.example/instagram.com'
		};

		const result = await saveCompany(db, input);

		expect(result.ok).toBe(false);
		if (result.ok) return;
		expect(Object.keys(result.errors).sort()).toEqual(
			['companyId', 'email', 'facebookUrl', 'inquiryEmail', 'instagramUrl', 'phone'].sort()
		);
		expect(result.errors.phone).toMatch(/\+421/);
		expect(result.values).toEqual(input);
		expect((await getAdminContent(db)).company.phone).toBe('');
	});

	it.each(['0905 123 456', '+421905123456', '02 1234 5678', '00421 905 123 456', '0905/123-456'])(
		'accepts the phone %s',
		async (phone) => {
			const db = await createTestDb();

			expect(await saveCompany(db, { ...COMPANY, phone })).toEqual({ ok: true });
		}
	);
});
