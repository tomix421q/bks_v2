import type { EmailSender } from './types';

/**
 * Production sender through a Formspree form endpoint (JSON over HTTP). Formspree forwards the
 * submission to the address set in its dashboard, so `to` and the HTML body are not used: the
 * plain text already holds every field. `email` and `subject` are Formspree's special fields
 * (Reply-To and subject of the notification).
 */
export function createFormspreeSender({
	formId,
	fetchFn = fetch
}: {
	formId: string;
	fetchFn?: typeof fetch;
}): EmailSender {
	return {
		async send({ replyTo, subject, text }) {
			const response = await fetchFn(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
				method: 'POST',
				headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
				body: JSON.stringify({ subject, email: replyTo, message: text }),
				signal: AbortSignal.timeout(10_000)
			});
			if (!response.ok) throw new Error(`Formspree responded with HTTP ${response.status}`);
		}
	};
}
