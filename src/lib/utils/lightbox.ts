// Pure navigation rules of the lightbox, kept apart from the component so they can be tested.

export type Direction = 'prev' | 'next';

/** Index of the photo after moving one step. */
export function step(index: number, count: number, direction: Direction): number {
	const target = direction === 'next' ? index + 1 : index - 1;
	return Math.min(Math.max(target, 0), count - 1);
}

/** Horizontal distance (px) a finger must travel to count as a swipe. */
export const SWIPE_MIN_DISTANCE = 50;

/** Direction of a finger move (`dx`, `dy` in px), or `null` for a tap, a short or a mostly vertical move. */
export function swipeDirection(dx: number, dy: number): Direction | null {
	if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) < Math.abs(dy)) return null;
	return dx < 0 ? 'next' : 'prev';
}

/** Vertical distance (px) a finger must travel down to close the viewer. */
export const SWIPE_CLOSE_DISTANCE = 90;

/** What a finger move does: page left or right, or close on a mostly vertical swipe down. */
export function swipeAction(dx: number, dy: number): Direction | 'close' | null {
	const horizontal = swipeDirection(dx, dy);
	if (horizontal) return horizontal;
	return dy > SWIPE_CLOSE_DISTANCE && dy > Math.abs(dx) ? 'close' : null;
}
