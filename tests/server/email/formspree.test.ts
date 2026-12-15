import { describe, expect, it, vi } from 'vitest';
import { createFormspreeSender } from '$lib/server/email/formspree';

const MESSAGE = {
	to: 'dopyty@bks.sk',
	replyTo: 'jana@example.com',
	subject: 'Predmet',
	text: 'Text',
	html: '<p>Text</p>'
};

function setup(response: Response) {
	const fetchFn = vi.fn(async () => response);
	const sender = createFormspreeSender({
		formId: 'abc123',
		fetchFn: fetchFn as unknown as typeof fetch
	});
	return { fetchFn, sender };
}

describe('createFormspreeSender', () => {
	it('posts the inquiry as JSON to the form endpoint with the visitor as Reply-To', async () => {
		const { fetchFn, sender } = setup(new Response('{}', { status: 200 }));

		await sender.send(MESSAGE);

		const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
		expect(url).toBe('https://formspree.io/f/abc123');
		expect((init.headers as Record<string, string>).Accept).toBe('application/json');
		expect(JSON.parse(init.body as string)).toEqual({
			subject: 'Predmet',
			email: 'jana@example.com',
			message: 'Text'
		});
	});

	it('leaves the Reply-To out when the visitor gave no e-mail', async () => {
		const { fetchFn, sender } = setup(new Response('{}', { status: 200 }));

		await sender.send({ ...MESSAGE, replyTo: undefined });

		const [, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
		expect(JSON.parse(init.body as string)).not.toHaveProperty('email');
	});

	it('rejects when Formspree answers with an error', async () => {
		const { sender } = setup(new Response('{}', { status: 422 }));

		await expect(sender.send(MESSAGE)).rejects.toThrow('HTTP 422');
	});
});
