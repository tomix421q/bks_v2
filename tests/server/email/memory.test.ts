import { describe, expect, it } from 'vitest';
import { createMemoryEmailSender } from '$lib/server/email/memory';

describe('memory email sender', () => {
	it('records every sent message in order', async () => {
		const sender = createMemoryEmailSender();
		const first = {
			to: 'owner@example.test',
			replyTo: 'visitor@example.test',
			subject: 'Nový dopyt',
			text: 'Dobrý deň',
			html: '<p>Dobrý deň</p>'
		};
		const second = {
			to: 'owner@example.test',
			subject: 'Druhý',
			text: 'Text',
			html: '<p>Text</p>'
		};

		await sender.send(first);
		await sender.send(second);

		expect(sender.sent).toEqual([first, second]);
	});

	it('can simulate a failing email service', async () => {
		const sender = createMemoryEmailSender({ fail: true });

		await expect(
			sender.send({ to: 'owner@example.test', subject: 'x', text: 'x', html: 'x' })
		).rejects.toThrow();
		expect(sender.sent).toEqual([]);
	});
});
