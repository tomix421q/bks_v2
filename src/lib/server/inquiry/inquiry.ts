import {
	type InquiryField,
	type InquiryFormState,
	INQUIRY_EMAIL,
	INQUIRY_ERRORS as E,
	INQUIRY_HONEYPOT_FIELD,
	INQUIRY_LIMITS as LIMIT
} from '$lib/content/inquiry';
import type { EmailMessage, EmailSender } from '$lib/server/email/types';
import type { RateLimiter } from '$lib/server/rate-limit';

export const INQUIRY_RATE_LIMIT = { limit: 5, windowMs: 60 * 60 * 1000 };

/** What the visitor typed, so an invalid form can be shown again filled in. */
export type InquiryValues = Extract<InquiryFormState, { status: 'invalid' }>['values'];

export type InquiryResult = InquiryFormState;

export interface InquiryDeps {
	sender: EmailSender;
	/** Inquiry address of the company (falls back to the company e-mail); null when none is set. */
	recipient: string | null;
	limiter: RateLimiter;
	now: () => number;
}

/** Inquiry address from the company data, the general company e-mail when it is empty. */
export function inquiryRecipient(company: { inquiryEmail: string; email: string }): string | null {
	return company.inquiryEmail.trim() || company.email.trim() || null;
}

const text = (data: FormData, key: string) => {
	const value = data.get(key);
	return typeof value === 'string' ? value.trim() : '';
};

// Accepts +421 / 00421 / 0 prefix, then 8 or 9 digits; spaces, dashes, slashes and brackets are ignored.
const SLOVAK_PHONE = /^(?:\+421|00421|0)[1-9]\d{7,8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: InquiryValues): Partial<Record<InquiryField, string>> {
	const errors: Partial<Record<InquiryField, string>> = {};

	if (!values.name) errors.name = E.nameRequired;
	else if (values.name.length > LIMIT.name) errors.name = E.nameTooLong;

	if (!values.phone) errors.phone = E.phoneRequired;
	else if (
		values.phone.length > LIMIT.phone ||
		!SLOVAK_PHONE.test(values.phone.replace(/[\s\-/()]/g, ''))
	) {
		errors.phone = E.phoneInvalid;
	}

	if (values.email) {
		if (values.email.length > LIMIT.email) errors.email = E.emailTooLong;
		else if (!EMAIL.test(values.email)) errors.email = E.emailInvalid;
	}

	if (values.place.length > LIMIT.place) errors.place = E.placeTooLong;

	if (!values.message) errors.message = E.messageRequired;
	else if (values.message.length > LIMIT.message) errors.message = E.messageTooLong;

	if (!values.consent) errors.consent = E.consentRequired;

	return errors;
}

const escapeHtml = (value: string) =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');

// Header values must not contain line breaks (header injection through the name or subject).
const singleLine = (value: string) => value.replace(/\s+/g, ' ');

function buildMessage(values: InquiryValues, recipient: string): EmailMessage {
	const L = INQUIRY_EMAIL.labels;
	const rows: [string, string][] = [
		[L.name, values.name],
		[L.phone, values.phone],
		[L.email, values.email || INQUIRY_EMAIL.notProvided],
		[L.place, values.place || INQUIRY_EMAIL.notProvided]
	];
	const hint = values.email ? INQUIRY_EMAIL.replyHint : INQUIRY_EMAIL.replyHintNoEmail;

	const textBody = [
		INQUIRY_EMAIL.heading,
		'',
		...rows.map(([label, value]) => `${label}: ${value}`),
		'',
		`${L.message}:`,
		values.message,
		'',
		hint
	].join('\n');

	const htmlRows = rows
		.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
		.join('');
	const html =
		`<h2>${INQUIRY_EMAIL.heading}</h2>${htmlRows}` +
		`<p><strong>${L.message}:</strong></p>` +
		`<p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>` +
		`<p><em>${hint}</em></p>`;

	return {
		to: recipient,
		replyTo: values.email || undefined,
		subject: INQUIRY_EMAIL.subject(singleLine(values.name)),
		text: textBody,
		html
	};
}

/**
 * Handles one submitted contact form. Nothing is stored: a valid inquiry only becomes an e-mail.
 * - A filled honeypot is answered with `ok` and dropped, so bots learn nothing. It does not use
 *   up the rate limit.
 * - Only valid submissions count towards the rate limit (5 per hour per IP), so a visitor
 *   fixing typos is never locked out.
 */
export async function submitInquiry(
	data: FormData,
	ip: string,
	{ sender, recipient, limiter, now }: InquiryDeps
): Promise<InquiryResult> {
	if (text(data, INQUIRY_HONEYPOT_FIELD)) return { status: 'ok' };

	const values: InquiryValues = {
		name: text(data, 'name'),
		phone: text(data, 'phone'),
		email: text(data, 'email'),
		place: text(data, 'place'),
		message: text(data, 'message'),
		consent: data.get('consent') !== null
	};
	const errors = validate(values);
	if (Object.keys(errors).length > 0) return { status: 'invalid', errors, values };

	if (!limiter.hit(ip, now())) return { status: 'rate_limited' };
	if (!recipient) return { status: 'send_failed' };

	try {
		await sender.send(buildMessage(values, recipient));
	} catch {
		return { status: 'send_failed' };
	}
	return { status: 'ok' };
}
