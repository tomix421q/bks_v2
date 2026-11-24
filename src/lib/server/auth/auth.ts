import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'bks_admin';
export const SESSION_SECONDS = 8 * 60 * 60;

const MAX_FAILED_ATTEMPTS = 5;
const FAILED_WINDOW_MS = 10 * 60 * 1000;

export type LoginResult =
	{ status: 'ok'; token: string } | { status: 'invalid' } | { status: 'blocked' };

export interface AdminAuth {
	/** Checks the password for one client IP; 5 wrong attempts in 10 minutes block that IP. */
	login(password: string, ip: string, now: number): LoginResult;
	/** True when the cookie value carries an unexpired expiry signed with our secret. */
	isValidSession(token: string | undefined, now: number): boolean;
}

export interface AdminAuthConfig {
	/** Without a password every login is refused. */
	password?: string;
	/** Without a secret no session is issued or accepted. */
	secret?: string;
}

// Hashing both sides gives equal-length inputs, so timingSafeEqual can compare any two strings
// without leaking their length or the position of the first difference.
function sameText(a: string, b: string): boolean {
	const digest = (text: string) => createHash('sha256').update(text).digest();
	return timingSafeEqual(digest(a), digest(b));
}

/**
 * Password login with a signed session cookie, no users in the DB.
 * Token format: `<expiresAt in ms>.<HMAC-SHA256 of expiresAt>`.
 * Failed attempts are kept in memory per IP; a restart clears them.
 */
export function createAdminAuth({ password, secret }: AdminAuthConfig): AdminAuth {
	const failedAttempts = new Map<string, number[]>();

	const sign = (expiresAt: number) =>
		createHmac('sha256', secret ?? '')
			.update(String(expiresAt))
			.digest('hex');

	const recentFailures = (ip: string, now: number) =>
		(failedAttempts.get(ip) ?? []).filter((time) => now - time < FAILED_WINDOW_MS);

	function recordFailure(ip: string, now: number) {
		// Drop IPs whose failures have all expired so the map doesn't grow forever
		for (const [key, times] of failedAttempts) {
			if (times.every((time) => now - time >= FAILED_WINDOW_MS)) failedAttempts.delete(key);
		}
		failedAttempts.set(ip, [...recentFailures(ip, now), now]);
	}

	return {
		login(input, ip, now) {
			if (recentFailures(ip, now).length >= MAX_FAILED_ATTEMPTS) return { status: 'blocked' };

			if (!password || !secret || !sameText(input, password)) {
				recordFailure(ip, now);
				return { status: 'invalid' };
			}

			failedAttempts.delete(ip);
			const expiresAt = now + SESSION_SECONDS * 1000;
			return { status: 'ok', token: `${expiresAt}.${sign(expiresAt)}` };
		},

		isValidSession(token, now) {
			if (!token || !secret) return false;

			const [expiresAt = '', signature = '', ...rest] = token.split('.');
			const expiry = Number(expiresAt);
			if (rest.length > 0 || !Number.isSafeInteger(expiry)) return false;

			return expiry > now && sameText(signature, sign(expiry));
		}
	};
}
