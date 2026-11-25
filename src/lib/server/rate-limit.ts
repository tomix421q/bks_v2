export interface RateLimiter {
	/** Records one hit for `key`; false when the key already used its limit in the window. */
	hit(key: string, now: number): boolean;
}

/** Sliding-window limiter kept in memory per key (e.g. IP); a restart clears it. */
export function createRateLimiter({
	limit,
	windowMs
}: {
	limit: number;
	windowMs: number;
}): RateLimiter {
	const hits = new Map<string, number[]>();

	return {
		hit(key, now) {
			// Drop keys whose hits have all expired so the map doesn't grow forever
			for (const [other, times] of hits) {
				if (times.every((time) => now - time >= windowMs)) hits.delete(other);
			}
			const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
			if (recent.length >= limit) {
				hits.set(key, recent);
				return false;
			}
			hits.set(key, [...recent, now]);
			return true;
		}
	};
}
