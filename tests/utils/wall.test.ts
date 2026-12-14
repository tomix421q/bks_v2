import { describe, expect, it } from 'vitest';
import { WALL_COLS, bigIndexes, buildWall, type Cell } from '$lib/utils/wall';

/** Every cell of the layout covered exactly once, so there is neither a hole nor an overlap. */
function expectWhole(cells: Cell[], cols: number) {
	const seen = new Map<string, number>();
	let rows = 0;
	for (const c of cells) {
		rows = Math.max(rows, c.row + c.rowSpan);
		expect(c.col + c.colSpan).toBeLessThanOrEqual(cols);
		for (let r = c.row; r < c.row + c.rowSpan; r++)
			for (let x = c.col; x < c.col + c.colSpan; x++) {
				const key = `${r}:${x}`;
				seen.set(key, (seen.get(key) ?? 0) + 1);
			}
	}
	expect(seen.size).toBe(rows * cols);
	for (const n of seen.values()) expect(n).toBe(1);
}

describe('bigIndexes', () => {
	it('has no big photo for a short list', () => {
		expect(bigIndexes(5, 10)).toEqual([]);
	});

	it('makes only the first photo big when no interval is given (home page)', () => {
		expect(bigIndexes(8)).toEqual([0]);
	});

	it('makes the first and then every 10th photo big (gallery)', () => {
		expect(bigIndexes(24, 10)).toEqual([0, 10, 20]);
	});
});

describe('buildWall', () => {
	it.each(Array.from({ length: 60 }, (_, i) => i + 1))(
		'leaves no hole for %i photos with the contact tile',
		(count) => {
			for (const every of [undefined, 10]) {
				const wall = buildWall(count, every, true);
				expectWhole([...wall.mobile.items, wall.mobile.tail!], WALL_COLS.mobile);
				expectWhole([...wall.desktop.items, wall.desktop.tail!], WALL_COLS.desktop);
			}
		}
	);

	it('shapes the home wall: 12 cells on the desktop, 10 on a phone', () => {
		const wall = buildWall(8, undefined, true);
		const cells = (items: Cell[]) => items.reduce((n, c) => n + c.rowSpan * c.colSpan, 0);
		expect(cells([...wall.desktop.items, wall.desktop.tail!])).toBe(12);
		expect(cells([...wall.mobile.items, wall.mobile.tail!])).toBe(10);
		expect(wall.big.filter(Boolean)).toHaveLength(1);
	});

	it('puts big photos alternately on the left and on the right of the desktop wall', () => {
		const wall = buildWall(24, 10, true);
		const bigs = wall.desktop.items.filter((c) => c.rowSpan === 2);
		expect(bigs.map((c) => c.col)).toEqual([0, 2, 0].slice(0, bigs.length));
		expect(bigs.length).toBeGreaterThanOrEqual(2);
	});

	it('gives the contact tile a whole row when the photos fill every row', () => {
		const wall = buildWall(4, undefined, true);
		expect(wall.desktop.tail).toEqual({ row: 1, col: 0, rowSpan: 1, colSpan: 4 });
	});

	it('has no contact tile when more photos follow', () => {
		const wall = buildWall(24, 10, false);
		expect(wall.desktop.tail).toBeNull();
		expect(wall.mobile.tail).toBeNull();
	});
});
