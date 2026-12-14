import { describe, expect, it } from 'vitest';
import { step, swipeAction, swipeDirection } from '$lib/utils/lightbox';

describe('swipeAction', () => {
	it('closes on a long swipe down and keeps paging on a horizontal one', () => {
		expect(swipeAction(10, 120)).toBe('close');
		expect(swipeAction(-80, 5)).toBe('next');
	});

	it('ignores a short swipe down and a swipe up, and pages on a diagonal swipe that is mostly sideways', () => {
		expect(swipeAction(0, 50)).toBeNull();
		expect(swipeAction(0, -150)).toBeNull();
		expect(swipeAction(-100, 95)).toBe('next');
	});
});

describe('step', () => {
	it('moves to the next and previous photo in gallery order', () => {
		expect(step(2, 5, 'next')).toBe(3);
		expect(step(2, 5, 'prev')).toBe(1);
	});

	it('stays on the first and last photo instead of wrapping around', () => {
		expect(step(0, 5, 'prev')).toBe(0);
		expect(step(4, 5, 'next')).toBe(4);
	});
});

describe('swipeDirection', () => {
	it('goes to the next photo when the finger moves left and to the previous when it moves right', () => {
		expect(swipeDirection(-80, 5)).toBe('next');
		expect(swipeDirection(80, -5)).toBe('prev');
	});

	it('ignores short moves and mostly vertical moves (scrolling, taps)', () => {
		expect(swipeDirection(-20, 0)).toBeNull();
		expect(swipeDirection(-60, 90)).toBeNull();
	});
});
