// Layout of the service wall on the home page (4 columns on the desktop), kept apart from the
// component so it can be tested. The first service is the photo tile; the others fill the rows
// next to and below it with tiles one or more columns wide, so no row is left with a hole.

export const SERVICE_WALL_COLS = 4;

/** A tile of the desktop wall: first column (from 0) and column span. */
export type ServiceTile = { col: number; span: number };

export type ServiceWall = {
	/** Columns and rows the photo tile spans (it starts in column 0). */
	lead: { cols: number; rows: number };
	/** Every other service, in order. */
	tiles: ServiceTile[];
};

export function serviceWall(count: number): ServiceWall {
	const rest = Math.max(0, count - 1);
	if (rest === 0) return { lead: { cols: SERVICE_WALL_COLS, rows: 1 }, tiles: [] };

	const lead = { cols: 2, rows: rest === 1 ? 1 : 2 };
	const tiles: ServiceTile[] = [];
	let left = rest;
	for (let row = 0; left > 0; row++) {
		// Next to the photo tile there are 2 free columns, below it the whole width.
		const beside = row < lead.rows;
		const start = beside ? lead.cols : 0;
		const free = SERVICE_WALL_COLS - start;
		// Each row beside the photo tile keeps at least one service for itself.
		const reserve = beside ? lead.rows - row - 1 : 0;
		const k = Math.min(free, left - reserve);
		const base = Math.floor(free / k);
		const extra = free % k;
		let col = start;
		for (let i = 0; i < k; i++) {
			const span = base + (i < extra ? 1 : 0);
			tiles.push({ col, span });
			col += span;
		}
		left -= k;
	}
	return { lead, tiles };
}
