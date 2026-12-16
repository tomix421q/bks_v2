import { describe, expect, it } from 'vitest';
import { SERVICE_WALL_COLS, serviceWall } from '$lib/utils/serviceWall';

const spans = (count: number) => serviceWall(count).tiles.map((t) => t.span);

/** Every cell of the wall covered exactly once: no hole, no overlap, nothing past the edge. */
function expectWhole(count: number) {
	const { lead, tiles } = serviceWall(count);
	const taken = new Set<string>();
	const take = (row: number, col: number) => {
		const key = `${row}:${col}`;
		expect(taken.has(key)).toBe(false);
		expect(col).toBeLessThan(SERVICE_WALL_COLS);
		taken.add(key);
	};
	for (let r = 0; r < lead.rows; r++) for (let c = 0; c < lead.cols; c++) take(r, c);
	// Tiles fill row by row: a tile starting at the first free column of a row opens that row.
	let row = -1;
	let prevEnd = SERVICE_WALL_COLS;
	for (const t of tiles) {
		if (t.col < prevEnd) row++;
		for (let c = t.col; c < t.col + t.span; c++) take(row, c);
		prevEnd = t.col + t.span;
	}
	const rows = Math.max(lead.rows, row + 1);
	expect(taken.size).toBe(rows * SERVICE_WALL_COLS);
}

describe('serviceWall', () => {
	it('lays out the seven default services as a 2 × 2 photo tile, four tiles beside it and two wide ones below', () => {
		expect(serviceWall(7)).toEqual({
			lead: { cols: 2, rows: 2 },
			tiles: [
				{ col: 2, span: 1 },
				{ col: 3, span: 1 },
				{ col: 2, span: 1 },
				{ col: 3, span: 1 },
				{ col: 0, span: 2 },
				{ col: 2, span: 2 }
			]
		});
	});

	it('makes a single service one full-width tile and two services one row', () => {
		expect(serviceWall(1)).toEqual({ lead: { cols: 4, rows: 1 }, tiles: [] });
		expect(serviceWall(2)).toEqual({ lead: { cols: 2, rows: 1 }, tiles: [{ col: 2, span: 2 }] });
	});

	it('gives each row beside the photo tile its own service when there are only two more', () => {
		expect(spans(3)).toEqual([2, 2]);
	});

	it('stretches a lone service in the last row over the whole width', () => {
		expect(spans(6)).toEqual([1, 1, 1, 1, 4]);
	});

	it('leaves no hole for any number of services the owner can set', () => {
		for (let n = 1; n <= 20; n++) expectWhole(n);
	});
});
