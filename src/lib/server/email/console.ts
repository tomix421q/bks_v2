import type { EmailSender } from './types';

/** Dev sender: prints the message instead of sending anything. */
export function createConsoleEmailSender(log: (line: string) => void = console.log): EmailSender {
	return {
		async send({ to, replyTo, subject, text }) {
			log(
				[
					'[email] (dev, not sent)',
					`To: ${to}`,
					replyTo ? `Reply-To: ${replyTo}` : undefined,
					`Subject: ${subject}`,
					'',
					text
				]
					.filter((line) => line !== undefined)
					.join('\n')
			);
		}
	};
}
