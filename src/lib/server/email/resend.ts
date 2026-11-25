import type { EmailSender } from './types';

/** Production sender through the Resend HTTP API (no SDK). `from` must be on a verified domain. */
export function createResendSender({
	apiKey,
	from,
	fetchFn = fetch
}: {
	apiKey: string;
	from: string;
	fetchFn?: typeof fetch;
}): EmailSender {
	return {
		async send({ to, replyTo, subject, text, html }) {
			const response = await fetchFn('https://api.resend.com/emails', {
				method: 'POST',
				headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
				body: JSON.stringify({
					from,
					to: [to],
					reply_to: replyTo,
					subject,
					text,
					html
				}),
				signal: AbortSignal.timeout(10_000)
			});
			if (!response.ok) throw new Error(`Resend responded with HTTP ${response.status}`);
		}
	};
}
