import { describe, expect, it } from 'vitest';
import { createTestDb } from '$lib/server/testing/test-db';
import type { Db } from '$lib/server/db/types';
import {
	addListItem,
	deleteListItem,
	getAdminContent,
	getSiteContent,
	moveListItem,
	updateListItem
} from '$lib/server/content';

describe('ordered lists', () => {
	async function dbWithFacts(...values: string[]) {
		const db = await createTestDb();
		for (const value of values) {
			expect(await addListItem(db, 'facts', { value, label: `popis ${value}` })).toEqual({
				ok: true
			});
		}
		return db;
	}
	const factValues = async (db: Db) => (await getSiteContent(db)).facts.map((f) => f.value);
	const factId = async (db: Db, value: string) =>
		(await getAdminContent(db)).facts.find((f) => f.value === value)!.id;

	it('adds items to the end of the list', async () => {
		const db = await dbWithFacts('25+', '0 €', '30 %');

		expect(await factValues(db)).toEqual(['25+', '0 €', '30 %']);
	});

	it('moves an item up and down by one place', async () => {
		const db = await dbWithFacts('A', 'B', 'C');

		await moveListItem(db, 'facts', await factId(db, 'C'), 'up');
		expect(await factValues(db)).toEqual(['A', 'C', 'B']);

		await moveListItem(db, 'facts', await factId(db, 'A'), 'down');
		expect(await factValues(db)).toEqual(['C', 'A', 'B']);
	});

	it('keeps the order when the first item moves up or the last moves down', async () => {
		const db = await dbWithFacts('A', 'B');

		await moveListItem(db, 'facts', await factId(db, 'A'), 'up');
		await moveListItem(db, 'facts', await factId(db, 'B'), 'down');

		expect(await factValues(db)).toEqual(['A', 'B']);
	});

	it('deletes an item and keeps the rest in order', async () => {
		const db = await dbWithFacts('A', 'B', 'C');

		await deleteListItem(db, 'facts', await factId(db, 'B'));

		expect(await factValues(db)).toEqual(['A', 'C']);
	});

	it('updates an item in place', async () => {
		const db = await dbWithFacts('A', 'B');

		const result = await updateListItem(db, 'facts', await factId(db, 'A'), {
			value: '25+',
			label: 'rokov praxe'
		});

		expect(result).toEqual({ ok: true });
		expect((await getSiteContent(db)).facts).toEqual([
			{ value: '25+', label: 'rokov praxe' },
			{ value: 'B', label: 'popis B' }
		]);
	});

	it('rejects an item with missing required fields and keeps the input', async () => {
		const db = await createTestDb();

		const result = await addListItem(db, 'services', { name: 'Obklady', description: ' ' });

		expect(result).toEqual({
			ok: false,
			errors: { description: 'Vyplňte toto pole.' },
			values: { name: 'Obklady', description: '', spec: '' }
		});
		expect((await getSiteContent(db)).services).toEqual([]);
	});

	it('manages services and extra services the same way', async () => {
		const db = await createTestDb();
		await addListItem(db, 'services', { name: 'Obklady', description: 'Veľkoformát.', spec: '' });
		await addListItem(db, 'services', { name: 'Sanita', description: 'Závesné WC.', spec: '' });
		await addListItem(db, 'extras', { text: 'Dovoz materiálu' });
		await addListItem(db, 'extras', { text: 'Poradenstvo' });
		const admin = await getAdminContent(db);

		await moveListItem(db, 'services', admin.services[1].id, 'up');
		await deleteListItem(db, 'extras', admin.extras[0].id);

		const content = await getSiteContent(db);
		expect(content.services.map((s) => s.name)).toEqual(['Sanita', 'Obklady']);
		expect(content.extras).toEqual(['Poradenstvo']);
	});
});
