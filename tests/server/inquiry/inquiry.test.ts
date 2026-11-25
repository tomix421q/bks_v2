import { describe, expect, it } from 'vitest';
import { inquiryRecipient, submitInquiry, type InquiryDeps } from '$lib/server/inquiry/inquiry';
import { createRateLimiter } from '$lib/server/rate-limit';
import { createMemoryEmailSender } from '$lib/server/email/memory';

const NOW = Date.UTC(2026, 10, 24, 12);
const HOUR = 60 * 60 * 1000;
const IP = '203.0.113.7';

const VALID = {
	name: 'Jana Nováková',
	phone: '+421 903 123 456',
	email: 'jana@example.com',
	place: 'Petržalka',
	message: 'Potrebujem obkladať kúpeľňu.',
	consent: 'on',
	website: ''
};

function form(overrides: Record<string, string | undefined> = {}) {
	const data = new FormData();
	for (const [key, value] of Object.entries({ ...VALID, ...overrides })) {
		if (value !== undefined) data.set(key, value);
	}
	return data;
}

function setup({ fail = false, recipient = 'dopyty@bks.sk' as string | null } = {}) {
	const sender = createMemoryEmailSender({ fail });
	const deps: InquiryDeps = {
		sender,
		recipient,
		limiter: createRateLimiter({ limit: 5, windowMs: HOUR }),
		now: () => NOW
	};
	return { sender, deps };
}

describe('submitInquiry', () => {
	it('sends a valid inquiry to the inquiry address with the visitor as Reply-To', async () => {
		const { sender, deps } = setup();

		expect(await submitInquiry(form(), IP, deps)).toEqual({ status: 'ok' });

		expect(sender.sent).toHaveLength(1);
		const [mail] = sender.sent;
		expect(mail.to).toBe('dopyty@bks.sk');
		expect(mail.replyTo).toBe('jana@example.com');
		expect(mail.text).toContain('Jana Nováková');
		expect(mail.text).toContain('+421 903 123 456');
		expect(mail.text).toContain('Potrebujem obkladať kúpeľňu.');
	});

	it('omits Reply-To when the visitor gave no e-mail', async () => {
		const { sender, deps } = setup();
		await submitInquiry(form({ email: '' }), IP, deps);
		expect(sender.sent[0].replyTo).toBeUndefined();
	});

	it('escapes HTML of visitor input in the html body', async () => {
		const { sender, deps } = setup();
		await submitInquiry(form({ message: '<script>alert(1)</script>' }), IP, deps);
		expect(sender.sent[0].html).not.toContain('<script>');
		expect(sender.sent[0].html).toContain('&lt;script&gt;');
	});

	it('answers ok and sends nothing when the honeypot is filled', async () => {
		const { sender, deps } = setup();
		expect(await submitInquiry(form({ website: 'http://spam.example' }), IP, deps)).toEqual({
			status: 'ok'
		});
		expect(sender.sent).toHaveLength(0);
	});

	it('rate-limits the 6th inquiry from one IP within an hour', async () => {
		const { sender, deps } = setup();
		for (let i = 0; i < 5; i++) {
			expect((await submitInquiry(form(), IP, deps)).status).toBe('ok');
		}
		expect((await submitInquiry(form(), IP, deps)).status).toBe('rate_limited');
		expect(sender.sent).toHaveLength(5);
		// Another visitor is not affected
		expect((await submitInquiry(form(), '198.51.100.1', deps)).status).toBe('ok');
	});

	it('does not count invalid submissions against the limit', async () => {
		const { deps } = setup();
		for (let i = 0; i < 6; i++) await submitInquiry(form({ phone: 'abc' }), IP, deps);
		expect((await submitInquiry(form(), IP, deps)).status).toBe('ok');
	});

	it('returns the phone field error and the original values for an invalid phone', async () => {
		const { sender, deps } = setup();
		const result = await submitInquiry(form({ phone: '12345' }), IP, deps);

		expect(result.status).toBe('invalid');
		if (result.status !== 'invalid') return;
		expect(result.errors.phone).toBeTruthy();
		expect(Object.keys(result.errors)).toEqual(['phone']);
		expect(result.values.name).toBe('Jana Nováková');
		expect(result.values.phone).toBe('12345');
		expect(sender.sent).toHaveLength(0);
	});

	it.each(['+421903123456', '00421 903 123 456', '0903 123 456', '02/1234 5678'])(
		'accepts the Slovak phone %s',
		async (phone) => {
			const { deps } = setup();
			expect((await submitInquiry(form({ phone }), IP, deps)).status).toBe('ok');
		}
	);

	it('requires name, phone, message and consent, and validates e-mail format and length', async () => {
		const { deps } = setup();
		const result = await submitInquiry(
			form({
				name: ' ',
				phone: '',
				message: '',
				consent: undefined,
				email: 'not-an-email',
				place: 'x'.repeat(200)
			}),
			IP,
			deps
		);

		expect(result.status).toBe('invalid');
		if (result.status !== 'invalid') return;
		expect(Object.keys(result.errors).sort()).toEqual(
			['consent', 'email', 'message', 'name', 'phone', 'place'].sort()
		);
	});

	it('returns send_failed when the e-mail sender fails', async () => {
		const { deps } = setup({ fail: true });
		expect((await submitInquiry(form(), IP, deps)).status).toBe('send_failed');
	});

	it('returns send_failed when there is no recipient address', async () => {
		const { sender, deps } = setup({ recipient: null });
		expect((await submitInquiry(form(), IP, deps)).status).toBe('send_failed');
		expect(sender.sent).toHaveLength(0);
	});
});

describe('inquiryRecipient', () => {
	it('prefers the inquiry address, falls back to the company e-mail, else null', () => {
		expect(inquiryRecipient({ inquiryEmail: ' a@bks.sk ', email: 'b@bks.sk' })).toBe('a@bks.sk');
		expect(inquiryRecipient({ inquiryEmail: '', email: 'b@bks.sk' })).toBe('b@bks.sk');
		expect(inquiryRecipient({ inquiryEmail: ' ', email: '' })).toBeNull();
	});
});
