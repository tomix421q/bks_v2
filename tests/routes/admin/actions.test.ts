import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '$lib/server/db/types';
import { createTestDb } from '$lib/server/testing/test-db';
import { addListItem, getAdminContent, getSiteContent } from '$lib/server/content';

// The admin routes use the app database; tests swap it for a fresh in-memory one.
const holder = vi.hoisted(() => ({ db: undefined as unknown as Db }));
vi.mock('$lib/server/db', () => ({
	get db() {
		return holder.db;
	}
}));

const intro = await import('$routes/admin/(protected)/texty/+page.server');
const services = await import('$routes/admin/(protected)/texty/sluzby/+page.server');
const about = await import('$routes/admin/(protected)/texty/o-nas/+page.server');
const company = await import('$routes/admin/(protected)/firma/+page.server');

function event(isAdmin: boolean, fields: Record<string, string>) {
	const body = new FormData();
	for (const [key, value] of Object.entries(fields)) body.set(key, value);
	return {
		locals: { isAdmin },
		request: new Request('https://bks.test/admin', { method: 'POST', body })
	} as never;
}

const FIELDS: Record<string, Record<string, string>> = {
	texts: { tagline: 'Cudzí slogan', introText: '' },
	about: { aboutHtml: '<p>Cudzí text.</p>' },
	addItem: { kind: 'extras', text: 'Cudzia položka' },
	updateItem: { kind: 'extras', id: '1', text: 'Cudzia položka' },
	deleteItem: { kind: 'extras', id: '1' },
	moveItem: { kind: 'extras', id: '1', direction: 'down' },
	company: { phone: '0905 000 000' }
};

beforeEach(async () => {
	holder.db = await createTestDb();
	await addListItem(holder.db, 'extras', { text: 'Dovoz materiálu' });
	await addListItem(holder.db, 'extras', { text: 'Poradenstvo' });
});

describe('admin actions', () => {
	const pages = { texty: intro, 'texty/sluzby': services, 'texty/o-nas': about, firma: company };
	const all = Object.entries(pages).flatMap(([page, module]) =>
		Object.entries(module.actions).map(([name, action]) => ({ page, name, action }))
	);

	it.each(all)('$page/$name answers 404 without a session and changes nothing', async (a) => {
		const before = await getSiteContent(holder.db);

		await expect(a.action(event(false, FIELDS[a.name]))).rejects.toMatchObject({ status: 404 });

		expect(await getSiteContent(holder.db)).toEqual(before);
	});

	it('saves the texts for a logged-in owner', async () => {
		await intro.actions.texts(event(true, { tagline: 'Nový slogan', introText: '' }));

		expect((await getSiteContent(holder.db)).tagline).toBe('Nový slogan');
	});

	it('manages the extra services on the Služby tab', async () => {
		await services.actions.moveItem(event(true, { kind: 'extras', id: '2', direction: 'up' }));

		expect((await getSiteContent(holder.db)).extras).toEqual(['Poradenstvo', 'Dovoz materiálu']);
	});

	it('refuses a list that does not belong to the tab', async () => {
		await expect(
			intro.actions.deleteItem(event(true, { kind: 'extras', id: '1' }))
		).rejects.toMatchObject({ status: 400 });

		expect((await getSiteContent(holder.db)).extras).toHaveLength(2);
	});

	it('saves the cleaned "O nás" text for a logged-in owner', async () => {
		await about.actions.about(
			event(true, { aboutHtml: '<p>Nový <em>text</em>.</p><img src=x onerror=alert(1)>' })
		);

		expect((await getSiteContent(holder.db)).aboutHtml).toBe('<p>Nový <em>text</em>.</p>');
	});

	it('returns the field error and the entered values for an invalid phone', async () => {
		const result = await company.actions.company(event(true, { phone: '123' }));

		expect(result).toMatchObject({
			status: 400,
			data: { errors: { phone: expect.any(String) }, values: { phone: '123' } }
		});
		expect((await getAdminContent(holder.db)).company.phone).toBe('');
	});
});
