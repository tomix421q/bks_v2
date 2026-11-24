import * as crypto from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { SESSION_SECONDS, createAdminAuth } from '$lib/server/auth/auth';

vi.mock(import('node:crypto'), async (importOriginal) => {
	const original = await importOriginal();
	return { ...original, timingSafeEqual: vi.fn(original.timingSafeEqual) };
});

const PASSWORD = 'spravne-heslo';
const NOW = Date.UTC(2026, 10, 24, 12);
const MINUTE = 60 * 1000;
const IP = '203.0.113.7';

function setup() {
	return createAdminAuth({ password: PASSWORD, secret: 'test-secret' });
}

function tokenFrom(result: ReturnType<ReturnType<typeof setup>['login']>): string {
	if (result.status !== 'ok') throw new Error(`Expected ok, got ${result.status}`);
	return result.token;
}

describe('login', () => {
	it('issues a session that is valid for 8 hours', () => {
		const auth = setup();
		const token = tokenFrom(auth.login(PASSWORD, IP, NOW));

		expect(auth.isValidSession(token, NOW)).toBe(true);
		expect(auth.isValidSession(token, NOW + SESSION_SECONDS * 1000 - 1)).toBe(true);
	});

	it('refuses a wrong password', () => {
		expect(setup().login('zle-heslo', IP, NOW)).toEqual({ status: 'invalid' });
	});

	it('compares the password in constant time, whatever its length', () => {
		const timingSafeEqual = vi.mocked(crypto.timingSafeEqual);
		timingSafeEqual.mockClear();

		const auth = setup();
		auth.login('x', IP, NOW);
		auth.login('a'.repeat(500), IP, NOW);
		auth.login(PASSWORD, IP, NOW);

		expect(timingSafeEqual).toHaveBeenCalledTimes(3);
	});

	it('blocks the 6th wrong attempt within 10 minutes, even with the right password', () => {
		const auth = setup();
		for (let i = 0; i < 5; i++) {
			expect(auth.login('zle-heslo', IP, NOW + i * MINUTE).status).toBe('invalid');
		}

		expect(auth.login('zle-heslo', IP, NOW + 5 * MINUTE)).toEqual({ status: 'blocked' });
		expect(auth.login(PASSWORD, IP, NOW + 5 * MINUTE)).toEqual({ status: 'blocked' });
	});

	it('blocks only the offending IP', () => {
		const auth = setup();
		for (let i = 0; i < 5; i++) auth.login('zle-heslo', IP, NOW);

		expect(auth.login(PASSWORD, '198.51.100.1', NOW).status).toBe('ok');
	});

	it('lets the IP in again once its failures are older than 10 minutes', () => {
		const auth = setup();
		for (let i = 0; i < 5; i++) auth.login('zle-heslo', IP, NOW);

		expect(auth.login(PASSWORD, IP, NOW + 10 * MINUTE).status).toBe('ok');
	});

	it('refuses every password when no password or secret is configured', () => {
		expect(createAdminAuth({ secret: 's' }).login('', IP, NOW).status).toBe('invalid');
		expect(createAdminAuth({ password: PASSWORD }).login(PASSWORD, IP, NOW).status).toBe('invalid');
	});
});

describe('session cookie', () => {
	it('is rejected once expired', () => {
		const auth = setup();
		const token = tokenFrom(auth.login(PASSWORD, IP, NOW));

		expect(auth.isValidSession(token, NOW + SESSION_SECONDS * 1000)).toBe(false);
	});

	it('is rejected when the expiry is moved forward', () => {
		const auth = setup();
		const [, signature] = tokenFrom(auth.login(PASSWORD, IP, NOW)).split('.');
		const forged = `${NOW + 365 * 24 * 60 * MINUTE}.${signature}`;

		expect(auth.isValidSession(forged, NOW)).toBe(false);
	});

	it('is rejected when the signature is changed', () => {
		const auth = setup();
		const token = tokenFrom(auth.login(PASSWORD, IP, NOW));
		const tampered = token.slice(0, -1) + (token.endsWith('0') ? '1' : '0');

		expect(auth.isValidSession(tampered, NOW)).toBe(false);
	});

	it('is rejected when signed with another secret', () => {
		const other = createAdminAuth({ password: PASSWORD, secret: 'other-secret' });
		const token = tokenFrom(other.login(PASSWORD, IP, NOW));

		expect(setup().isValidSession(token, NOW)).toBe(false);
	});

	it.each([undefined, '', 'garbage', '123', `${NOW + MINUTE}.`, 'a.b.c'])(
		'is rejected for malformed value %j',
		(token) => {
			expect(setup().isValidSession(token, NOW)).toBe(false);
		}
	);
});
