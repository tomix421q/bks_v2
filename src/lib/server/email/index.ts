import { env } from '$env/dynamic/private';
import { createConsoleEmailSender } from './console';
import { createResendSender } from './resend';
import type { EmailSender } from './types';

let instance: EmailSender | undefined;

/**
 * App-wide sender: Resend when RESEND_API_KEY is set, otherwise the console one, so dev and
 * tests never send anything real. A key without INQUIRY_FROM is a misconfiguration and fails loudly.
 */
export function emailSender(): EmailSender {
	if (!instance) {
		if (env.RESEND_API_KEY) {
			if (!env.INQUIRY_FROM) throw new Error('RESEND_API_KEY is set but INQUIRY_FROM is missing.');
			instance = createResendSender({ apiKey: env.RESEND_API_KEY, from: env.INQUIRY_FROM });
		} else {
			instance = createConsoleEmailSender();
		}
	}
	return instance;
}
