import { describe, expect, it } from 'vitest';
import type { RequestEvent } from '@sveltejs/kit';
import { legacyRedirects } from '$lib/server/legacy-redirects';

async function request(path: string): Promise<Response> {
	const event = { url: new URL(path, 'https://bks.test') } as RequestEvent;
	return legacyRedirects({ event, resolve: async () => new Response('page', { status: 200 }) });
}

describe('legacy English URLs', () => {
	it.each([
		['/about', '/o-nas'],
		['/services', '/sluzby'],
		['/gallery', '/galeria'],
		['/contact', '/kontakt']
	])('%s permanently redirects to %s', async (from, to) => {
		const response = await request(from);

		expect(response.status).toBe(301);
		expect(response.headers.get('location')).toBe(to);
	});

	it('keeps the query string and tolerates a trailing slash', async () => {
		const response = await request('/gallery/?utm_source=fb');

		expect(response.status).toBe(301);
		expect(response.headers.get('location')).toBe('/galeria?utm_source=fb');
	});

	it('serves Slovak URLs normally', async () => {
		const response = await request('/galeria');

		expect(response.status).toBe(200);
		expect(await response.text()).toBe('page');
	});
});
