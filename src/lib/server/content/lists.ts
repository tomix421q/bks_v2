import { asc, desc, eq, gt, inArray, lt, max, sql } from 'drizzle-orm';
import type { AdminListKind } from '$lib/content/admin';
import type { Db } from '$lib/server/db/types';
import { extraService, fact, service } from '$lib/server/db/schema';
import { validate, type FieldRule } from './validate';
import type { SaveResult } from './write';

/** The three ordered lists the owner manages: Fakty, Služby, Doplnkové služby. */
export const LIST_RULES = {
	facts: {
		value: { max: 12, required: true },
		label: { max: 80, required: true }
	},
	services: {
		name: { max: 60, required: true },
		description: { max: 300, required: true },
		spec: { max: 30 }
	},
	extras: {
		text: { max: 80, required: true }
	}
} satisfies Record<AdminListKind, Record<string, FieldRule>>;

export type ListKind = AdminListKind;
export type ListField<K extends ListKind> = keyof (typeof LIST_RULES)[K] & string;
export type MoveDirection = 'up' | 'down';

const TABLES = { facts: fact, services: service, extras: extraService };

// The three tables share `id` and `order`; one narrowed type keeps the queries generic.
const tableOf = (kind: ListKind) => TABLES[kind] as typeof fact;
// TypeScript cannot correlate an indexed generic with its keys, hence the cast.
const rulesOf = <K extends ListKind>(kind: K) =>
	LIST_RULES[kind] as Record<ListField<K>, FieldRule>;

export const isListKind = (value: unknown): value is ListKind =>
	typeof value === 'string' && value in LIST_RULES;

/** Appends a new item at the end of the list. */
export async function addListItem<K extends ListKind>(
	db: Db,
	kind: K,
	input: Record<string, unknown>
): Promise<SaveResult<ListField<K>>> {
	const result = validate(rulesOf(kind), input);
	if (!result.ok) return result;

	const table = tableOf(kind);
	const [{ last }] = await db.select({ last: max(table.order) }).from(table);
	await db.insert(table).values({ ...result.data, order: (last ?? -1) + 1 } as never);
	return { ok: true };
}

export async function updateListItem<K extends ListKind>(
	db: Db,
	kind: K,
	id: number,
	input: Record<string, unknown>
): Promise<SaveResult<ListField<K>>> {
	const result = validate(rulesOf(kind), input);
	if (!result.ok) return result;

	const table = tableOf(kind);
	await db
		.update(table)
		.set(result.data as never)
		.where(eq(table.id, id));
	return { ok: true };
}

export async function deleteListItem(db: Db, kind: ListKind, id: number): Promise<void> {
	const table = tableOf(kind);
	await db.delete(table).where(eq(table.id, id));
}

/** Swaps the item with its neighbour; the first item cannot go up, the last cannot go down. */
export async function moveListItem(
	db: Db,
	kind: ListKind,
	id: number,
	direction: MoveDirection
): Promise<void> {
	const table = tableOf(kind);

	const item = await db.select().from(table).where(eq(table.id, id)).get();
	if (!item) return;

	const neighbour = await db
		.select()
		.from(table)
		.where(direction === 'up' ? lt(table.order, item.order) : gt(table.order, item.order))
		.orderBy(direction === 'up' ? desc(table.order) : asc(table.order))
		.limit(1)
		.get();
	if (!neighbour) return;

	// One statement swaps both orders atomically (no transaction needed).
	await db
		.update(table)
		.set({
			order: sql`case when ${table.id} = ${item.id} then ${neighbour.order} else ${item.order} end`
		})
		.where(inArray(table.id, [item.id, neighbour.id]));
}
