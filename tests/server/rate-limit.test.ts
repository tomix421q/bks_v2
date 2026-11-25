import { describe, expect, it } from 'vitest';
import { createRateLimiter } from '$lib/server/rate-limit';

describe('createRateLimiter', () => {
	it('allows the limit within the window, then blocks until old hits expire', () => {
		const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });

		expect(limiter.hit('a', 0)).toBe(true);
		expect(limiter.hit('a', 100)).toBe(true);
		expect(limiter.hit('a', 200)).toBe(false);
		expect(limiter.hit('b', 200)).toBe(true);
		expect(limiter.hit('a', 1000)).toBe(true);
	});
});
