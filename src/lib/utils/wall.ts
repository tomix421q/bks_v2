// Layout of the photo wall (spec § 4.3), kept apart from the component so it can be tested.
// Every tile gets an explicit grid cell, so the wall has no holes: the contact tile takes exactly
// the cells the photos leave empty, and a big tile that would leave a hole is made a normal one.

/** Columns of the wall on a phone and from 900 px. */
export const WALL_COLS = { mobile: 2, desktop: 4 } as const;

/** Fewer photos than this get no big tiles (a wall of three photos has no use for them). */
export const MIN_PHOTOS_FOR_BIG = 6;

/** A rectangle of grid cells. `row` and `col` start at 0. */
export type Cell = { row: number; col: number; rowSpan: number; colSpan: number };

/** Indexes of the big photos: the first and then every `every`-th (none for a short list). */
export function bigIndexes(count: number, every?: number): number[] {
	if (count < MIN_PHOTOS_FOR_BIG) return [];
	const result = [0];
	if (every) for (let i = every; i < count; i += every) result.push(i);
	return result;
}

type Layout = { items: Cell[]; tail: Cell | null };

/**
 * Places the tiles like `grid-auto-flow: dense` would: each one goes to the first free spot.
 * A big tile is 2 × 2 on the desktop (alternately on the left and on the right) and the full
 * width of one row on a phone. Returns `null` when the empty cells cannot be filled by one
 * contact tile (`tail`), or when a row has no tile that gives it its height.
 */
export function layoutWall(big: boolean[], cols: number, tail: boolean): Layout | null {
	const wide = cols > WALL_COLS.mobile;
	const taken: boolean[][] = [];
	const row = (r: number) => (taken[r] ??= Array.from({ length: cols }, () => false));
	const fits = (c: Cell) => {
		if (c.col + c.colSpan > cols) return false;
		for (let r = c.row; r < c.row + c.rowSpan; r++)
			for (let x = c.col; x < c.col + c.colSpan; x++) if (row(r)[x]) return false;
		return true;
	};
	const take = (c: Cell) => {
		for (let r = c.row; r < c.row + c.rowSpan; r++)
			for (let x = c.col; x < c.col + c.colSpan; x++) row(r)[x] = true;
	};
	const place = (rowSpan: number, colSpan: number, cols_: number[]): Cell => {
		for (let r = 0; ; r++)
			for (const col of cols_) {
				const cell = { row: r, col, rowSpan, colSpan };
				if (fits(cell)) {
					take(cell);
					return cell;
				}
			}
	};
	const all = Array.from({ length: cols }, (_, i) => i);

	let bigs = 0;
	const items = big.map((isBig) => {
		if (!isBig) return place(1, 1, all);
		if (!wide) return place(1, cols, [0]);
		const side = bigs++ % 2 === 0 ? 0 : cols - 2;
		return place(2, 2, [side]);
	});

	// Every row needs a one-row tile, otherwise its height collapses to zero.
	const rows = taken.length;
	for (let r = 0; r < rows; r++) {
		if (!items.some((c) => c.rowSpan === 1 && c.row === r)) return null;
	}

	const empty: Cell[] = [];
	for (let r = 0; r < rows; r++)
		for (let x = 0; x < cols; x++)
			if (!taken[r][x]) empty.push({ row: r, col: x, rowSpan: 1, colSpan: 1 });
	if (empty.some((c) => c.row !== rows - 1)) return null;

	if (!tail) return { items, tail: null };
	if (!empty.length) return { items, tail: { row: rows, col: 0, rowSpan: 1, colSpan: cols } };
	// The empty cells of the last row must be one run, which the contact tile covers.
	const first = empty[0];
	if (empty.some((c, i) => c.col !== first.col + i)) return null;
	return { items, tail: { ...first, colSpan: empty.length } };
}

export type Wall = { mobile: Layout; desktop: Layout; big: boolean[] };

/**
 * The wall for `count` photos in both layouts. Big tiles that leave a hole in either layout are
 * dropped from the end until the wall is whole; with no big tile it always is.
 */
export function buildWall(count: number, every: number | undefined, tail: boolean): Wall {
	const big = Array.from({ length: count }, () => false);
	const chosen = bigIndexes(count, every);
	for (let n = chosen.length; n >= 0; n--) {
		big.fill(false);
		for (const i of chosen.slice(0, n)) big[i] = true;
		const mobile = layoutWall(big, WALL_COLS.mobile, tail);
		const desktop = layoutWall(big, WALL_COLS.desktop, tail);
		if (mobile && desktop) return { mobile, desktop, big };
	}
	throw new Error('A wall without big tiles always fits');
}
