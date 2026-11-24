import type { EmailMessage, EmailSender } from './types';

/** In-memory sender for tests. `sent` lists delivered messages; `fail` simulates an outage. */
export interface MemoryEmailSender extends EmailSender {
	readonly sent: EmailMessage[];
}

export function createMemoryEmailSender({
	fail = false
}: { fail?: boolean } = {}): MemoryEmailSender {
	const sent: EmailMessage[] = [];

	return {
		sent,
		async send(message) {
			if (fail) throw new Error('Simulated e-mail service failure');
			sent.push(message);
		}
	};
}
