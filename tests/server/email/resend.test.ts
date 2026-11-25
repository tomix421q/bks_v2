import { describe, expect, it, vi } from 'vitest';
import { createResendSender } from '$lib/server/email/resend';

const MESSAGE = {
	to: 'dopyty@bks.sk',
	replyTo: 'jana@example.com',
	subject: 'Predmet',
	text: 'Text',
	html: '<p>Text</p>'
};

describe('createResendSender', () => {
	it('posts the message to the Resend API with the configured sender', async () => {
		const fetchFn = vi.fn(async () => new Response('{}', { status: 200 }));
		const sender = createResendSender({
			apiKey: 're_key',
			from: 'BKS web <dopyt@bks.sk>',
			fetchFn: fetchFn as unknown as typeof fetch
		});

		await sender.send(MESSAGE);

		const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
		expect(url).toBe('https://api.resend.com/emails');
		expect((init.headers as Record<string, string>).Authorization).toBe('Bearer re_key');
		expect(JSON.parse(init.body as string)).toMatchObject({
			from: 'BKS web <dopyt@bks.sk>',
			to: ['dopyty@bks.sk'],
			reply_to: 'jana@example.com',
			subject: 'Predmet'
		});
	});

	it('rejects when Resend answers with an error', async () => {
		const sender = createResendSender({
			apiKey: 'k',
			from: 'f',
			fetchFn: (async () => new Response('{}', { status: 422 })) as unknown as typeof fetch
		});
		await expect(sender.send(MESSAGE)).rejects.toThrow('422');
	});
});
