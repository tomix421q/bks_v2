import { describe, expect, it } from 'vitest';
import type { RequestEvent } from '@sveltejs/kit';
import { ADMIN_COOKIE, createAdminAuth } from '$lib/server/auth/auth';
import { createAdminGuard } from '$lib/server/auth/guard';

const PASSWORD = 'test-heslo';
const auth = createAdminAuth({ password: PASSWORD, secret: 'test-secret' });
const guard = createAdminGuard(auth);

async function request(path: string, cookie?: string) {
	const locals = {} as App.Locals;
	const event = {
		url: new URL(path, 'https://bks.test'),
		cookies: { get: (name: string) => (name === ADMIN_COOKIE ? cookie : undefined) },
		locals
	} as unknown as RequestEvent;
	const response = await guard({ event, resolve: async () => new Response('page') });
	return { response, locals };
}

function validCookie(): string {
	const result = auth.login(PASSWORD, '127.0.0.1', Date.now());
	if (result.status !== 'ok') throw new Error('login failed');
	return result.token;
}

describe('admin guard', () => {
	it.each(['/admin', '/admin/', '/admin/galeria', '/admin/zaloha', '/admin/neexistuje'])(
		'answers 404 to %s without a session',
		async (path) => {
			await expect(request(path)).rejects.toMatchObject({ status: 404 });
		}
	);

	it('answers 404 to a tampered session cookie', async () => {
		const tampered = validCookie().replace(/^\d/, '9');

		await expect(request('/admin', tampered)).rejects.toMatchObject({ status: 404 });
	});

	it('serves the login page without a session', async () => {
		const { response, locals } = await request('/admin/login');

		expect(response.status).toBe(200);
		expect(locals.isAdmin).toBe(false);
	});

	it('serves the admin area and flags the admin with a valid session', async () => {
		const { response, locals } = await request('/admin/galeria', validCookie());

		expect(response.status).toBe(200);
		expect(locals.isAdmin).toBe(true);
	});

	it('leaves public pages alone, including ones that only start with "admin"', async () => {
		expect((await request('/')).response.status).toBe(200);
		expect((await request('/administracia-firmy')).response.status).toBe(200);
	});
});
